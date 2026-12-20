"use client";

import type React from "react";

import { useState, useRef, useEffect } from "react";
import { MessageCircle, X, Send, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { chatNodes, MAIN_MENU_PAYLOAD, type QuickReply } from "@/lib/chat-payloads";

type Message = {
  id: string;
  role: "user" | "assistant";
  content: string;
  replies?: QuickReply[];
};

const welcomeNode = chatNodes[MAIN_MENU_PAYLOAD];

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome-message",
      role: "assistant",
      content: welcomeNode.message,
      replies: welcomeNode.replies,
    },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages]);

  const sendToBot = async (body: { payload?: string; message?: string }) => {
    setIsLoading(true);
    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const data = await response.json();

      setMessages((prev) => [
        ...prev,
        {
          id: `${Date.now()}-assistant`,
          role: "assistant",
          content: data.message || "Sorry, I couldn't generate a response.",
          replies: data.replies,
        },
      ]);
    } catch (error) {
      console.error("Error sending message:", error);
      setMessages((prev) => [
        ...prev,
        {
          id: `${Date.now()}-assistant`,
          role: "assistant",
          content:
            "Sorry, I'm having trouble connecting right now. Please try again later.",
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleQuickReply = (reply: QuickReply) => {
    if (isLoading) return;
    setMessages((prev) => [
      ...prev,
      { id: `${Date.now()}-user`, role: "user", content: reply.label },
    ]);
    sendToBot({ payload: reply.payload });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const text = input.trim();
    setMessages((prev) => [
      ...prev,
      { id: `${Date.now()}-user`, role: "user", content: text },
    ]);
    setInput("");
    sendToBot({ message: text });
  };

  return (
    <>
      {/* Chat toggle button */}
      <Button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-4 sm:bottom-6 right-4 sm:right-6 rounded-full h-12 w-12 sm:h-14 sm:w-14 shadow-lg z-50"
        size="icon"
        aria-label={isOpen ? "Close chat" : "Open chat"}
      >
        {isOpen ? (
          <X className="h-5 w-5 sm:h-6 sm:w-6" />
        ) : (
          <MessageCircle className="h-5 w-5 sm:h-6 sm:w-6" />
        )}
      </Button>

      {/* Chat window */}
      <div
        className={cn(
          "fixed bottom-20 sm:bottom-24 right-4 sm:right-6 w-[calc(100%-2rem)] sm:w-80 md:w-96 bg-background rounded-sm shadow-xl border border-border overflow-hidden transition-all duration-300 ease-in-out flex flex-col z-50 max-w-md",
          isOpen
            ? "h-[65vh] sm:h-[32rem] opacity-100"
            : "h-0 opacity-0 pointer-events-none"
        )}
      >
        {/* Chat header */}
        <div className="p-3 sm:p-4 border-b border-border bg-primary text-primary-foreground">
          <h3 className="font-serif text-sm sm:text-base">
            Periphery Assistant
          </h3>
          <p className="text-xs opacity-70">
            Quick answers on shipping, sizing & more
          </p>
        </div>

        {/* Chat messages */}
        <div className="flex-1 overflow-y-auto p-3 sm:p-4 space-y-3 sm:space-y-4">
          {messages.map((message) => (
            <div key={message.id}>
              <div
                className={cn(
                  "flex",
                  message.role === "user" ? "justify-end" : "justify-start"
                )}
              >
                <div
                  className={cn(
                    "max-w-[85%] rounded-sm p-2.5 sm:p-3",
                    message.role === "user"
                      ? "bg-primary text-primary-foreground"
                      : "bg-secondary"
                  )}
                >
                  {message.role === "assistant" && (
                    <p className="text-[11px] uppercase tracking-label text-muted-foreground mb-1">
                      Assistant
                    </p>
                  )}
                  <p className="text-xs sm:text-sm whitespace-pre-wrap">
                    {message.content}
                  </p>
                </div>
              </div>

              {message.role === "assistant" &&
                message.replies &&
                message.replies.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mt-2 justify-start">
                    {message.replies.map((reply) => (
                      <button
                        key={reply.payload}
                        onClick={() => handleQuickReply(reply)}
                        disabled={isLoading}
                        className="text-[11px] sm:text-xs px-2.5 py-1.5 border border-input rounded-sm hover:border-foreground hover:text-oxide transition-colors disabled:opacity-40"
                      >
                        {reply.label}
                      </button>
                    ))}
                  </div>
                )}
            </div>
          ))}
          {isLoading && (
            <div className="flex justify-start">
              <div className="max-w-[85%] rounded-sm p-2.5 sm:p-3 bg-secondary">
                <Loader2 className="h-3.5 w-3.5 animate-spin text-muted-foreground" />
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Chat input */}
        <form
          onSubmit={handleSubmit}
          className="p-3 sm:p-4 border-t border-border"
        >
          <div className="flex items-end gap-2">
            <Textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about shipping, sizing, returns..."
              className="min-h-[40px] sm:min-h-[60px] text-xs sm:text-sm resize-none"
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  handleSubmit(e);
                }
              }}
            />
            <Button
              type="submit"
              size="icon"
              disabled={!input.trim() || isLoading}
              className="flex-shrink-0 h-8 w-8 sm:h-10 sm:w-10"
            >
              {isLoading ? (
                <Loader2 className="h-3 w-3 sm:h-4 sm:w-4 animate-spin" />
              ) : (
                <Send className="h-3 w-3 sm:h-4 sm:w-4" />
              )}
            </Button>
          </div>
        </form>
      </div>
    </>
  );
}
