"use client";
import { useEffect, useRef, useState } from "react";
import { api } from "@/lib/api";

const SUGGESTIONS = [
  "How do I do a proper push-up?",
  "What should I eat after a chest workout?",
  "My shoulder feels a little sore, what should I do?",
  "Din e koto protein lagbe? Bangladeshi food diye plan dao",
];

// Turns **bold** and "* bullet" lines from the AI into clean text (no raw symbols).
function inline(t) {
  return t.split(/(\*\*[^*]+\*\*)/g).map((p, i) =>
    p.startsWith("**") && p.endsWith("**") ? (
      <strong key={i} className="font-semibold text-white">
        {p.slice(2, -2)}
      </strong>
    ) : (
      p
    )
  );
}

function Rich({ text }) {
  return text.split("\n").map((l, i) => {
    const m = l.match(/^\s*[*-]\s+(.*)/);
    if (m)
      return (
        <div key={i} className="flex gap-2">
          <span className="text-lime">•</span>
          <span>{inline(m[1])}</span>
        </div>
      );
    if (!l.trim()) return <div key={i} className="h-2" />;
    return <p key={i}>{inline(l)}</p>;
  });
}

export default function CoachPage() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, loading]);

  async function send(text) {
    const clean = text.trim();
    if (!clean || loading) return;
    setError("");
    const next = [...messages, { role: "user", text: clean }];
    setMessages(next);
    setInput("");
    setLoading(true);

    // the server wants at most 12 messages, starting and ending with the user
    let history = next.filter((m) => !m.flagged || m.role === "user").slice(-12);
    while (history.length && history[0].role !== "user") history.shift();
    const payload = history.map(({ role, text }) => ({ role, text }));

    try {
      const r = await api("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: payload }),
      });
      setMessages((m) => [...m, { role: "model", text: r.reply, flagged: r.flagged }]);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto flex max-w-2xl flex-col">
      <h1 className="text-4xl font-bold sm:text-5xl">
        AI <span className="text-lime">Coach</span>
      </h1>
      <p className="mt-2 text-muted">Ask about exercises, form, recovery or food. Short, simple answers.</p>

      <div className="mt-6 min-h-[45vh] space-y-3" aria-live="polite">
        {messages.length === 0 && (
          <div className="grid gap-2 sm:grid-cols-2">
            {SUGGESTIONS.map((s) => (
              <button
                key={s}
                onClick={() => send(s)}
                className="rounded-xl border border-line bg-card p-4 text-left text-sm text-[#d8d8d8] transition-colors hover:border-lime"
              >
                {s}
              </button>
            ))}
          </div>
        )}

        {messages.map((m, i) => (
          <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
            <div
              className={`max-w-[88%] whitespace-pre-wrap rounded-2xl px-4 py-3 text-[15px] leading-relaxed ${
                m.role === "user"
                  ? "bg-lime font-medium text-black"
                  : m.flagged
                  ? "border border-amber-500 bg-amber-500/10 text-amber-100"
                  : "border border-line bg-card text-[#e6e6e6]"
              }`}
            >
              {m.role === "model" ? <Rich text={m.text} /> : m.text}
            </div>
          </div>
        ))}

        {loading && (
          <div className="flex justify-start" aria-label="Coach is typing">
            <div className="flex gap-1.5 rounded-2xl border border-line bg-card px-4 py-4">
              <span className="dot h-2 w-2 rounded-full bg-lime" />
              <span className="dot h-2 w-2 rounded-full bg-lime" />
              <span className="dot h-2 w-2 rounded-full bg-lime" />
            </div>
          </div>
        )}

        {error && (
          <p role="alert" className="rounded-xl border border-red-500/40 bg-red-500/10 p-3 text-sm text-red-300">
            {error}
          </p>
        )}
        <div ref={endRef} />
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          send(input);
        }}
        className="sticky bottom-3 mt-4 flex gap-2 rounded-2xl border border-line bg-bg/95 p-2 backdrop-blur"
      >
        <label className="flex-1">
          <span className="sr-only">Your question</span>
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                send(input);
              }
            }}
            rows={1}
            maxLength={800}
            placeholder="Ask your coach..."
            className="h-full w-full resize-none bg-transparent px-3 py-2 text-white placeholder:text-muted focus:outline-none"
          />
        </label>
        <button
          type="submit"
          disabled={loading || !input.trim()}
          className="rounded-xl bg-lime px-5 font-semibold text-black transition-opacity disabled:opacity-40"
        >
          Send
        </button>
      </form>

      <p className="mt-3 text-center text-xs text-muted">
        FitLog Coach is an AI, not a doctor. For pain, injury or medical conditions, please see a qualified professional.
      </p>
    </div>
  );
}
