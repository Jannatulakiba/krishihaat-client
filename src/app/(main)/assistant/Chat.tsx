"use client";
import { useState } from "react";
import Link from "next/link";
import { api } from "@/lib/api";
import { authClient } from "@/lib/auth-client";

type Message = { from: "you" | "assistant"; text: string };

// turns /batches/<id> in a reply into a link
const withLinks = (text: string) =>
  text.split(/(\/batches\/[a-f0-9]{24})/).map((part, i) =>
    i % 2 ? <Link key={i} href={part} className="link link-primary">View batch</Link> : part);

export default function Chat() {
  const { data, isPending } = authClient.useSession();
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  if (isPending) return <span className="loading loading-dots" />;
  if (!data) return <p><Link href="/login?next=/assistant" className="link link-primary">Log in</Link> as a buyer to ask the assistant.</p>;
  if (data.user.role !== "user") return <p>The assistant is for buyer accounts.</p>;

  async function send(e: React.FormEvent) {
    e.preventDefault();
    const message = input.trim();
    if (!message || busy) return;
    setMessages((m) => [...m, { from: "you", text: message }]);
    setInput("");
    setError("");
    setBusy(true);
    try {
      const { reply } = await api<{ reply: string }>("/api/ai/chat", { method: "POST", body: JSON.stringify({ message }) });
      setMessages((m) => [...m, { from: "assistant", text: reply }]);
    } catch (err) {
      setError((err as Error).message);
    }
    setBusy(false);
  }

  return (
    <div className="grid gap-4">
      <div className="grid min-h-64 content-start gap-3 rounded-box border border-base-300 p-4" aria-live="polite">
        {messages.length === 0 && <p>Try: I need 10 kg of good mango in Dhaka this month.</p>}
        {messages.map((m, i) => (
          <div key={i} className={`chat ${m.from === "you" ? "chat-end" : "chat-start"}`}>
            <div className={`chat-bubble whitespace-pre-wrap ${m.from === "you" ? "chat-bubble-primary" : ""}`}>{withLinks(m.text)}</div>
          </div>
        ))}
        {busy && <span className="loading loading-dots" aria-label="Thinking" />}
        {error && <p className="alert alert-error">{error}</p>}
      </div>
      <form onSubmit={send} className="flex gap-2">
        <input value={input} onChange={(e) => setInput(e.target.value)} maxLength={500} aria-label="Your question" placeholder="Ask about open harvests" className="input w-full" />
        <button className="btn btn-primary" disabled={busy || !input.trim()}>Send</button>
      </form>
    </div>
  );
}