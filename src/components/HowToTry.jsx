import React from 'react';
import { X, CheckCircle2, Smartphone, Cpu, ShieldAlert, Sparkles, Sliders, Globe } from 'lucide-react';

export default function HowToTry({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-7 shadow-2xl border border-slate-200 text-slate-800 animate-in fade-in zoom-in-95 duration-150">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-4">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold">
              💡
            </div>
            <div>
              <h3 className="font-bold text-base text-slate-900">How to Test the AltScore Prototype</h3>
              <p className="text-[11px] text-slate-500">Quick Guide to Main Features & Test Journeys</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-4 text-xs mb-6 max-h-[70vh] overflow-y-auto pr-1">
          {/* Journey 1 */}
          <div className="bg-emerald-50/60 border border-emerald-200 rounded-xl p-3.5 space-y-1.5">
            <h4 className="font-bold text-slate-900 flex items-center gap-2 text-xs">
              <span className="w-5 h-5 rounded-full bg-emerald-600 text-white flex items-center justify-center text-[10px]">1</span>
              <span>Test Borrower Journey (Ravi / Sunita)</span>
            </h4>
            <p className="text-slate-600 leading-relaxed pl-7">
              Select <strong>Ravi Kumar</strong> (Gig Worker) or <strong>Sunita Devi</strong> (Street Vendor) in the top dropdown. Walk through the <strong>e-KYC and Account Aggregator (AA) consent</strong> screen. Watch the live AI telemetry extract UPI and utility features, then reveal their <strong>AltScore (300-900)</strong>.
            </p>
          </div>

          {/* Journey 2 */}
          <div className="bg-amber-50/60 border border-amber-200 rounded-xl p-3.5 space-y-1.5">
            <h4 className="font-bold text-slate-900 flex items-center gap-2 text-xs">
              <span className="w-5 h-5 rounded-full bg-amber-500 text-white flex items-center justify-center text-[10px]">2</span>
              <span>Explore Standout Feature: TrustMatrix™ & Simulator</span>
            </h4>
            <p className="text-slate-600 leading-relaxed pl-7">
              Scroll down to the <strong>TrustMatrix™ Factor DNA</strong>. Notice the plain-language positive and negative SHAP points. Toggle habits in the <strong>Score Growth Simulator</strong> (e.g. <em>"Pay electricity on time for 3 months"</em>) to see the score rise in real time (+25 to +97 pts) and unlock cheaper loan rates!
            </p>
          </div>

          {/* Journey 3 */}
          <div className="bg-indigo-50/60 border border-indigo-200 rounded-xl p-3.5 space-y-1.5">
            <h4 className="font-bold text-slate-900 flex items-center gap-2 text-xs">
              <span className="w-5 h-5 rounded-full bg-indigo-600 text-white flex items-center justify-center text-[10px]">3</span>
              <span>Claim a Pre-Approved Micro-Loan</span>
            </h4>
            <p className="text-slate-600 leading-relaxed pl-7">
              Under <strong>Pre-Approved Micro-Loans</strong>, slide the amount and choose tenure (3 to 12 mos). Inspect the official <strong>RBI Key Fact Statement (KFS)</strong>. Click <strong>Instant Claim Offer</strong> to see instant sanction confirmation with confetti!
            </p>
          </div>

          {/* Journey 4 */}
          <div className="bg-rose-50/60 border border-rose-200 rounded-xl p-3.5 space-y-1.5">
            <h4 className="font-bold text-slate-900 flex items-center gap-2 text-xs">
              <span className="w-5 h-5 rounded-full bg-rose-600 text-white flex items-center justify-center text-[10px]">4</span>
              <span>Test Fraud Anomaly Shield (Vikram Singh)</span>
            </h4>
            <p className="text-slate-600 leading-relaxed pl-7">
              Switch to <strong>Vikram Singh</strong> in the persona dropdown or switch to the <strong>Fraud Shield</strong> tab. Watch the Graph Neural Network catch <strong>circular self-transfers</strong> and 15x velocity spikes, blocking predatory or synthetic loan applicants.
            </p>
          </div>

          {/* Journey 5 */}
          <div className="bg-slate-100 border border-slate-300 rounded-xl p-3.5 space-y-1.5">
            <h4 className="font-bold text-slate-900 flex items-center gap-2 text-xs">
              <span className="w-5 h-5 rounded-full bg-slate-800 text-white flex items-center justify-center text-[10px]">5</span>
              <span>Lender Underwriter API & Bilingual Switch</span>
            </h4>
            <p className="text-slate-600 leading-relaxed pl-7">
              Switch to the <strong>Lender API & Console</strong> tab to test live REST API payloads with ₹1.50 micro-fee metering. Click the <strong>English / हिंदी</strong> button in the top right to verify bilingual inclusivity for Bharat users!
            </p>
          </div>
        </div>

        <button
          onClick={onClose}
          className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 rounded-xl text-xs transition shadow-md"
        >
          Got it! Start Exploring
        </button>
      </div>
    </div>
  );
}
