/* eslint-disable react/no-array-index-key */
"use client";

import { useMemo, useState } from "react";
import styles from "./LiveBotSimulator.module.css";

type Message = {
  author: "customer" | "whatshep";
  text: string;
};

const cannedReplies: Record<string, string> = {
  shipping:
    "Absolutely! Your parcel is assigned to courier AeroLogix and will depart the hub at 18:10 today. I will send your tracking link as soon as the label prints.",
  refund:
    "I can submit the refund now. The appointment deposit will return to the original card within 3-5 banking days. Would you like the confirmation emailed or sent here?",
  upgrade:
    "Great choice. I've reserved the Pro automation add-on and will activate the advanced analytics dashboard alongside your current plan.",
  greeting:
    "Hello! I'm Whatshep, the Regard AI bot. Ask me anything about your orders, bookings, or automations—I respond instantly."
};

const quickPrompts = [
  { label: "Delivery ETA", key: "shipping", text: "Is order 6512 still delivering tonight?" },
  { label: "Refund policy", key: "refund", text: "I need to trigger a refund for yesterday's session." },
  { label: "Upgrade plan", key: "upgrade", text: "Please upgrade my automation plan to Pro." },
  { label: "Say hi", key: "greeting", text: "Hi Whatshep!" }
];

function generateReply(input: string) {
  const normalized = input.toLowerCase();
  if (normalized.includes("ship") || normalized.includes("deliver")) {
    return cannedReplies.shipping;
  }
  if (normalized.includes("refund") || normalized.includes("cancel")) {
    return cannedReplies.refund;
  }
  if (normalized.includes("upgrade") || normalized.includes("plan")) {
    return cannedReplies.upgrade;
  }
  if (normalized.includes("hello") || normalized.includes("hi")) {
    return cannedReplies.greeting;
  }

  return "Let me investigate that for you. I’m syncing with our systems and will update you with details in a few seconds.";
}

export function LiveBotSimulator() {
  const [messages, setMessages] = useState<Message[]>([
    {
      author: "whatshep",
      text: "Welcome 👋 I’m Whatshep, your Regard AI bot. Choose a prompt or type your question below."
    }
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const textAreaId = useMemo(() => `chat-input-${Math.random().toString(36).slice(2, 8)}`, []);

  const sendMessage = (text: string) => {
    if (!text.trim()) return;
    const userMessage: Message = { author: "customer", text: text.trim() };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsTyping(true);
    setTimeout(() => {
      const reply = generateReply(text);
      setMessages((prev) => [...prev, { author: "whatshep", text: reply }]);
      setIsTyping(false);
    }, 700);
  };

  return (
    <section id="live-demo" className={styles.section}>
      <div className="container">
        <div className={styles.wrapper}>
          <div className={styles.copy}>
            <span className="tag">See it live</span>
            <h2 className="section-title">Test the Regard AI brain in Whatshep</h2>
            <p className="section-subtitle">
              Fire sample prompts or ask anything you would during a real conversation. The simulator mirrors how Whatshep
              triages, responds, and hand-offs to humans instantly.
            </p>
            <div className={styles.highlights}>
              <div>
                <strong>Memory aware</strong>
                <span>Understands context across the thread.</span>
              </div>
              <div>
                <strong>Policy aligned</strong>
                <span>Guards tone, compliance, and escalation paths.</span>
              </div>
              <div>
                <strong>Workflow native</strong>
                <span>Triggers automations straight from the chat.</span>
              </div>
            </div>
          </div>

          <div className={`${styles.simulator} glass`}>
            <header>
              <div>
                <span className={styles.statusDot} />
                <strong>Whatshep sandbox</strong>
              </div>
              <span>Powered by Regard AI</span>
            </header>
            <div className={styles.promptRow}>
              {quickPrompts.map((prompt) => (
                <button key={prompt.key} type="button" onClick={() => sendMessage(prompt.text)}>
                  {prompt.label}
                </button>
              ))}
            </div>
            <div className={styles.messages} role="log" aria-live="polite">
              {messages.map((message, index) => (
                <div
                  key={`${message.author}-${index}`}
                  className={message.author === "customer" ? styles.customerBubble : styles.botBubble}
                >
                  <span>{message.author === "customer" ? "You" : "Whatshep"}</span>
                  <p>{message.text}</p>
                </div>
              ))}
              {isTyping && (
                <div className={styles.typing}>
                  <span>Whatshep is typing</span>
                  <span className={styles.dots}>
                    <span />
                    <span />
                    <span />
                  </span>
                </div>
              )}
            </div>
            <form
              className={styles.form}
              onSubmit={(event) => {
                event.preventDefault();
                sendMessage(input);
              }}
            >
              <label htmlFor={textAreaId} className="sr-only">
                Message Whatshep
              </label>
              <textarea
                id={textAreaId}
                placeholder="Ask Whatshep anything..."
                value={input}
                rows={2}
                onChange={(event) => setInput(event.target.value)}
              />
              <button type="submit" disabled={!input.trim() || isTyping}>
                Send
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
