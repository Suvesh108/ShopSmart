import React, { useState, useMemo } from "react";
import {
  Package,
  Calendar,
  CheckCircle,
  Truck,
  Download,
  MapPin,
  Clock,
  ChevronRight,
  ShieldCheck,
  Star,
  RefreshCcw,
  ArrowRight,
  Check,
  Printer,
  X,
  FileText
} from "lucide-react";
import { Order, Product } from "../types";

interface OrderTrackerProps {
  orders: Order[];
  onNavigate: (route: string) => void;
  displayPrice: (val: number) => string;
  onUpdateOrder: (orderId: string, updatedOrder: Order) => void;
  showToast: (msg: string, type?: "success" | "info" | "warning" | "error") => void;
}

export const OrderTracker: React.FC<OrderTrackerProps> = ({
  orders,
  onNavigate,
  displayPrice,
  onUpdateOrder,
  showToast,
}) => {
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(
    orders.length > 0 ? orders[orders.length - 1].id : null
  );

  // Invoice visual receipt print modal
  const [showInvoiceId, setShowInvoiceId] = useState<string | null>(null);

  // Return wizard states
  const [showReturnWizard, setShowReturnWizard] = useState<boolean>(false);
  const [returnItemCheck, setReturnItemCheck] = useState<Record<string, boolean>>({});
  const [returnReason, setReturnReason] = useState<string>("");
  const [refundMethod, setRefundMethod] = useState<"wallet" | "original">("wallet");

  // Selection order
  const activeOrder = useMemo(() => {
    return orders.find((o) => o.id === selectedOrderId) || orders[0] || null;
  }, [orders, selectedOrderId]);

  // Invoice data compiled
  const invoiceOrder = useMemo(() => {
    return orders.find((o) => o.id === showInvoiceId) || null;
  }, [orders, showInvoiceId]);

  const handleTriggerReturnSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeOrder) return;

    const checkedCount = Object.values(returnItemCheck).filter(Boolean).length;
    if (checkedCount === 0) {
      showToast("Please check at least one purchased item to return.", "warning");
      return;
    }

    const updated: Order = {
      ...activeOrder,
      returnStatus: "Requested",
      refundAmount: activeOrder.totalSummary.grandTotal * (checkedCount / activeOrder.items.length),
    };

    onUpdateOrder(activeOrder.id, updated);
    setShowReturnWizard(false);
    showToast(`Return request registered! pickup courier scheduled for tomorrow ${activeOrder.shippingAddress.city}.`, "success");
  };

  const executeSimulatePrint = () => {
    showToast("Invoice processed successfully! Compilation print spool sent to local queue.", "success");
    setShowInvoiceId(null);
  };

  return (
    <div className="font-sans min-h-screen bg-slate-50 dark:bg-zinc-950 pb-24 text-xs select-none p-4 sm:p-6 text-left">
      <section className="max-w-7xl mx-auto py-4">
        <h1 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-zinc-105 mb-2">Order History & Shipment Tracking</h1>
        <p className="text-slate-400 text-xs mt-1 leading-snug">Track shipment logistic milestones, print invoice receipts, and schedule home returns.</p>
      </section>

      {orders.length === 0 ? (
        <div className="max-w-md mx-auto bg-white dark:bg-zinc-900 border rounded-2xl p-8 py-16 text-center shadow-xs">
          <Package className="w-16 h-16 text-slate-300 mx-auto mb-4" />
          <h3 className="font-bold text-slate-700 dark:text-zinc-200 mb-1">No orders located yet</h3>
          <p className="text-xs text-slate-400 leading-snug mb-6">Once you secure items in cart checkout, tracking records coordinates will be live-streamed here.</p>
          <button
            onClick={() => onNavigate("home")}
            className="bg-primary text-white font-extrabold h-11 px-6 rounded-xl text-xs flex items-center justify-center gap-1.5 mx-auto cursor-pointer"
          >
            Start shopping
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      ) : (
        <section className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Left Orders archive column */}
          <div className="space-y-4">
            <span className="text-[10px] text-slate-400 font-extrabold tracking-wider uppercase block">Order History Archive ({orders.length})</span>
            <div className="space-y-3 max-h-[70vh] overflow-auto custom-scrollbar pr-1">
              {orders.map((o) => {
                const isActive = o.id === selectedOrderId;
                return (
                  <div
                    key={o.id}
                    onClick={() => {
                      setSelectedOrderId(o.id);
                      setShowReturnWizard(false);
                    }}
                    className={`p-4 rounded-2xl border text-left cursor-pointer transition-all ${
                      isActive
                        ? "border-indigo-650 bg-white shadow-md dark:bg-zinc-900"
                        : "border-slate-200/60 hover:bg-white bg-slate-50 dark:bg-zinc-909"
                    }`}
                  >
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-mono font-bold text-[11px] text-indigo-600">#{o.id}</span>
                      <span className={`text-[9px] font-black uppercase tracking-wide px-2 py-0.5 rounded ${
                        o.status === "Delivered" ? "bg-emerald-50 text-emerald-600" : "bg-amber-50 text-amber-500 animate-pulse"
                      }`}>
                        {o.returnStatus ? `${o.returnStatus} Return` : o.status}
                      </span>
                    </div>
                    <div className="flex justify-between items-end text-[10px] text-slate-500 font-bold">
                      <span>{o.date}</span>
                      <span className="text-slate-800 dark:text-zinc-100 font-extrabold text-xs">{displayPrice(o.totalSummary.grandTotal)}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Active tracker details panel */}
          {activeOrder && (
            <div className="md:col-span-2 space-y-6">
              <div className="bg-white dark:bg-zinc-900 border border-slate-220 dark:border-zinc-800 rounded-3xl p-5 md:p-6 shadow-xs space-y-6">
                {/* Header details */}
                <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 pb-4 border-b">
                  <div>
                    <span className="text-[10px] text-slate-400 uppercase font-black tracking-wider block">ACTIVE DISPATCH CODE</span>
                    <h3 className="font-black text-slate-900 dark:text-zinc-100 text-sm mt-0.5 flex items-center gap-1.5 leading-none">
                      Order ID #{activeOrder.id}
                      <span className="text-slate-350">•</span>
                      <span className="text-xs text-slate-400">{activeOrder.date}</span>
                    </h3>
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={() => setShowInvoiceId(activeOrder.id)}
                      className="h-9 px-3.5 border border-slate-200 hover:bg-slate-50 text-slate-600 font-bold rounded-lg flex items-center gap-1 cursor-pointer text-[10px]"
                    >
                      <Download className="w-3.5 h-3.5" />
                      Invoice Receipt
                    </button>
                    {activeOrder.status === "Delivered" && !activeOrder.returnStatus && (
                      <button
                        onClick={() => setShowReturnWizard(true)}
                        className="h-9 px-3.5 bg-rose-50 text-rose-600 border border-rose-100 hover:bg-rose-100 font-bold rounded-lg flex items-center gap-1 cursor-pointer text-[10px]"
                      >
                        <RefreshCcw className="w-3.5 h-3.5" />
                        Initiate Return
                      </button>
                    )}
                  </div>
                </div>

                {/* Return request status drawer summary */}
                {activeOrder.returnStatus && (
                  <div className="p-4 bg-rose-500/10 border border-rose-500/20 text-rose-600 rounded-2xl">
                    <span className="font-black block text-xs uppercase tracking-wide">📦 Home Pickup Return Scheduled</span>
                    <p className="text-[11px] text-rose-500/90 leading-tight mt-1">
                      Our HSR logistics master scheduled a home returns pickup from your address tomorrow. Estimated Refund: <b>{displayPrice(activeOrder.refundAmount || 0)}</b>.
                    </p>
                  </div>
                )}

                {/* Tracking Progress milestone list */}
                <div className="space-y-4">
                  <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider block">Logistic Tracker Milestones</span>
                  
                  <div className="relative pl-6 space-y-6 before:absolute before:left-2 before:top-1.5 before:bottom-1.5 before:w-0.5 before:bg-slate-100 dark:before:bg-zinc-800">
                    {activeOrder.trackingSteps.map((step, idx) => (
                      <div key={idx} className="relative text-left leading-tight">
                        <div className={`absolute -left-[22px] w-4 h-4 rounded-full border-2 border-white dark:border-zinc-900 z-10 flex items-center justify-center ${
                          step.completed ? "bg-indigo-650" : "bg-slate-200"
                        }`}>
                          {step.completed && <Check className="w-2.5 h-2.5 text-white" />}
                        </div>
                        <div className="pl-2">
                          <div className="flex justify-between items-center">
                            <span className={`font-bold text-xs ${step.completed ? "text-slate-900 dark:text-zinc-100" : "text-slate-400"}`}>
                              {step.status}
                            </span>
                            <span className="text-[9px] text-slate-400 font-mono tracking-tight">{step.date}</span>
                          </div>
                          <p className="text-slate-400 text-[10px] mt-1 leading-snug">{step.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Live simulated animated tracking map canvas vector */}
                <div className="bg-slate-50 dark:bg-zinc-950 rounded-2xl p-4 border relative overflow-hidden h-44 flex flex-col justify-between select-none">
                  <div className="absolute top-3 left-3 z-10 bg-slate-900 text-white font-mono text-[9px] p-1 px-2 rounded-md font-bold uppercase flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-teal-400 animate-spin" />
                    Live carrier position coordinates
                  </div>

                  {/* Dummy vector layout of city map */}
                  <svg className="absolute inset-0 w-full h-full opacity-10" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M10,40 L190,40 M190,40 L190,200 M10,90 L240,90 M80,20 L80,180" />
                    <circle cx="80" cy="90" r="10" className="stroke-indigo-600" />
                  </svg>

                  {/* Vector animated dispatch map coordinates */}
                  <div className="relative flex-grow flex items-center justify-center">
                    <div className="flex items-center gap-3 bg-white border dark:bg-zinc-900 p-2.5 px-4 rounded-full shadow-lg relative max-w-xs justify-start leading-none group hover:scale-[1.03] transition-all">
                      <Truck className="w-5 h-5 text-indigo-600 animate-bounce" />
                      <div className="text-left">
                        <span className="font-bold text-[10px] block text-slate-800 dark:text-zinc-200">Carrier dispatch truck #340</span>
                        <span className="text-[8px] text-emerald-600 block mt-0.5">En route to PIN {activeOrder.shippingAddress.pinCode}</span>
                      </div>
                    </div>
                  </div>

                  {/* Address coordinates */}
                  <div className="relative flex justify-between items-center text-[10px] text-slate-450 z-10">
                    <div className="flex items-center gap-1">
                      <MapPin className="w-4 h-4 text-rose-505" />
                      <span>Delivery destination point: {activeOrder.shippingAddress.city}</span>
                    </div>
                  </div>
                </div>

                {/* Form Wizard returns authorization */}
                {showReturnWizard && (
                  <form onSubmit={handleTriggerReturnSubmit} className="bg-rose-500/5 p-5 border border-rose-200/55 rounded-2xl text-left space-y-4">
                    <div>
                      <span className="text-[10px] text-rose-600 font-extrabold uppercase block mb-1">Return & Refund Checklist</span>
                      <h4 className="font-black text-slate-800 dark:text-zinc-200 text-xs mt-0.5">Custom return checklist schedules</h4>
                    </div>

                    {/* item checklists selectors */}
                    <div className="space-y-2 pt-1 border-t">
                      {activeOrder.items.map((it) => (
                        <label key={it.product.id} className="flex items-center gap-2.5 text-xs text-slate-700 dark:text-zinc-300 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={!!returnItemCheck[it.product.id]}
                            onChange={(e) => setReturnItemCheck({ ...returnItemCheck, [it.product.id]: e.target.checked })}
                            className="w-4 h-4 rounded text-rose-650 border-slate-205 cursor-pointer"
                          />
                          <span className="font-semibold">{it.product.name} ({it.quantity} units)</span>
                        </label>
                      ))}
                    </div>

                    {/* Reason input */}
                    <div className="grid grid-cols-1 gap-2 pt-2">
                      <label className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Return reason description</label>
                      <select
                        required
                        value={returnReason}
                        onChange={(e) => setReturnReason(e.target.value)}
                        className="w-full h-10 px-3 border border-slate-200 rounded-xl bg-white text-xs text-slate-800 focus:outline-none"
                      >
                        <option value="">-- Choose reason --</option>
                        <option value="acoustic-defect">Audio crackling or frequency response mismatch</option>
                        <option value="packing-damage">Cargo casing packaging severely crushed</option>
                        <option value="uncomfortable">Head clamping force causes ear fatigue</option>
                        <option value="wrong-item">Shipped wrong variant or color</option>
                      </select>
                    </div>

                    {/* Refund methods */}
                    <div className="space-y-2 pt-2">
                      <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Choose Refund destination</span>
                      <div className="grid grid-cols-2 gap-3">
                        <label className="p-3 border rounded-xl flex items-center gap-2 cursor-pointer bg-white">
                          <input
                            type="radio"
                            name="refund"
                            checked={refundMethod === "wallet"}
                            onChange={() => setRefundMethod("wallet")}
                            className="w-4 h-4 text-rose-600"
                          />
                          <div className="text-left">
                            <span className="font-bold text-xs block text-slate-800">Instant Wallet (Fast)</span>
                            <span className="text-[9px] text-slate-400 block mt-0.5">Credited in 5 mins</span>
                          </div>
                        </label>
                        <label className="p-3 border rounded-xl flex items-center gap-2 cursor-pointer bg-white">
                          <input
                            type="radio"
                            name="refund"
                            checked={refundMethod === "original"}
                            onChange={() => setRefundMethod("original")}
                            className="w-4 h-4 text-rose-600"
                          />
                          <div className="text-left">
                            <span className="font-bold text-xs block text-slate-800">Original instruments</span>
                            <span className="text-[9px] text-slate-400 block mt-0.5">Takes 2-3 bank days</span>
                          </div>
                        </label>
                      </div>
                    </div>

                    <div className="pt-4 border-t flex justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => setShowReturnWizard(false)}
                        className="border border-slate-200 h-10 px-4 rounded-xl font-bold cursor-pointer"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="bg-rose-600 hover:bg-rose-700 text-white font-extrabold h-10 px-5 rounded-xl cursor-pointer"
                      >
                        Schedule pickup courier
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          )}
        </section>
      )}

      {/* Invoice receipt print spool modal */}
      {showInvoiceId && invoiceOrder && (
        <div className="fixed inset-0 bg-primary/45 z-[160] flex items-center justify-center p-4">
          <div className="bg-white dark:bg-zinc-900 text-slate-805 rounded-2xl max-w-xl w-full max-h-[90vh] overflow-auto shadow-3xl p-6 relative flex flex-col text-left text-xs font-sans">
            <div className="flex justify-between items-start pb-4 border-b mb-4">
              <div className="flex items-center gap-2">
                <FileText className="w-5 h-5 text-indigo-600" />
                <span className="font-black text-slate-909 text-sm">Downloadable Invoice Receipt</span>
              </div>
              <button
                onClick={() => setShowInvoiceId(null)}
                className="p-1 hover:bg-slate-100 rounded-full"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Print Body mockup */}
            <div className="space-y-6 flex-grow pr-1 text-[11px] leading-relaxed">
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="font-extrabold text-slate-900 block text-xs">ShopSmart Private Ltd.</h4>
                  <span className="text-[10px] text-slate-450 block">Bellandur distribution center, HSR Layout</span>
                  <span className="text-[10px] text-slate-450 block">GSTIN: 29AABCS8891C1ZV</span>
                </div>
                <div className="text-right">
                  <span className="text-indigo-650 font-bold block">INVOICE #{invoiceOrder.id}</span>
                  <span className="text-[10px] text-slate-450 block">Date Issued: {invoiceOrder.date}</span>
                </div>
              </div>

              <div className="p-3 bg-slate-50 rounded-xl">
                <span className="font-bold text-slate-905 block uppercase text-[10px] mb-2">Shipped Delivery Target:</span>
                <span className="font-extrabold text-slate-800 block text-xs">{invoiceOrder.shippingAddress.firstName} {invoiceOrder.shippingAddress.lastName}</span>
                <span className="text-slate-500 block leading-snug">{invoiceOrder.shippingAddress.addressLine1}, {invoiceOrder.shippingAddress.city}, PIN {invoiceOrder.shippingAddress.pinCode}</span>
              </div>

              {/* item table list */}
              <table className="w-full text-slate-800 border-collapse">
                <thead>
                  <tr className="border-b text-slate-400 font-bold">
                    <th className="py-2 text-left">Purchased products description</th>
                    <th className="py-2 text-center">Quantities</th>
                    <th className="py-2 text-right">Totals</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {invoiceOrder.items.map((it, idx) => (
                    <tr key={idx}>
                      <td className="py-2.5 font-bold">{it.product.name}</td>
                      <td className="py-2.5 text-center font-mono font-bold">{it.quantity}</td>
                      <td className="py-2.5 text-right font-bold">{displayPrice(it.price * it.quantity)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {/* Totals bill summary */}
              <div className="border-t pt-4 space-y-1.5 max-w-xs ml-auto text-right font-semibold">
                <div className="flex justify-between">
                  <span className="text-slate-400">Cart Subtotal:</span>
                  <span>{displayPrice(invoiceOrder.totalSummary.subtotal)}</span>
                </div>
                {invoiceOrder.totalSummary.discount > 0 && (
                  <div className="flex justify-between text-emerald-600">
                    <span>Applied Discounts:</span>
                    <span>-{displayPrice(invoiceOrder.totalSummary.discount)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>CGST / SGST taxes (8%):</span>
                  <span>{displayPrice(invoiceOrder.totalSummary.taxes)}</span>
                </div>
                <div className="h-px bg-slate-205 my-1" />
                <div className="flex justify-between text-slate-950 font-extrabold text-xs">
                  <span>Grand Total Billings:</span>
                  <span className="text-sm text-indigo-650">{displayPrice(invoiceOrder.totalSummary.grandTotal)}</span>
                </div>
              </div>
            </div>

            {/* Actions list */}
            <div className="pt-6 border-t mt-4 flex justify-end gap-2 flex-shrink-0">
              <button
                onClick={() => setShowInvoiceId(null)}
                className="border border-slate-250 h-10 px-4 rounded-xl font-bold cursor-pointer"
              >
                Close Receipt
              </button>
              <button
                onClick={executeSimulatePrint}
                className="bg-indigo-600 hover:bg-slate-800 text-white font-extrabold h-10 px-5 rounded-xl cursor-pointer flex items-center gap-1"
              >
                <Printer className="w-4 h-4 text-white" />
                Print invoice
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
