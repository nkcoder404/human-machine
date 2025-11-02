"use client";
import { useState } from "react";

type AMDStatus = "idle" | "dialing" | "connected" | "failed";

export function useAMD() {
  const [status, setStatus] = useState<AMDStatus>("idle");

  async function dial(to: string, strategy: string) {
    setStatus("dialing");
    try {
      const res = await fetch("/api/calls", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ to, strategy }),
      });

      if (!res.ok) {
        setStatus("failed");
        throw new Error("Network response not ok");
      }

      const data = await res.json();
      setStatus("connected");
      return data;
    } catch (err) {
      setStatus("failed");
      throw err;
    }
  }

  return { status, dial };
}