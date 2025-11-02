const WebSocket = require("ws");
const http = require("http");
const fetch = require("node-fetch");
const twilio = require("twilio");

const PORT = process.env.WS_PORT || 8082;
const HF_PREDICT_URL = process.env.HF_SERVICE_URL ? `${process.env.HF_SERVICE_URL.replace(/\/$/, "")}/predict` : "http://localhost:8001/predict";
const NOTIFY_URL = process.env.NOTIFY_URL || "http://localhost:3000/api/notify";
const TWILIO_SID = process.env.TWILIO_ACCOUNT_SID;
const TWILIO_TOKEN = process.env.TWILIO_AUTH_TOKEN;
const twClient = TWILIO_SID && TWILIO_TOKEN ? twilio(TWILIO_SID, TWILIO_TOKEN) : null;

const server = http.createServer();
const wss = new WebSocket.Server({ server });

console.log(`ws-server ${PORT} -> predict ${HF_PREDICT_URL} notify ${NOTIFY_URL}`);

wss.on("connection", (ws, req) => {
  const params = new URL(req.url, `http://${req.headers.host}`).searchParams;
  const callId = params.get("callId") || "unknown";
  console.log("stream connected callId=", callId);

  let audioBuffer = [];
  let lastSend = Date.now();
  let twilioCallSid = null;

  function sendBufferToPredict() {
    if (audioBuffer.length === 0) return;
    const b = Buffer.concat(audioBuffer);
    audioBuffer = [];

    const FormData = require("form-data");
    const form = new FormData();
    form.append("file", b, { filename: "chunk.wav", contentType: "audio/wav" });
    form.append("callId", callId);
    form.submit(HF_PREDICT_URL, (err, res) => {
      if (err) return console.error("predict submit err:", err);
      let data = "";
      res.on("data", (c) => (data += c.toString()));
      res.on("end", async () => {
        try {
          const json = JSON.parse(data);
          console.log("predict result:", json);
          if (json) json.callId = callId;
          await fetch(NOTIFY_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ callId, type: "amd.result", payload: json }),
          });
          if ((json.label === "voicemail" || json.label === "machine") && twilioCallSid && twClient) {
            try { await twClient.calls(twilioCallSid).update({ status: "completed" }); console.log("hung up", twilioCallSid); } catch (e) { console.error("tw hangup err", e); }
          }
        } catch (e) { console.error("predict parse error", e); }
      });
    });
  }

  const interval = setInterval(() => {
    if (Date.now() - lastSend > 2000 && audioBuffer.length > 0) {
      lastSend = Date.now();
      sendBufferToPredict();
    }
  }, 700);

  ws.on("message", (msg) => {
    try {
      const payload = JSON.parse(msg.toString());
      if (payload.event === "media" && payload.media && payload.media.payload) {
        const pcm = Buffer.from(payload.media.payload, "base64");
        audioBuffer.push(pcm);
      } else if (payload.event === "connected") {
        console.log("connected metadata:", payload);
        if (payload.start && payload.start.callSid) twilioCallSid = payload.start.callSid;
      } else if (payload.event === "start") {
        console.log("stream start:", payload);
      } else if (payload.event === "stop") {
        console.log("stream stop.");
        sendBufferToPredict();
      }
    } catch (err) { console.error("ws message parse error", err); }
  });

  ws.on("close", () => { clearInterval(interval); console.log("ws closed for callId=", callId); });
  ws.on("error", (e) => console.error("ws error", e));
});

server.listen(PORT);
console.log("ws-server listening on port " + PORT);
