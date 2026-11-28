import React, { useState, useEffect } from 'react';
import { ShieldCheck, CheckCircle2, ArrowRight, Smartphone, Zap, FileText, Check, AlertCircle, RefreshCw, Lock, Sparkles } from 'lucide-react';
import { TRANSLATIONS } from '../../data/translations';

export default function OnboardingFlow({ persona, language, onCompleteOnboarding }) {
  const t = TRANSLATIONS[language];
  const [step, setStep] = useState(1); // 1: eKYC/Phone, 2: Granular Consent, 3: Processing Pipeline
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState('7492');
  const [isVerifyingOtp, setIsVerifyingOtp] = useState(false);
  
  // Consent toggles
  const [consents, setConsents] = useState({
    upi: true,
    utility: true,
    telecom: true,
    gig: persona.id !== 'sunita' && persona.id !== 'vikram' ? true : false
  });

  // Pipeline telemetry state
  const [pipelineProgress, setPipelineProgress] = useState(0);
  const [pipelineStage, setPipelineStage] = useState(0);

  const stages = [
    { title: t.stepAA, icon: '🔗' },
    { title: t.stepFeatures, icon: '📊' },
    { title: t.stepFraud, icon: '🛡️' },
    { title: t.stepScore, icon: '✨' }
  ];

  const handleSendOtp = () => {
    setOtpSent(true);
  };

  const handleVerifyOtp = () => {
    setIsVerifyingOtp(true);
    setTimeout(() => {
      setIsVerifyingOtp(false);
      setStep(2); // Go to AA Consent
    }, 700);
  };

  const handleGrantConsent = () => {
    setStep(3); // Start pipeline
  };

  useEffect(() => {
    if (step === 3) {
      setPipelineProgress(10);
      setPipelineStage(0);

      const interval = setInterval(() => {
        setPipelineProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval);
            setTimeout(() => {
              onCompleteOnboarding();
            }, 600);
            return 100;
          }
          const next = prev + 15;
          if (next > 25 && next <= 50) setPipelineStage(1);
          else if (next > 50 && next <= 75) setPipelineStage(2);
          else if (next > 75) setPipelineStage(3);
          return next;
        });
      }, 400);

      return () => clearInterval(interval);
    }
  }, [step]);

  return (
    <div className="bg-slate-50 min-h-[640px] flex flex-col justify-between p-4 sm:p-6 text-slate-800">
      {/* Top Breadcrumb Steps */}
      <div className="mb-6">
        <div className="flex items-center justify-between text-xs font-semibold text-slate-500 mb-2">
          <span className={step >= 1 ? 'text-emerald-700 font-bold' : ''}>{t.step1}</span>
          <span>•</span>
          <span className={step >= 2 ? 'text-emerald-700 font-bold' : ''}>{t.step2}</span>
          <span>•</span>
          <span className={step >= 3 ? 'text-emerald-700 font-bold' : ''}>{t.step3}</span>
        </div>
        <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
          <div
            className="bg-emerald-600 h-full transition-all duration-300"
            style={{ width: `${(step / 3) * 100}%` }}
          />
        </div>
      </div>

      {/* STEP 1: e-KYC & Mobile verification */}
      {step === 1 && (
        <div className="flex-1 flex flex-col justify-center max-w-md mx-auto w-full">
          <div className="text-center mb-6">
            <div className="w-16 h-16 bg-emerald-100 text-emerald-700 rounded-2xl flex items-center justify-center mx-auto mb-3 shadow-inner">
              <Smartphone className="w-8 h-8" />
            </div>
            <h2 className="text-xl font-bold text-slate-900 tracking-tight">
              {t.welcomeHeader}
            </h2>
            <p className="text-xs text-slate-600 mt-1">
              {t.welcomeSub}
            </p>
          </div>

          <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200 space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                {t.enterPhone}
              </label>
              <div className="flex items-center gap-2 border border-slate-300 rounded-xl px-3 py-2.5 focus-within:ring-2 focus-within:ring-emerald-500 focus-within:border-emerald-500 bg-slate-50">
                <span className="text-sm font-semibold text-slate-600">🇮🇳 +91</span>
                <input
                  type="text"
                  readOnly
                  value={persona.phone.replace('+91 ', '')}
                  className="w-full bg-transparent text-sm font-medium text-slate-900 focus:outline-none"
                />
              </div>
            </div>

            <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-3 text-xs text-emerald-900 flex items-start gap-2.5">
              <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <span className="font-semibold">Simulated Profile: </span>
                {language === 'hi' ? persona.hindiName : persona.name} ({language === 'hi' ? persona.roleHindi : persona.role})
                <p className="text-[11px] text-emerald-700 mt-0.5">
                  Masked Aadhaar: {persona.aadhaarMasked} • PAN: {persona.panMasked}
                </p>
              </div>
            </div>

            {!otpSent ? (
              <button
                onClick={handleSendOtp}
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-3 rounded-xl text-sm transition shadow-md shadow-emerald-600/20 flex items-center justify-center gap-2"
              >
                <span>{t.getOtp}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <div className="space-y-3 pt-1">
                <div>
                  <div className="flex justify-between items-center text-xs mb-1">
                    <span className="font-semibold text-slate-700">Enter 4-digit OTP</span>
                    <span className="text-emerald-600 text-[11px]">Auto-filled: 7492</span>
                  </div>
                  <input
                    type="text"
                    value={otp}
                    onChange={(e) => setOtp(e.target.value)}
                    className="w-full text-center tracking-widest text-lg font-bold py-2 border border-emerald-400 bg-emerald-50/30 rounded-xl focus:outline-none text-emerald-900"
                    maxLength={4}
                  />
                </div>
                <button
                  onClick={handleVerifyOtp}
                  disabled={isVerifyingOtp}
                  className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-3 rounded-xl text-sm transition shadow-md shadow-emerald-600/20 flex items-center justify-center gap-2"
                >
                  {isVerifyingOtp ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin" />
                      <span>Verifying via UIDAI...</span>
                    </>
                  ) : (
                    <>
                      <span>{t.verifyOtp}</span>
                      <CheckCircle2 className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>
            )}
          </div>

          <p className="text-[11px] text-center text-slate-500 mt-4 flex items-center justify-center gap-1.5">
            <Lock className="w-3.5 h-3.5 text-slate-400" />
            256-bit Bank Grade Encrypted • RBI Certified Account Aggregator
          </p>
        </div>
      )}

      {/* STEP 2: Granular Account Aggregator (AA) Consent */}
      {step === 2 && (
        <div className="flex-1 flex flex-col justify-center max-w-lg mx-auto w-full">
          <div className="mb-4">
            <div className="flex items-center gap-2 text-emerald-700 font-bold text-xs uppercase tracking-wider mb-1">
              <ShieldCheck className="w-4 h-4" />
              <span>{language === 'hi' ? 'आरबीआई डिजिटल सहमति' : 'RBI AA Consent Flow'}</span>
            </div>
            <h2 className="text-lg font-bold text-slate-900">
              {t.consentTitle}
            </h2>
            <p className="text-xs text-slate-600 mt-0.5">
              {t.consentDesc}
            </p>
          </div>

          {/* Granular Source Checkboxes */}
          <div className="space-y-2.5 mb-4">
            {/* UPI Ingestion */}
            <div
              onClick={() => setConsents({ ...consents, upi: !consents.upi })}
              className={`p-3.5 rounded-xl border transition cursor-pointer flex items-center justify-between ${
                consents.upi
                  ? 'bg-white border-emerald-500 shadow-sm'
                  : 'bg-slate-100 border-slate-200 opacity-60'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-indigo-50 border border-indigo-200 text-indigo-600 flex items-center justify-center font-bold text-sm">
                  UPI
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-900">UPI Transaction Ledgers</h4>
                  <p className="text-[11px] text-slate-500">Inflow velocity, monthly earnings stability, merchant frequency</p>
                </div>
              </div>
              <div className={`w-5 h-5 rounded flex items-center justify-center border ${consents.upi ? 'bg-emerald-600 border-emerald-600 text-white' : 'border-slate-300'}`}>
                {consents.upi && <Check className="w-3.5 h-3.5" />}
              </div>
            </div>

            {/* Utility Ingestion */}
            <div
              onClick={() => setConsents({ ...consents, utility: !consents.utility })}
              className={`p-3.5 rounded-xl border transition cursor-pointer flex items-center justify-between ${
                consents.utility
                  ? 'bg-white border-emerald-500 shadow-sm'
                  : 'bg-slate-100 border-slate-200 opacity-60'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-amber-50 border border-amber-200 text-amber-600 flex items-center justify-center">
                  <Zap className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-900">Electricity & Utility Discom Bills</h4>
                  <p className="text-[11px] text-slate-500">12-month on-time payment track record, bill lapse history</p>
                </div>
              </div>
              <div className={`w-5 h-5 rounded flex items-center justify-center border ${consents.utility ? 'bg-emerald-600 border-emerald-600 text-white' : 'border-slate-300'}`}>
                {consents.utility && <Check className="w-3.5 h-3.5" />}
              </div>
            </div>

            {/* Telecom Recharge Ingestion */}
            <div
              onClick={() => setConsents({ ...consents, telecom: !consents.telecom })}
              className={`p-3.5 rounded-xl border transition cursor-pointer flex items-center justify-between ${
                consents.telecom
                  ? 'bg-white border-emerald-500 shadow-sm'
                  : 'bg-slate-100 border-slate-200 opacity-60'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center">
                  <Smartphone className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-900">Mobile Recharge Regularity</h4>
                  <p className="text-[11px] text-slate-500">Prepaid plan continuity, SIM retention, zero plan dormancy</p>
                </div>
              </div>
              <div className={`w-5 h-5 rounded flex items-center justify-center border ${consents.telecom ? 'bg-emerald-600 border-emerald-600 text-white' : 'border-slate-300'}`}>
                {consents.telecom && <Check className="w-3.5 h-3.5" />}
              </div>
            </div>

            {/* Gig / Platform Ratings */}
            <div
              onClick={() => setConsents({ ...consents, gig: !consents.gig })}
              className={`p-3.5 rounded-xl border transition cursor-pointer flex items-center justify-between ${
                consents.gig
                  ? 'bg-white border-emerald-500 shadow-sm'
                  : 'bg-slate-100 border-slate-200 opacity-60'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-orange-50 border border-orange-200 text-orange-600 flex items-center justify-center font-bold text-xs">
                  🛵
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-900">Gig Platform Ratings & Tenure</h4>
                  <p className="text-[11px] text-slate-500">Swiggy, Uber, Zomato customer rating & weekly payout consistency</p>
                </div>
              </div>
              <div className={`w-5 h-5 rounded flex items-center justify-center border ${consents.gig ? 'bg-emerald-600 border-emerald-600 text-white' : 'border-slate-300'}`}>
                {consents.gig && <Check className="w-3.5 h-3.5" />}
              </div>
            </div>
          </div>

          {/* Consent terms metadata */}
          <div className="bg-slate-100 border border-slate-200 rounded-xl p-3 text-[11px] text-slate-600 space-y-1 mb-4">
            <p className="font-semibold text-slate-800">{t.consentPurpose}</p>
            <p>{t.consentValidity}</p>
            <p className="text-emerald-700 font-medium">{t.revokeAnytime}</p>
          </div>

          <button
            onClick={handleGrantConsent}
            className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-3.5 rounded-xl text-sm transition shadow-md shadow-emerald-600/20 flex items-center justify-center gap-2"
          >
            <Sparkles className="w-4 h-4 text-amber-300" />
            <span>{t.analyzeDataBtn}</span>
          </button>
        </div>
      )}

      {/* STEP 3: Real-Time AI Pipeline Telemetry Animation */}
      {step === 3 && (
        <div className="flex-1 flex flex-col justify-center max-w-md mx-auto w-full text-center py-6">
          <div className="relative w-24 h-24 mx-auto mb-6">
            <div className="absolute inset-0 rounded-full border-4 border-emerald-100 animate-ping opacity-25" />
            <div className="w-24 h-24 rounded-full border-4 border-slate-200 border-t-emerald-600 animate-spin flex items-center justify-center">
              <span className="text-2xl">{stages[pipelineStage]?.icon || '⚡'}</span>
            </div>
          </div>

          <h3 className="text-lg font-bold text-slate-900 mb-1">
            {t.runningInference}
          </h3>
          <p className="text-xs text-slate-600 h-10 mb-4 px-4 font-medium transition-all">
            {stages[pipelineStage]?.title}
          </p>

          <div className="w-full bg-slate-200 h-2.5 rounded-full overflow-hidden mb-6">
            <div
              className="bg-gradient-to-r from-emerald-500 to-teal-400 h-full transition-all duration-300 rounded-full"
              style={{ width: `${pipelineProgress}%` }}
            />
          </div>

          <div className="grid grid-cols-2 gap-2 text-left text-xs bg-white p-3 rounded-xl border border-slate-200 shadow-sm">
            <div className="flex items-center gap-2">
              <div className={`w-2 h-2 rounded-full ${pipelineProgress > 25 ? 'bg-emerald-500' : 'bg-slate-300'}`} />
              <span className="text-slate-600 font-medium">AA Packets Fetched</span>
            </div>
            <div className="flex items-center gap-2">
              <div className={`w-2 h-2 rounded-full ${pipelineProgress > 50 ? 'bg-emerald-500' : 'bg-slate-300'}`} />
              <span className="text-slate-600 font-medium">48 Alt-Features Built</span>
            </div>
            <div className="flex items-center gap-2">
              <div className={`w-2 h-2 rounded-full ${pipelineProgress > 75 ? 'bg-emerald-500' : 'bg-slate-300'}`} />
              <span className="text-slate-600 font-medium">Graph Fraud Checked</span>
            </div>
            <div className="flex items-center gap-2">
              <div className={`w-2 h-2 rounded-full ${pipelineProgress >= 100 ? 'bg-emerald-500' : 'bg-slate-300'}`} />
              <span className="text-slate-600 font-medium">XGBoost Scoring</span>
            </div>
          </div>
        </div>
      )}

      {/* Footer reassurance */}
      <div className="pt-4 border-t border-slate-200 text-center">
        <span className="text-[11px] text-slate-500">
          Built for Bharat • Partnered with RBI Registered NBFCs & Account Aggregators
        </span>
      </div>
    </div>
  );
}
