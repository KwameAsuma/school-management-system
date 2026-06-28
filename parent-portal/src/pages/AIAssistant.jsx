import React, { useState, useRef, useEffect } from "react";
import { aiApi } from "../api/ai.api";
import { Button } from "../components/ui/Button";
import { Spinner } from "../components/ui/Spinner";
import { Send } from "lucide-react";
import toast from "react-hot-toast";

export default function AIAssistant() {
  const [messages, setMessages] = useState([
    {
      id: "0",
      role: "assistant",
      content: `Hello! I'm ${import.meta.env.VITE_PARENT_AI_NAME}. How can I help?`,
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const endRef = useRef(null);

  const scroll = () => endRef.current?.scrollIntoView({ behavior: "smooth" });
  useEffect(() => {
    scroll();
  }, [messages]);

  const send = async (e) => {
    e?.preventDefault();
    if (!input.trim()) return;
    const userMsg = { id: Date.now().toString(), role: "user", content: input };
    setMessages((m) => [...m, userMsg]);
    setInput("");
    setLoading(true);
    try {
      const conv = messages.map((m) => ({ role: m.role, content: m.content }));
      const res = await aiApi.sendMessage(userMsg.content, conv);
      const assistant = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: res.response,
      };
      setMessages((m) => [...m, assistant]);
    } catch (err) {
      toast.error("Failed to get AI response");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col min-h-[20rem] h-full max-h-[min(calc(100vh-8rem),calc(100dvh-8rem))] bg-[var(--color-surface)] border border-[var(--color-border)] rounded-md shadow-[0_1px_3px_rgba(0,0,0,0.06)] min-w-0">
      <div className="p-4 border-b border-[var(--color-border)] shrink-0">
        <h2 className="font-display text-[22px] font-bold text-[var(--color-text)] truncate">
          {import.meta.env.VITE_PARENT_AI_NAME}
        </h2>
        <p className="font-body text-sm text-[var(--color-text-muted)]">
          Ask about your child&apos;s school activities.
        </p>
      </div>

      <div className="flex-1 overflow-y-auto overflow-x-hidden p-4 space-y-4 min-h-0">
        {messages.map((m) => (
          <div
            key={m.id}
            className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`max-w-[85vw] sm:max-w-md lg:max-w-xl px-4 py-3 rounded-md break-words font-body text-sm ${
                m.role === "user"
                  ? "bg-[var(--color-primary)] text-white rounded-br-none"
                  : "bg-[var(--color-surface-2)] text-[var(--color-text)] rounded-bl-none"
              }`}
            >
              {m.content}
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start">
            <div className="bg-[var(--color-surface-2)] px-4 py-3 rounded-md rounded-bl-none flex items-center gap-2">
              <Spinner size="sm" />
            </div>
          </div>
        )}
        <div ref={endRef} />
      </div>

      <form onSubmit={send} className="p-4 border-t border-[var(--color-border)] flex gap-2 shrink-0 min-w-0">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="flex-1 min-w-0 py-2 px-3 border border-[var(--color-border)] rounded-md text-sm font-body bg-white text-[var(--color-text)] placeholder:text-[var(--color-text-faint)] focus:border-[var(--color-primary)] focus:outline-none focus:ring-2 focus:ring-[rgba(27,67,50,0.15)]"
          placeholder="Type a message..."
        />
        <Button type="submit" disabled={loading} className="min-h-[2.5rem] min-w-[2.5rem] shrink-0 flex items-center justify-center">
          <Send size={18} strokeWidth={2} />
        </Button>
      </form>
    </div>
  );
}
