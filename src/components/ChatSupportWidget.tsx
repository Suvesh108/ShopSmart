import React, { useState, useRef, useEffect } from "react";
import { MessageSquare, X, Send, Bot, Headset, Image as ImageIcon, Search, CheckCheck } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface Message {
  id: string;
  sender: "user" | "bot" | "system";
  text: string;
  timestamp: string;
  screenshot?: string;
}

interface ChatSupportWidgetProps {
  currentCart?: any[];
  currentOrders?: any[];
  userProfile?: any;
}

export const ChatSupportWidget: React.FC<ChatSupportWidgetProps> = ({
  currentCart = [],
  currentOrders = [],
  userProfile = {},
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      sender: "bot",
      text: "Hi there! 👋 I am your ShopSmart AI. Need help choosing headphones, claiming coupons, or tracking an active shipment? How can I assist you today?",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);
  const [inputText, setInputText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [screenshot附, setScreenshot附] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = async (customText?: string) => {
    const textToSend = customText || inputText;
    if (!textToSend.trim() && !screenshot附) return;

    const userMsgId = Math.random().toString(36).substring(2, 9);
    const userMsg: Message = {
      id: userMsgId,
      sender: "user",
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    if (screenshot附) {
      userMsg.screenshot = screenshot附;
      setScreenshot附(null);
    }

    setMessages((prev) => [...prev, userMsg]);
    if (!customText) setInputText("");
    setIsTyping(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [...messages, userMsg].map((m) => ({
            role: m.sender === "user" ? "user" : "model",
            content: m.text,
          })),
          context: {
            cartCount: currentCart.length,
            cartTotal: currentCart.reduce((sum, item) => sum + item.product.price * item.quantity, 0),
            orders: currentOrders.map((o) => ({ id: o.id, date: o.date, status: o.status, itemsCount: o.items.length })),
            user: userProfile,
          },
        }),
      });

      const data = await response.json();
      setMessages((prev) => [
        ...prev,
        {
          id: Math.random().toString(36).substring(2, 9),
          sender: "bot",
          text: data.text || "Hello! Sure, let me review your request.",
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    } catch {
      // Offline fallback responder
      setTimeout(() => {
        let text = "I am ShopSmart AI. I'll search our local database: Our highly recommended headphones right now are the Aura Acoustics SonicPro Ultra ($299) and the Bose QuietComfort ($249). Use coupon 'SAVE25' for 25% discount off your order!";
        const query = textToSend.toLowerCase();
        if (query.includes("ship") || query.includes("order") || query.includes("truck")) {
          if (currentOrders.length > 0) {
            const lastOrder = currentOrders[currentOrders.length - 1];
            text = `I located your order #${lastOrder.id}! Current Status: **${lastOrder.status}**. Delivery carrier estimaion: ${lastOrder.deliveryMethod.eta}. You can view complete tracking steps under 'Account > Orders > #${lastOrder.id}'.`;
          } else {
            text = "It looks like you don't have any placed orders in your profile yet. Once you proceed to checkout and buy, you'll see instant order tracking records here!";
          }
        } else if (query.includes("coupon") || query.includes("discount") || query.includes("promo")) {
          text = "Try coupon code 'SAVE25' at checkout to deduct 25% from your total cart order!";
        } else if (query.includes("return") || query.includes("refund")) {
          text = "Our refund process is extremely easy. Every purchase holds 30-day return eligibility. You can schedule a home courier pickup directly from your order detail shelf under Account.";
        }

        setMessages((prev) => [
          ...prev,
          {
            id: Math.random().toString(36).substring(2, 9),
            sender: "bot",
            text,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          },
        ]);
      }, 1000);
    } finally {
      setIsTyping(false);
    }
  };

  const escalateToHuman = () => {
    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      setMessages((prev) => [
        ...prev,
        {
          id: Math.random().toString(36).substring(2, 9),
          sender: "system",
          text: "Agent Sarah has joined your live chat session.",
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
        {
          id: Math.random().toString(36).substring(2, 9),
          sender: "bot", // using bot styling for human agent
          text: "Hello! I am Sarah, a high-touch human support specialist. I can see you're looking at our checkout or cart. How can I help resolve any questions about shipping or checkout details right now?",
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    }, 1500);
  };

  const triggerMockScreenshot = () => {
    setScreenshot附(
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBJCuWSOzGWHoM8NdvpBTD8X4EIoq_Ys5qY8j7y8dn4hhlPlTGL8vAO4S-6c9H7177T4UgwTqoj0ZIVa0JDJlsV6XVphec_PwIanmUYOgc53HSXATE4fOdyNmHbpWf06ojTE08FRhA7jTEjo5uPdDGHr26FYnV3JRjwqwZjd_2e41eUBcyWia5qohMwUBI9YQ6yAnY1nTTwuuMgMclxgKkLAQ8XvuQtz7qpd28ch-s3nceBBBTxUAqLCqGdlgkRjhavbXtceWDjTx8j"
    );
  };

  return (
    <div className="fixed bottom-6 right-6 z-[80] font-sans">
      <AnimatePresence>
        {!isOpen ? (
          <motion.button
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            onClick={() => setIsOpen(true)}
            className="w-14 h-14 bg-primary text-white dark:bg-zinc-100 dark:text-zinc-900 rounded-full flex items-center justify-center shadow-2xl cursor-pointer hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-secondary-container focus:ring-offset-2 transition-transform hover:scale-105"
            id="chat-toggle-fab"
            aria-label="Open support chat"
          >
            <MessageSquare className="w-6 h-6" />
          </motion.button>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 100 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 100 }}
            className="w-[360px] sm:w-[380px] h-[520px] bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-2xl shadow-3xl overflow-hidden flex flex-col"
            id="chat-support-window"
          >
            {/* Header */}
            <div className="bg-primary dark:bg-zinc-950 p-4 text-white flex justify-between items-center">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-secondary-container flex items-center justify-center">
                  <Bot className="w-5 h-5 text-zinc-950" />
                </div>
                <div>
                  <h3 className="font-semibold text-sm leading-tight text-white">ShopSmart Assistant</h3>
                  <span className="text-[10px] text-zinc-300 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
                    Gemini AI Powered • Online
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={escalateToHuman}
                  title="Talk to Human Agent"
                  className="p-1 px-2 bg-white/10 hover:bg-white/20 text-white rounded text-xs font-semibold flex items-center gap-1 transition-colors"
                >
                  <Headset className="w-3 h-3" />
                  Sarah
                </button>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-1 text-white/80 hover:text-white hover:bg-white/10 rounded-full transition-colors"
                  aria-label="Close support chat"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Chat Messages */}
            <div
              ref={scrollRef}
              className="flex-1 overflow-y-auto p-4 space-y-3 bg-slate-50 dark:bg-zinc-900/50 custom-scrollbar text-xs"
            >
              {messages.map((msg) => {
                if (msg.sender === "system") {
                  return (
                    <div key={msg.id} className="text-center text-[10px] text-slate-400 py-1 font-semibold italic">
                      {msg.text}
                    </div>
                  );
                }
                const isUser = msg.sender === "user";
                return (
                  <div key={msg.id} className={`flex ${isUser ? "justify-end" : "justify-start"} items-end gap-2`}>
                    {!isUser && (
                      <div className="w-6 h-6 rounded-full bg-slate-200 dark:bg-zinc-800 flex items-center justify-center flex-shrink-0">
                        <Bot className="w-3.5 h-3.5 text-slate-600 dark:text-zinc-300" />
                      </div>
                    )}
                    <div className="max-w-[80%] flex flex-col gap-1">
                      <div
                        className={`p-3 rounded-2xl leading-relaxed whitespace-pre-wrap ${
                          isUser
                            ? "bg-primary text-white dark:bg-zinc-100 dark:text-zinc-900 rounded-br-none"
                            : "bg-white dark:bg-zinc-800 text-slate-800 dark:text-zinc-200 border border-slate-200 dark:border-zinc-700/50 rounded-bl-none shadow-sm"
                        }`}
                      >
                        {msg.text}
                        {msg.screenshot && (
                          <div className="mt-2 border border-slate-200 dark:border-zinc-700 rounded-lg overflow-hidden max-h-32">
                            <span className="text-[10px] text-slate-400 p-1 block bg-slate-50 dark:bg-zinc-800/80">Captured viewport attachment:</span>
                            <img src={msg.screenshot} alt="Captured Attachment" className="w-full object-cover" />
                          </div>
                        )}
                      </div>
                      <span className={`text-[9px] text-slate-400 px-1 ${isUser ? "text-right" : "text-left"}`}>
                        {msg.timestamp}
                      </span>
                    </div>
                  </div>
                );
              })}

              {isTyping && (
                <div className="flex justify-start items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-slate-200 dark:bg-zinc-800 flex items-center justify-center flex-shrink-0">
                    <Bot className="w-3.5 h-3.5 text-slate-600 dark:text-zinc-300" />
                  </div>
                  <div className="bg-white dark:bg-zinc-800 p-3 py-2 rounded-2xl rounded-bl-none border border-slate-200 dark:border-zinc-700/50 flex items-center gap-1 shadow-sm">
                    <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" />
                    <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce [animation-delay:0.2s]" />
                    <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce [animation-delay:0.4s]" />
                  </div>
                </div>
              )}
            </div>

            {/* Quick Helper Prompts */}
            <div className="p-2 bg-slate-100 dark:bg-zinc-900 border-t border-slate-200 dark:border-zinc-800 flex gap-1.5 overflow-x-auto hide-scrollbar scroll-smooth">
              <button
                onClick={() => handleSend("Where is my active order?")}
                className="text-[10px] bg-white dark:bg-zinc-800 hover:bg-slate-50 dark:hover:bg-zinc-700 text-slate-700 dark:text-zinc-300 px-2.5 py-1.5 rounded-full whitespace-nowrap border border-slate-200/60 dark:border-zinc-700 transition-colors flex-shrink-0 cursor-pointer shadow-xs"
              >
                Track Order
              </button>
              <button
                onClick={() => handleSend("Suggest a best-selling headphone model")}
                className="text-[10px] bg-white dark:bg-zinc-800 hover:bg-slate-50 dark:hover:bg-zinc-700 text-slate-700 dark:text-zinc-300 px-2.5 py-1.5 rounded-full whitespace-nowrap border border-slate-200/60 dark:border-zinc-700 transition-colors flex-shrink-0 cursor-pointer shadow-xs"
              >
                Suggest Headphones
              </button>
              <button
                onClick={() => handleSend("Is there any active coupon or promo code available?")}
                className="text-[10px] bg-white dark:bg-zinc-800 hover:bg-slate-50 dark:hover:bg-zinc-700 text-slate-700 dark:text-zinc-300 px-2.5 py-1.5 rounded-full whitespace-nowrap border border-slate-200/60 dark:border-zinc-700 transition-colors flex-shrink-0 cursor-pointer shadow-xs"
              >
                Claim Coupons
              </button>
              <button
                onClick={() => handleSend("How can I initiate a product return or refund?")}
                className="text-[10px] bg-white dark:bg-zinc-800 hover:bg-slate-50 dark:hover:bg-zinc-700 text-slate-700 dark:text-zinc-300 px-2.5 py-1.5 rounded-full whitespace-nowrap border border-slate-200/60 dark:border-zinc-700 transition-colors flex-shrink-0 cursor-pointer shadow-xs"
              >
                Returns & Refunds
              </button>
            </div>

            {/* Input Bar */}
            <div className="p-3 border-t border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 flex gap-2 items-center">
              <button
                onClick={triggerMockScreenshot}
                title="Attach current viewport screenshot"
                className={`p-2 rounded-lg transition-colors flex-shrink-0 ${
                  screenshot附
                    ? "bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400"
                    : "text-slate-400 hover:text-slate-600 dark:hover:text-zinc-300 hover:bg-slate-50 dark:hover:bg-zinc-800"
                }`}
              >
                {screenshot附 ? <CheckCheck className="w-5 h-5 animate-pulse" /> : <ImageIcon className="w-5 h-5" />}
              </button>
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSend()}
                placeholder="Ask about orders, products, or policies..."
                className="flex-grow h-10 border border-slate-200 dark:border-zinc-700/80 rounded-xl px-3 bg-slate-50 dark:bg-zinc-900 text-slate-800 dark:text-zinc-200 placeholder:text-slate-400 focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary text-xs"
              />
              <button
                onClick={() => handleSend()}
                className="w-10 h-10 bg-primary text-white dark:bg-zinc-100 dark:text-zinc-900 hover:bg-slate-800 rounded-xl flex items-center justify-center flex-shrink-0 cursor-pointer shadow-md transition-transform active:scale-95"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
