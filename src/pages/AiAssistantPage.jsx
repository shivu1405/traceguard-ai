import React, { useState, useRef, useEffect } from "react";
import { useApp } from "../context/AppContext";
import { motion } from "framer-motion";
import { Sparkles, Send, Bot, User, ArrowRight, CornerDownLeft } from "lucide-react";

export const AiAssistantPage = () => {
  const { isHealed } = useApp();
  const messagesEndRef = useRef(null);

  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: "m-1",
      sender: "bot",
      timestamp: "11:31 AM",
      text: "Hello! I am TraceGuard AI, your operational incident assistant. Ask me anything about current API anomalies, latency spikes, or suggested rollbacks."
    }
  ]);

  const quickPrompts = [
    { text: "Why is checkout failing?", replyKey: "checkout" },
    { text: "What caused the latency spike?", replyKey: "latency" },
    { text: "Which APIs are affected?", replyKey: "apis" },
    { text: "Suggest fixes", replyKey: "fixes" }
  ];

  const replies = {
    checkout: isHealed 
      ? "Checkout operations are now fully healthy. The previous failures were caused by HTTP 504 timeouts at the `/api/v1/payment/charge` endpoint. This has been resolved by reverting Release v2.45.1 to v2.45.0, restoring stable connection pooling."
      : "Checkout failures are stemming from connection timeouts inside the Payment Gateway. During deployment v2.45.1, the database read-replica URL configuration mapping was misconfigured, leading to connection pool starvation. Any attempts to charge cards are timing out at `/api/v1/payment/charge` with HTTP 504 Gateway Timeouts.",
    latency: isHealed
      ? "Latency metrics have stabilized back to a baseline average of 145ms. The previous spike of 8,240ms was resolved when traffic routing was restored to the primary database replica pools."
      : "The average latency spike from 145ms to 8,240ms began exactly at 11:27 AM, just 3 minutes after DevOps completed Release v2.45.1. The Payment API connection pool reached a hard maximum of 100 open threads waiting on replica availability, locking downstream checkout threads.",
    apis: isHealed
      ? "All monitored APIs (Payment Gateway API, Checkout API, Cart API, Search API, Auth Service) are fully nominal and returning healthy status states (HTTP 200)."
      : "Two critical services are heavily impacted by the pool exhaustion:\n1. Payment Gateway API (/api/v1/payment/charge) -> 94.2% timeout rate.\n2. Checkout API (/api/v1/checkout/complete) -> 95.0% failure rate due to downstream blocking.",
    fixes: isHealed
      ? "No further actions required. Release v2.45.0 is currently healthy and monitoring telemetry is normal."
      : "I highly recommend triggering an immediate rollback to Release v2.45.0. This reverts the database configuration settings and restores billing connections instantly. (You can trigger this directly from the Overview panel)."
  };

  const handleSend = (text, key) => {
    if (!text.trim()) return;

    // Add user message
    const userMsg = {
      id: `usr-${Date.now()}`,
      sender: "user",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      text: text
    };

    setMessages(prev => [...(Array.isArray(prev) ? prev : []), userMsg]);
    setInput("");
    setIsTyping(true);

    // Simulate AI response delay
    setTimeout(() => {
      const botReplyText = replies[key] || "I'm analyzing that query inside our telemetry metrics log database. For our mock MVP scope, please click one of our curated quick prompts above to explore Zomato's incident story!";
      
      const botMsg = {
        id: `bot-${Date.now()}`,
        sender: "bot",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        text: botReplyText
      };

      setMessages(prev => [...(Array.isArray(prev) ? prev : []), botMsg]);
      setIsTyping(false);
    }, 1500);
  };

  // Scroll to bottom on updates
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const safeMessages = Array.isArray(messages) ? messages : [];
  const safePrompts = Array.isArray(quickPrompts) ? quickPrompts : [];

  return (
    <div className="flex flex-col lg:flex-row gap-8 h-[calc(100vh-12rem)] select-none">
      
      {/* Quick Prompts Panel */}
      <div className="w-full lg:w-80 shrink-0 flex flex-col justify-between p-6 bg-white border border-brand-charcoal-border rounded-2xl relative overflow-hidden bg-gradient-to-b from-white to-[#FAF9F7]/20 shadow-sm">
        <div className="absolute top-0 right-0 w-24 h-24 rounded-full amber-glow pointer-events-none opacity-40 filter blur-xl" />
        
        <div>
          <div className="flex items-center gap-2 mb-4 border-b border-brand-charcoal-border pb-4 select-none">
            <Sparkles className="w-4 h-4 text-brand-walnut" />
            <h3 className="font-display font-semibold text-brand-espresso-dark text-base">Suggested Prompts</h3>
          </div>
          
          <p className="text-xs text-brand-walnut/70 font-normal leading-relaxed mb-4">
            Click any question to ask TraceGuard AI about the current state of Zomato Production APIs:
          </p>

          <div className="space-y-3">
            {safePrompts.map((prm, idx) => (
              <button
                key={idx}
                onClick={() => handleSend(prm.text, prm.replyKey)}
                disabled={isTyping}
                className="w-full text-left p-3.5 rounded-xl bg-[#FAF9F7]/70 border border-brand-charcoal-border hover:border-brand-beige-dark text-[13px] text-brand-walnut hover:text-brand-espresso-dark font-sans font-medium transition-all flex items-center justify-between group shadow-sm"
              >
                <span>{prm.text}</span>
                <ArrowRight className="w-3.5 h-3.5 opacity-40 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" />
              </button>
            ))}
          </div>
        </div>

        <div className="text-[10px] text-brand-walnut-light/50 font-sans pt-4 border-t border-brand-charcoal-border/40 mt-4 leading-relaxed font-semibold uppercase tracking-widest">
          TraceGuard AI leverages Google Gemini reasoning over real-time trace streams.
        </div>
      </div>

      {/* Main Chat Interface */}
      <div className="flex-1 bg-white border border-brand-charcoal-border rounded-2xl flex flex-col justify-between overflow-hidden shadow-sm">
        
        {/* Chat Header */}
        <div className="h-14 border-b border-brand-charcoal-border/80 px-6 flex items-center justify-between bg-[#FAF9F7]/40 select-none">
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-brand-green animate-pulse" />
            <span className="text-[13px] font-semibold text-brand-espresso-dark font-sans">Assistant Console Connected</span>
          </div>
          <span className="text-[10px] text-brand-walnut/50 font-sans uppercase tracking-widest font-semibold">Socket: active</span>
        </div>

        {/* Message Thread */}
        <div className="flex-1 overflow-y-auto no-scrollbar p-6 space-y-4 select-text bg-[#FAF9F7]/10">
          {safeMessages.map((msg) => {
            const isBot = msg?.sender === "bot";
            return (
              <motion.div
                key={msg?.id || Math.random()}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className={`flex gap-3 max-w-2xl ${isBot ? "mr-auto" : "ml-auto flex-row-reverse"}`}
              >
                <div className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 border select-none ${
                  isBot 
                    ? "bg-white border-brand-charcoal-border text-brand-walnut shadow-sm" 
                    : "bg-brand-walnut border-brand-walnut/30 text-white"
                }`}>
                  {isBot ? <Bot className="w-4 h-4 text-brand-walnut" /> : <User className="w-4 h-4 text-white" />}
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-xs font-sans text-brand-walnut/50">
                    <span className="font-semibold text-brand-espresso-dark">{isBot ? "TraceGuard AI" : "You"}</span>
                    <span>•</span>
                    <span>{msg?.timestamp || "11:31 AM"}</span>
                  </div>
                  <div className={`p-3.5 rounded-2xl text-sm leading-relaxed font-sans whitespace-pre-line shadow-sm border ${
                    isBot 
                      ? "bg-[#FAF9F7] border-brand-charcoal-border text-brand-charcoal font-normal" 
                      : "bg-[#F3F3F1] border-brand-charcoal-border/70 text-brand-espresso-dark font-normal"
                  }`}>
                    {msg?.text}
                  </div>
                </div>
              </motion.div>
            );
          })}

          {isTyping && (
            <div className="flex gap-3 mr-auto max-w-md">
              <div className="w-8 h-8 rounded-xl flex items-center justify-center border bg-white border-brand-charcoal-border text-brand-walnut shadow-sm">
                <Bot className="w-4 h-4 text-brand-walnut animate-pulse" />
              </div>
              <div className="space-y-1">
                <div className="text-xs font-sans text-brand-walnut/50">
                  <span className="font-semibold text-brand-espresso-dark">TraceGuard AI</span>
                  <span> is analyzing...</span>
                </div>
                <div className="p-3 bg-[#FAF9F7] border border-brand-charcoal-border rounded-xl flex items-center gap-1.5 py-4 px-5 shadow-sm">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-charcoal/50 block animate-bounce [animation-delay:-0.3s]" />
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-charcoal/50 block animate-bounce [animation-delay:-0.15s]" />
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-charcoal/50 block animate-bounce" />
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Bar */}
        <div className="p-4 border-t border-brand-charcoal-border bg-white select-none">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend(input, null);
            }}
            className="flex gap-3 items-center bg-[#FAF9F7] border border-brand-charcoal-border rounded-xl px-4 py-2 hover:border-brand-beige-dark transition-colors"
          >
            <input
              type="text"
              placeholder="Ask anything or click a suggested prompt..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={isTyping}
              className="flex-1 bg-transparent border-transparent focus:border-transparent focus:ring-0 text-sm font-sans text-brand-espresso-dark placeholder-brand-walnut/30 outline-none h-8 select-text"
            />
            <div className="flex items-center gap-3 font-sans text-[10px] text-brand-walnut-light/50 font-semibold uppercase tracking-wider">
              <span className="hidden sm:flex items-center gap-1">
                <span>Enter</span>
                <CornerDownLeft className="w-3 h-3 text-brand-walnut/40" />
              </span>
              <button
                type="submit"
                disabled={isTyping || !input.trim()}
                className={`p-2 rounded-lg transition-all flex items-center justify-center shrink-0 ${
                  input.trim() && !isTyping 
                    ? "bg-brand-charcoal text-white shadow hover:bg-brand-charcoal/90" 
                    : "bg-[#FAF9F7] border border-[#EBEBE9] text-brand-walnut/20 cursor-not-allowed"
                }`}
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
export default AiAssistantPage;
