import React, { useState, useMemo } from "react";
import {
  HelpCircle,
  Search,
  MessageSquare,
  Clock,
  CircleCheck,
  ChevronDown,
  X,
  PhoneCall,
  Activity
} from "lucide-react";
import { FAQ_TOPICS } from "../data";

interface HelpCenterProps {
  showToast: (msg: string, type?: "success" | "info" | "warning" | "error") => void;
}

export const HelpCenter: React.FC<HelpCenterProps> = ({ showToast }) => {
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [expandedFaqIdx, setExpandedFaqIdx] = useState<number | null>(null);

  // Form states
  const [contactName, setContactName] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [contactTopic, setContactTopic] = useState("");
  const [contactMessage, setContactMessage] = useState("");

  const [activeTicket, setActiveTicket] = useState<{ id: string; topic: string; date: string } | null>(null);

  const flattedFaqs = useMemo(() => {
    const list: { question: string; answer: string; categorySlug: string }[] = [];
    FAQ_TOPICS.forEach((topic) => {
      const slug = topic.id.split("-")[1] || "general";
      const catSlug = slug === "orders" ? "shipping" : slug === "payments" ? "payments" : "warranty";
      topic.faqs.forEach((item) => {
        list.push({
          question: item.q,
          answer: item.a,
          categorySlug: catSlug
        });
      });
    });
    return list;
  }, []);

  const filteredFaqs = useMemo(() => {
    return flattedFaqs.filter((faq) => {
      const matchesCat = selectedCategory === "all" || faq.categorySlug === selectedCategory;
      const matchesQuery = query === "" ||
        faq.question.toLowerCase().includes(query.toLowerCase()) ||
        faq.answer.toLowerCase().includes(query.toLowerCase());
      return matchesCat && matchesQuery;
    });
  }, [flattedFaqs, query, selectedCategory]);

  const handleCreateTicketSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactName.trim() || !contactMessage.trim()) return;

    const generatedId = "TKT-" + Math.floor(Math.random() * 90000 + 10000);
    setActiveTicket({
      id: generatedId,
      topic: contactTopic || "General sound inquiry",
      date: "Just now",
    });

    setContactName("");
    setContactEmail("");
    setContactMessage("");
    showToast(`Support Ticket ${generatedId} created! Support agent will call you soon.`, "success");
  };

  return (
    <div className="font-sans min-h-screen bg-slate-50 dark:bg-zinc-950 pb-20 select-none text-left text-xs">
      {/* Search Header Hero area */}
      <section className="bg-white dark:bg-zinc-900 border-b border-slate-200 dark:border-zinc-800 p-8 md:p-12 text-center select-none-elements">
        <div className="max-w-2xl mx-auto space-y-4">
          <span className="text-[10px] uppercase font-black text-indigo-650 block tracking-widest">ShopSmart Customer care center</span>
          <h1 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-zinc-100">How can we support your listening sessions today?</h1>
          
          <div className="relative">
            <Search className="absolute left-4.5 top-3.5 w-4.5 h-4.5 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search return policies, sound warranties, custom shipping codes..."
              className="w-full h-12 pl-12 pr-4 border border-slate-220 dark:border-zinc-700/80 rounded-2xl bg-slate-50 text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-indigo-650"
            />
          </div>
        </div>
      </section>

      {/* Categories chips selections */}
      <section className="max-w-4xl mx-auto px-4 pt-8">
        <div className="flex gap-2.5 overflow-x-auto pb-1.5 justify-center">
          {[
            { id: "all", name: "All Solutions FAQ" },
            { id: "shipping", name: "Shipping & Courier logistics" },
            { id: "warranty", name: "Garanties & Noise Repair" },
            { id: "payments", name: "Card refunds & UPI" }
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`h-9 px-4 rounded-full text-xs font-black transition-all cursor-pointer ${
                selectedCategory === cat.id
                  ? "bg-primary dark:bg-zinc-100 dark:text-zinc-950 text-white shadow"
                  : "bg-white dark:bg-zinc-850 hover:bg-slate-100 text-slate-505 dark:text-zinc-300"
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </section>

      {/* Main split solutions & tickets */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8 grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* FAQs layout list left */}
        <div className="md:col-span-2 space-y-4">
          <span className="text-[10px] text-slate-400 font-extrabold uppercase tracking-widest block">Solutions Index ({filteredFaqs.length})</span>
          
          {filteredFaqs.length === 0 ? (
            <div className="bg-white p-12 text-center border rounded-2xl text-slate-400">
              <HelpCircle className="w-12 h-12 text-slate-350 mx-auto mb-3" />
              <p className="font-bold">No solution located for current keywords</p>
              <p className="text-[11px] text-slate-400 block mt-1">Try typing simpler terms like 'refund' or 'days'.</p>
            </div>
          ) : (
            <div className="space-y-3">
              {filteredFaqs.map((faq, idx) => {
                const isExp = expandedFaqIdx === idx;
                return (
                  <div
                    key={idx}
                    className="bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-805 rounded-2xl overflow-hidden transition-all text-left"
                  >
                    <button
                      onClick={() => setExpandedFaqIdx(isExp ? null : idx)}
                      className="w-full p-4 flex justify-between items-center bg-white dark:bg-zinc-900 text-left font-black text-xs text-slate-800 dark:text-zinc-150 transition-colors hover:text-indigo-650 cursor-pointer"
                    >
                      <span>{faq.question}</span>
                      <ChevronDown className={`w-4.5 h-4.5 text-slate-400 transition-transform ${isExp ? "rotate-180" : ""}`} />
                    </button>
                    {isExp && (
                      <div className="p-4 pt-1 border-t border-slate-100 bg-slate-50/50 leading-relaxed text-[11px] text-slate-550 dark:text-zinc-400">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Right ticket form */}
        <div className="space-y-6">
          {/* Active Ticket feedback card */}
          {activeTicket && (
            <div className="bg-emerald-500/10 border border-emerald-500/20 p-4.5 rounded-3xl text-left space-y-3">
              <div className="flex justify-between items-start">
                <div>
                  <span className="text-[10px] uppercase font-black text-emerald-600 tracking-wider">TICKET REGISTERED ✓</span>
                  <h4 className="font-black text-slate-900 block text-xs mt-1">ID: {activeTicket.id}</h4>
                </div>
                <button
                  onClick={() => setActiveTicket(null)}
                  className="p-1 hover:bg-white rounded-full"
                >
                  <X className="w-4 h-4 text-emerald-600" />
                </button>
              </div>
              <p className="text-[11px] text-slate-650 leading-snug">
                Topic: <b>{activeTicket.topic}</b>. Our customer response SLA guarantees direct phone callbacks in <b>under 45 minutes</b>!
              </p>
              <div className="flex items-center gap-1.5 text-[10px] text-emerald-600 font-bold">
                <Activity className="w-4 h-4 animate-pulse" />
                <span>Audio representative online</span>
              </div>
            </div>
          )}

          {/* Form write ticket */}
          <div className="bg-white dark:bg-zinc-909 border border-slate-220 dark:border-zinc-805 rounded-3xl p-5 shadow-xs space-y-4">
            <div>
              <h3 className="font-extrabold text-sm text-slate-909 dark:text-zinc-100">Raise Call Ticket</h3>
              <span className="text-[10px] text-slate-400 block">Can't locate a solutions FAQ? Raise a direct call ticket.</span>
            </div>

            <form onSubmit={handleCreateTicketSubmit} className="space-y-3 text-left">
              <div>
                <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Your Name</label>
                <input
                  type="text"
                  required
                  value={contactName}
                  onChange={(e) => setContactName(e.target.value)}
                  placeholder="e.g. Suvesh Kumar"
                  className="w-full h-10 px-3 border border-slate-205 rounded-xl bg-slate-50 text-slate-800"
                />
              </div>

              <div>
                <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Contact Email</label>
                <input
                  type="email"
                  required
                  value={contactEmail}
                  onChange={(e) => setContactEmail(e.target.value)}
                  placeholder="e.g. suvesh.kumar@gmail.com"
                  className="w-full h-10 px-3 border border-slate-205 rounded-xl bg-slate-50 text-slate-800"
                />
              </div>

              <div>
                <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Topic problem category</label>
                <select
                  value={contactTopic}
                  onChange={(e) => setContactTopic(e.target.value)}
                  className="w-full h-10 px-3 border border-slate-205 rounded-xl bg-slate-50 text-slate-800 focus:outline-none"
                >
                  <option value="acoustic-setup">Headphone bluetooth coupling help</option>
                  <option value="delivery-delay">Courier dispatch stuck or delayed</option>
                  <option value="payment-stuck">Credit card payment failure codes</option>
                  <option value="bulk-pricing">Enterprise bulk order queries</option>
                </select>
              </div>

              <div>
                <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Elaborate your request</label>
                <textarea
                  required
                  rows={4}
                  value={contactMessage}
                  onChange={(e) => setContactMessage(e.target.value)}
                  placeholder="Describe your active order codes, product noise defects..."
                  className="w-full p-3 border border-slate-205 rounded-xl bg-slate-50 text-xs text-slate-800"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-indigo-600 hover:bg-slate-800 text-white font-extrabold h-11 rounded-1.5xl transition-all shadow-md flex items-center justify-center gap-1.5 cursor-pointer mt-4"
              >
                <PhoneCall className="w-4 h-4" />
                Assemble Priority callback ticket
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};
