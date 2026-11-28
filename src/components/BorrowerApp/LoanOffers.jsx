import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { CheckCircle2, ArrowRight, ShieldCheck, FileText, Download, X, AlertCircle, Percent, Clock, Landmark } from 'lucide-react';
import { TRANSLATIONS } from '../../data/translations';

export default function LoanOffers({ persona, language }) {
  const t = TRANSLATIONS[language];
  const offers = persona.loanOffers || [];
  const isAnomaly = persona.anomalyStatus === 'FLAGGED_ANOMALY';

  // Selected offer for KFS & Disbursal
  const [selectedOffer, setSelectedOffer] = useState(offers[0] || null);
  const [loanAmount, setLoanAmount] = useState(offers[0]?.amount || 25000);
  const [loanTenure, setLoanTenure] = useState(offers[0]?.tenureMonths || 6);

  // Modals
  const [showKfsModal, setShowKfsModal] = useState(false);
  const [sanctionSuccess, setSanctionSuccess] = useState(false);
  const [sanctionDetails, setSanctionDetails] = useState(null);

  if (isAnomaly || offers.length === 0) {
    return (
      <div className="bg-white rounded-2xl border border-slate-200 p-6 text-center text-slate-600">
        <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center mx-auto mb-3 text-slate-400">
          <AlertCircle className="w-6 h-6" />
        </div>
        <h3 className="font-bold text-slate-900 text-sm">No Pre-Approved Loan Offers Available</h3>
        <p className="text-xs text-slate-500 max-w-md mx-auto mt-1">
          {isAnomaly 
            ? 'Account flagged for circular transfer heuristics. Rectify data consistency and clear review to unlock partner NBFC offers.'
            : 'Build up 30 more days of digital UPI and utility payment records to unlock instant micro-credit lines.'}
        </p>
      </div>
    );
  }

  // EMI calculation helper
  const calculateEmi = (p, annualRate, months) => {
    const monthlyRate = annualRate / 12 / 100;
    const emi = (p * monthlyRate * Math.pow(1 + monthlyRate, months)) / (Math.pow(1 + monthlyRate, months) - 1);
    return Math.round(emi);
  };

  const currentEmi = selectedOffer ? calculateEmi(loanAmount, selectedOffer.interestRate, loanTenure) : 0;
  const totalRepayment = currentEmi * loanTenure;
  const totalInterest = Math.max(0, totalRepayment - loanAmount);
  const processingFee = selectedOffer ? Math.round(loanAmount * 0.015) : 350;
  const netDisbursal = loanAmount - processingFee;

  const handleApplyNow = (offer) => {
    setSelectedOffer(offer);
    const emiVal = calculateEmi(loanAmount, offer.interestRate, loanTenure);
    
    // Trigger confetti
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 }
      });
    } catch (e) {
      console.log('Confetti triggered');
    }

    setSanctionDetails({
      refId: `SANCTION-${Math.floor(100000 + Math.random() * 900000)}`,
      lender: offer.lender,
      amount: loanAmount,
      tenure: loanTenure,
      emi: emiVal,
      apr: offer.apr,
      date: new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
    });
    setSanctionSuccess(true);
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-5 sm:p-6 mb-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4 pb-3 border-b border-slate-100">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="font-bold text-base text-slate-900 tracking-tight">
              {t.offersTitle}
            </h3>
            <span className="bg-emerald-100 text-emerald-800 font-bold text-[10px] px-2 py-0.5 rounded-full border border-emerald-300">
              {offers.length} Offers Available
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-0.5">
            {t.offersSubtitle}
          </p>
        </div>

        <div className="flex items-center gap-1.5 text-[11px] text-emerald-700 font-semibold bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-200 self-start sm:self-auto">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>RBI Digital Lending Guidelines Compliant</span>
        </div>
      </div>

      {/* Offers Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        {offers.map((offer) => {
          const isCurrent = selectedOffer?.id === offer.id;
          return (
            <div
              key={offer.id}
              onClick={() => {
                setSelectedOffer(offer);
                if (loanAmount > offer.maxAmount) setLoanAmount(offer.amount);
              }}
              className={`rounded-2xl border p-4 cursor-pointer transition-all flex flex-col justify-between ${
                isCurrent
                  ? 'border-emerald-600 bg-emerald-50/20 ring-2 ring-emerald-500/20 shadow-md'
                  : 'border-slate-200 hover:border-slate-300 bg-white shadow-xs'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <div className="flex items-center gap-2">
                    <span className="text-xl">{offer.logo}</span>
                    <div>
                      <h4 className="font-bold text-xs text-slate-900">{offer.lender}</h4>
                      <span className="text-[10px] text-slate-500">{offer.type}</span>
                    </div>
                  </div>
                  <span className="text-xs font-black text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded border border-emerald-300">
                    {offer.interestRate}% p.a.
                  </span>
                </div>

                <div className="my-3 py-2 border-y border-slate-100">
                  <div className="flex justify-between items-baseline mb-1">
                    <span className="text-[11px] text-slate-500">Max Sanction Limit:</span>
                    <span className="text-sm font-extrabold text-slate-900">₹{offer.maxAmount.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between items-baseline">
                    <span className="text-[11px] text-slate-500">Indicative EMI:</span>
                    <span className="text-xs font-bold text-emerald-700">₹{offer.emi.toLocaleString('en-IN')}/mo</span>
                  </div>
                </div>

                <ul className="space-y-1 mb-4 text-[11px] text-slate-600">
                  {offer.features.map((feat, idx) => (
                    <li key={idx} className="flex items-center gap-1.5">
                      <CheckCircle2 className="w-3 h-3 text-emerald-600 shrink-0" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-2 pt-2 border-t border-slate-100">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleApplyNow(offer);
                  }}
                  className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-2 rounded-xl text-xs transition shadow-sm flex items-center justify-center gap-1.5"
                >
                  <span>{t.applyNow}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedOffer(offer);
                    setShowKfsModal(true);
                  }}
                  className="w-full text-slate-500 hover:text-slate-800 text-[11px] py-1 text-center font-medium transition"
                >
                  {t.viewKfs}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Dynamic Loan Customizer & Key Fact Statement (KFS) Preview */}
      {selectedOffer && (
        <div className="bg-slate-50 rounded-2xl border border-slate-200 p-4 sm:p-5">
          <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider mb-3 flex items-center gap-2">
            <Landmark className="w-4 h-4 text-emerald-600" />
            <span>Customize Loan for {selectedOffer.lender}</span>
          </h4>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-4">
            {/* Amount Slider */}
            <div>
              <div className="flex justify-between items-center text-xs font-semibold text-slate-700 mb-1.5">
                <span>Required Amount</span>
                <span className="text-sm font-black text-emerald-700">₹{loanAmount.toLocaleString('en-IN')}</span>
              </div>
              <input
                type="range"
                min="5000"
                max={selectedOffer.maxAmount}
                step="1000"
                value={loanAmount}
                onChange={(e) => setLoanAmount(Number(e.target.value))}
                className="w-full accent-emerald-600 cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-400 mt-1">
                <span>₹5,000</span>
                <span>₹{selectedOffer.maxAmount.toLocaleString('en-IN')}</span>
              </div>
            </div>

            {/* Tenure Picker */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Repayment Tenure
              </label>
              <div className="grid grid-cols-4 gap-2">
                {[3, 6, 9, 12].map((m) => (
                  <button
                    key={m}
                    onClick={() => setLoanTenure(m)}
                    className={`py-2 rounded-xl text-xs font-bold transition border ${
                      loanTenure === m
                        ? 'bg-emerald-600 border-emerald-600 text-white shadow-sm'
                        : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    {m} Months
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Quick KFS Summary Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-white p-3.5 rounded-xl border border-slate-200/90 text-xs">
            <div>
              <span className="text-[10px] text-slate-400 uppercase font-semibold block">Monthly EMI</span>
              <span className="text-sm font-black text-slate-900">₹{currentEmi.toLocaleString('en-IN')}</span>
            </div>
            <div>
              <span className="text-[10px] text-slate-400 uppercase font-semibold block">Annual APR</span>
              <span className="text-sm font-bold text-emerald-700">{selectedOffer.apr}%</span>
            </div>
            <div>
              <span className="text-[10px] text-slate-400 uppercase font-semibold block">Total Interest</span>
              <span className="text-sm font-bold text-slate-800">₹{totalInterest.toLocaleString('en-IN')}</span>
            </div>
            <div>
              <span className="text-[10px] text-slate-400 uppercase font-semibold block">Net Disbursal</span>
              <span className="text-sm font-bold text-slate-900">₹{netDisbursal.toLocaleString('en-IN')}</span>
            </div>
          </div>
        </div>
      )}

      {/* KFS Modal */}
      {showKfsModal && selectedOffer && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 text-slate-800">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200 mb-4">
              <div>
                <h3 className="font-bold text-base text-slate-900">Key Fact Statement (KFS)</h3>
                <span className="text-xs text-slate-500">RBI Regulated Disclosure • {selectedOffer.lender}</span>
              </div>
              <button
                onClick={() => setShowKfsModal(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs mb-6">
              <div className="flex justify-between py-1.5 border-b border-slate-100">
                <span className="text-slate-600">Borrower Name</span>
                <span className="font-bold text-slate-900">{persona.name} ({persona.phone})</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-slate-100">
                <span className="text-slate-600">Sanctioned Principal</span>
                <span className="font-bold text-slate-900">₹{loanAmount.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-slate-100">
                <span className="text-slate-600">Interest Rate (Reducing Balance)</span>
                <span className="font-bold text-emerald-700">{selectedOffer.interestRate}% p.a.</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-slate-100">
                <span className="text-slate-600">Annual Percentage Rate (APR)</span>
                <span className="font-bold text-emerald-700">{selectedOffer.apr}%</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-slate-100">
                <span className="text-slate-600">Tenure</span>
                <span className="font-bold text-slate-900">{loanTenure} Months ({currentEmi}/month)</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-slate-100">
                <span className="text-slate-600">Upfront Processing Fee</span>
                <span className="font-bold text-slate-900">₹{processingFee}</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-slate-100">
                <span className="text-slate-600">Net Disbursed to Bank</span>
                <span className="font-bold text-slate-900">₹{netDisbursal.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-slate-100">
                <span className="text-slate-600">Prepayment / Foreclosure Charges</span>
                <span className="font-bold text-emerald-700">NIL (Zero Penalty)</span>
              </div>
              <div className="flex justify-between py-1.5">
                <span className="text-slate-600">Cooling-off / Look-up Period</span>
                <span className="font-bold text-slate-900">3 Days (Full Refund)</span>
              </div>
            </div>

            <button
              onClick={() => {
                setShowKfsModal(false);
                handleApplyNow(selectedOffer);
              }}
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 rounded-xl text-xs transition shadow-md"
            >
              Accept Terms & Claim Disbursal
            </button>
          </div>
        </div>
      )}

      {/* Disbursal Success Modal */}
      {sanctionSuccess && sanctionDetails && (
        <div className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-7 shadow-2xl border border-emerald-300 text-center animate-in fade-in zoom-in-95 duration-200">
            <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4 ring-8 ring-emerald-50">
              <CheckCircle2 className="w-9 h-9" />
            </div>

            <h3 className="text-lg font-black text-slate-900 tracking-tight">
              {t.loanSuccessTitle}
            </h3>
            <p className="text-xs text-slate-600 mt-1 mb-5">
              {t.loanSuccessSub}
            </p>

            {/* Official Sanction Voucher */}
            <div className="bg-emerald-50/50 border border-emerald-200 rounded-2xl p-4 text-left text-xs space-y-2 mb-6">
              <div className="flex justify-between pb-2 border-b border-emerald-200/60 font-mono text-[11px] text-emerald-900">
                <span>Sanction Token:</span>
                <span className="font-bold">{sanctionDetails.refId}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Partner Lender:</span>
                <span className="font-bold text-slate-900">{sanctionDetails.lender}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Sanctioned Amount:</span>
                <span className="font-extrabold text-emerald-700 text-sm">₹{sanctionDetails.amount.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Monthly EMI:</span>
                <span className="font-bold text-slate-900">₹{sanctionDetails.emi.toLocaleString('en-IN')} ({sanctionDetails.tenure} mos)</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Disbursal Destination:</span>
                <span className="font-bold text-slate-900">Primary Bank (Linked via UPI)</span>
              </div>
            </div>

            <button
              onClick={() => setSanctionSuccess(false)}
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 rounded-xl text-xs transition shadow-md shadow-emerald-600/20"
            >
              Done & Return to Dashboard
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
