"use client";
import { useEffect } from "react";

export default function Chatbot() {
  useEffect(() => {
    const s = document.createElement("script");
    s.src = "https://embed.tawk.to/696e07c1687ba6197fc0262c/1jfassji8";
    s.async = true;
    document.body.appendChild(s);
  }, []);

  return <div>Bot</div>;
}
