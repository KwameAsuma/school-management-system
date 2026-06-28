import { useState, useRef, useEffect } from "react";
import { aiApi } from "../api/ai.api";
import { Button } from "../components/ui/Button";
import { Input } from "../components/ui/Input";
import { Badge } from "../components/ui/Badge";
import { Spinner } from "../components/ui/Spinner";
import { Send } from "lucide-react";
import toast from "react-hot-toast";

export function AIAssistant() {
  const [messages, setMessages] = useState([
    {
      id: "0",
      role: "assistant",
      content: `Hello! I'm ${import.meta.env.VITE_ADMIN_AI_NAME}, your School Management Assistant. How can I help you today?`,
      toolsUsed: [],
    },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage = {
      id: Date.now().toString(),
      role: "user",
      content: input,
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    try {
      // Build conversation history for the API
      const conversationHistory = messages.map((msg) => ({
        role: msg.role,
        content: msg.content,
      }));

      const response = await aiApi.sendMessage(input, conversationHistory);

      const aiMessage = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: response.response,
        toolsUsed: response.toolsUsed || [],
      };

      setMessages((prev) => [...prev, aiMessage]);
    } catch (error) {
      toast.error("Failed to get response from AI");
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col min-h-[20rem] h-full max-h-[min(calc(100vh-8rem),calc(100dvh-8rem))] bg-[var(--color-surface)] border border-[var(--color-border)] rounded-md shadow-[0_1px_3px_rgba(0,0,0,0.06)] min-w-0">
      <div className="border-b border-[var(--color-border)] p-4 shrink-0">
        <h1 className="font-display text-[22px] font-bold text-[var(--color-text)] truncate">
          {import.meta.env.VITE_ADMIN_AI_NAME}
        </h1>
        <p className="font-body text-sm text-[var(--color-text-muted)]">School Management Assistant</p>
      </div>

      <div className="flex-1 overflow-y-auto overflow-x-hidden p-4 space-y-4 min-h-0">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`max-w-[85vw] sm:max-w-xs lg:max-w-md xl:max-w-lg px-4 py-3 rounded-md break-words font-body text-sm ${
                message.role === "user"
                  ? "bg-[var(--color-primary)] text-white rounded-br-none"
                  : "bg-[var(--color-surface-2)] text-[var(--color-text)] rounded-bl-none"
              }`}
            >
              <p className="whitespace-pre-wrap">{message.content}</p>
              {message.toolsUsed && message.toolsUsed.length > 0 && (
                <div className="flex gap-2 mt-2 flex-wrap">
                  {message.toolsUsed.map((tool, idx) => (
                    <Badge key={idx} variant="blue">{tool}</Badge>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-[var(--color-surface-2)] text-[var(--color-text)] px-4 py-3 rounded-md rounded-bl-none flex items-center gap-2">
              <Spinner size="sm" />
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="border-t border-[var(--color-border)] p-4 shrink-0">
        <form onSubmit={handleSendMessage} className="flex gap-2 min-w-0">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type your message..."
            disabled={isLoading}
            className="flex-1 min-w-0 py-2 px-3 border border-[var(--color-border)] rounded-md text-sm font-body bg-white text-[var(--color-text)] placeholder:text-[var(--color-text-faint)] focus:border-[var(--color-primary)] focus:outline-none focus:ring-2 focus:ring-[rgba(27,67,50,0.15)] disabled:bg-[var(--color-surface-2)]"
          />
          <Button
            type="submit"
            disabled={isLoading || !input.trim()}
            className="flex items-center justify-center min-h-[2.5rem] min-w-[2.5rem] shrink-0"
            aria-label="Send"
          >
            <Send size={18} strokeWidth={2} />
          </Button>
        </form>
      </div>
    </div>
  );
}
