"use client";
import React, { useEffect, useState } from "react";
import styles from "./styles.module.css";

export default function CallAnalyzer({ callStatus }: { callStatus?: string }) {
  const [status, setStatus] = useState<string>(callStatus ?? "idle");

  useEffect(() => {
    const evtHandler = (e: MessageEvent) => {
      if (e.data?.type === "call.status") setStatus(e.data.status);
    };
    window.addEventListener("message", evtHandler);
    return () => window.removeEventListener("message", evtHandler);
  }, []);

  return <div className={styles.container}>{status}</div>;
}