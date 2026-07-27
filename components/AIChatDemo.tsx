"use client";

import { useState } from "react";
import { Send, Bot, User } from "lucide-react";

type Msg = { role: "user" | "assistant"; text: string };

const canned = [
  "I can help you plan a learning path — what topic are you starting with?",
  "Great question. Once connected to a real model, I'll answer this with up-to-date information.",
  "Here's a starting point — break the problem into smaller steps and tackle one at a time.",
];

export default function AIChatDemo() {
  const [messages, setMessages] = useState<Msg[]>([
    { role: "assistant", text: "Hi! I'm the JoeNetz AI Assistant demo. Ask me anything." },
  ]);
  const [input, setInput] = useState("");

  function send() {
    if (!input.trim()) return;
    const userMsg: Msg = { role: "user", text: input };
    const reply: Msg = { role: "assistant", text: canned[Math.floor(Math.random() * canned.length)] };
    setMessages((m) => [...m, userMsg, reply]);
    setInput("");
  }

  return (
    <div className="flex h-[420px] flex-col rounded-card border border-slate/10 bg-white shadow-elevated dark:border-white/10 dark:bg-white/5">
      <div className="flex-1 space-y-4 overflow-y-auto p-5">
        {messages.map((m, i) => (
          <div key={i} className={`flex items-start gap-2.5 ${m.role === "user" ? "flex-row-reverse" : ""}`}>
            <div className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-electric/10 text-electric">
              {m.role === "user" ? <User size={15} /> : <Bot size={15} />}
            </div>
            <p
              className={`max-w-[75%] rounded-2xl px-4 py-2.5 text-sm ${
                m.role === "user"
                  ? "bg-electric text-white"
                  : "bg-hover text-ink dark:bg-white/10 dark:text-crisp"
              }`}
            >
              {m.text}
            </p>
          </div>
        ))}
      </div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          send();
        }}
        className="flex items-center gap-2 border-t border-slate/10 p-3 dark:border-white/10"
      >
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask the AI assistant..."
          className="flex-1 rounded-btn border border-slate/15 px-4 py-2.5 text-sm focus:border-electric focus:outline-none dark:border-white/15 dark:bg-transparent dark:text-crisp"
        />
        <button
          type="submit"
          aria-label="Send message"
          className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-electric text-white hover:bg-[#1d4ed8]"
        >
          <Send size={16} />
        </button>
      </form>
    </div>
  );
}
