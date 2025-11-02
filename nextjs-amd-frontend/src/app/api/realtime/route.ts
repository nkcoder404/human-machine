const encoder = new TextEncoder();

type Subscriber = {
  id: string;
  send: (data: any) => void;
};

declare global {
  var __sse_subscribers: Map<string, Subscriber[]> | undefined;
}

if (!globalThis.__sse_subscribers) {
  // Map<callId, Subscriber[]>
  // @ts-ignore
  globalThis.__sse_subscribers = new Map<string, Subscriber[]>();
}

export async function GET(req: Request) {
  const url = new URL(req.url);
  const callId = url.searchParams.get("callId") || "all";

  const stream = new ReadableStream({
      start(controller) {
        const id = Math.random().toString(36).slice(2);
        const send = (data: any) => {
          try {
            controller.enqueue(encoder.encode(`data: ${JSON.stringify(data)}\n\n`));
          } catch (e) {}
        };
  
        const list = globalThis.__sse_subscribers!.get(callId) || [];
        list.push({ id, send });
        globalThis.__sse_subscribers!.set(callId, list);
  
        const ping = setInterval(() => {
          try { controller.enqueue(encoder.encode(`:\n\n`)); } catch {}
        }, 20000);
  
        req.signal.addEventListener("abort", () => {
          clearInterval(ping);
          const arr = globalThis.__sse_subscribers!.get(callId) || [];
          globalThis.__sse_subscribers!.set(callId, arr.filter((s) => s.id !== id));
          try { controller.close(); } catch {}
        });
      },
    });

  return new Response(stream, {
    status: 200,
    headers: {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache, no-transform",
      Connection: "keep-alive",
    },
  });
}
