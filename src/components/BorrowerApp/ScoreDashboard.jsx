import React from 'react';
import { ShieldCheck, ShieldAlert, Award, Clock, ArrowRight, Eye, RefreshCw, FileText, CheckCircle2 } from 'lucide-react';
import { TRANSLATIONS } from '../../data/translations';

export default function ScoreDashboard({ persona, language, onOpenConsentModal }) {
  const t = TRANSLATIONS[language];
  const isAnomaly = persona.anomalyStatus === 'FLAGGED_ANOMALY';

  // SVG Gauge calculations
  // Range: 300 to 900 (span = 600)
  const score = persona.altScore;
  const percentage = Math.max(0, Math.min(100, ((score - 300) / 600) * 100));
  
  // Calculate stroke dasharray for a 180-degree semi-circle
  const radius = 80;
  const circumference = Math.PI * radius; // ~251.3
  const strokeDashoffset = circumference - (circumference * percentage) / 100;

  // Color theme
  const getBandStyles = () => {
    if (isAnomaly) return { text: 'text-rose-600', bg: 'bg-rose-50', border: 'border-rose-200', stroke: '#e11d48' };
    if (score >= 750) return { text: 'text-emerald-600', bg: 'bg-emerald-50', border: 'border-emerald-200', stroke: '#059669' };
    if (score >= 650) return { text: 'text-teal-600', bg: 'bg-teal-50', border: 'border-teal-200', stroke: '#0d9488' };
    if (score >= 550) return { text: 'text-amber-600', bg: 'bg-amber-50', border: 'border-amber-200', stroke: '#d97706' };
    return { text: 'text-rose-600', bg: 'bg-rose-50', border: 'border-rose-200', stroke: '#e11d48' };
  };

  const bandStyles = getBandStyles();

  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-5 sm:p-6 mb-6">
      {/* Top Profile Summary */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-5 border-b border-slate-100">
        <div className="flex items-center gap-3.5">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-emerald-100 to-teal-100 border border-emerald-200 flex items-center justify-center text-2xl shadow-inner">
            {persona.avatar}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-bold text-slate-900 tracking-tight">
                {language === 'hi' ? persona.hindiName : persona.name}
              </h2>
              <span className="text-[11px] font-semibold bg-slate-100 text-slate-700 border border-slate-200 px-2 py-0.5 rounded-full">
                {language === 'hi' ? persona.roleHindi : persona.role}
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-0.5 flex items-center gap-2">
              <span>{persona.city}</span>
              <span>•</span>
              <span className="text-emerald-700 font-medium">Digital Income: ₹{persona.monthlyInflow.toLocaleString('en-IN')}/mo</span>
            </p>
          </div>
        </div>

        {/* CIBIL vs AltScore Badge */}
        <div className="flex items-center gap-2 self-stretch sm:self-auto justify-between sm:justify-start">
          <div className="bg-slate-100 border border-slate-200 rounded-xl px-3 py-1.5 text-center">
            <span className="text-[10px] text-slate-500 uppercase font-bold block">Traditional CIBIL</span>
            <span className="text-xs font-bold text-slate-700">No History (NH)</span>
          </div>

          <button
            onClick={onOpenConsentModal}
            className="flex items-center gap-1.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 px-3 py-1.5 rounded-xl text-xs font-semibold transition"
          >
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>Manage Consent</span>
          </button>
        </div>
      </div>

      {/* Main Score Dial & Risk Indicators */}
      <div className="py-6 flex flex-col md:flex-row items-center justify-around gap-6">
        {/* Semi-circular Gauge */}
        <div className="relative flex flex-col items-center">
          <svg className="w-56 h-32 overflow-visible" viewBox="0 0 200 110">
            {/* Background Arch */}
            <path
              d="M 20 100 A 80 80 0 0 1 180 100"
              fill="none"
              stroke="#e2e8f0"
              strokeWidth="16"
              strokeLinecap="round"
            />
            {/* Value Arch */}
            <path
              d="M 20 100 A 80 80 0 0 1 180 100"
              fill="none"
              stroke={bandStyles.stroke}
              strokeWidth="16"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              style={{ transition: 'stroke-dashoffset 1s ease-out' }}
            />
          </svg>

          {/* Dial Center Score Content */}
          <div className="text-center -mt-16">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block">
              {t.trustScore}
            </span>
            <span className="text-4xl font-extrabold text-slate-900 tracking-tight block">
              {persona.altScore}
            </span>
            <div className="flex items-center justify-center gap-1 text-[11px] text-slate-500 font-medium mt-0.5">
              <span>Range: 300 – 900</span>
            </div>
          </div>

          {/* Risk Band Tag */}
          <div className="mt-3">
            <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border ${bandStyles.bg} ${bandStyles.text} ${bandStyles.border}`}>
              <Award className="w-3.5 h-3.5" />
              {language === 'hi' ? persona.riskBandHindi : persona.riskBand}
            </span>
          </div>
        </div>

        {/* Right Info Cards */}
        <div className="w-full md:w-auto flex-1 max-w-sm space-y-3">
          {/* Data Confidence Indicator */}
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-teal-100 text-teal-700 flex items-center justify-center">
                <ShieldCheck className="w-4 h-4" />
              </div>
              <div>
                <span className="text-xs font-bold text-slate-800 block">{t.dataConfidence}</span>
                <span className="text-[11px] text-slate-500">Based on 4 synced data channels</span>
              </div>
            </div>
            <span className="text-sm font-extrabold text-teal-700 bg-teal-50 border border-teal-200 px-2.5 py-0.5 rounded-lg">
              {persona.confidenceScore}
            </span>
          </div>

          {/* Fraud & Integrity Guard */}
          <div className={`border rounded-xl p-3 flex items-center justify-between ${
            isAnomaly ? 'bg-rose-50 border-rose-200' : 'bg-slate-50 border-slate-200'
          }`}>
            <div className="flex items-center gap-2.5">
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                isAnomaly ? 'bg-rose-200 text-rose-700' : 'bg-emerald-100 text-emerald-700'
              }`}>
                {isAnomaly ? <ShieldAlert className="w-4 h-4" /> : <ShieldCheck className="w-4 h-4" />}
              </div>
              <div>
                <span className="text-xs font-bold text-slate-800 block">{t.fraudIntegrity}</span>
                <span className="text-[11px] text-slate-500">Graph neural network anomaly scan</span>
              </div>
            </div>
            <span className={`text-[11px] font-bold px-2 py-0.5 rounded-lg border uppercase tracking-wider ${
              isAnomaly
                ? 'bg-rose-100 text-rose-800 border-rose-300'
                : 'bg-emerald-100 text-emerald-800 border-emerald-300'
            }`}>
              {isAnomaly ? t.flagged : t.passed}
            </span>
          </div>

          {/* Freshness */}
          <div className="flex items-center justify-between text-[11px] text-slate-500 px-1 pt-1">
            <span className="flex items-center gap-1">
              <Clock className="w-3 h-3 text-slate-400" />
              {persona.dataFreshness}
            </span>
            <span className="text-emerald-700 font-medium">Consent Token: {persona.consentArtifactId.slice(0, 15)}...</span>
          </div>
        </div>
      </div>

      {/* Connected Data Sources Pills */}
      <div className="pt-4 border-t border-slate-100">
        <span className="text-[11px] uppercase tracking-wider font-bold text-slate-500 block mb-2">
          Consented Data Feeds (Account Aggregator):
        </span>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {persona.dataSources.map((source) => (
            <div
              key={source.id}
              className={`p-2 rounded-xl border text-xs flex items-center gap-2 ${
                source.active
                  ? 'bg-white border-slate-200 shadow-2xs'
                  : 'bg-slate-100 border-slate-200 opacity-60'
              }`}
            >
              <div className={`w-2 h-2 rounded-full shrink-0 ${source.positive ? 'bg-emerald-500' : 'bg-rose-500'}`} />
              <div className="overflow-hidden">
                <span className="font-semibold text-slate-800 block truncate text-[11px]">
                  {source.name}
                </span>
                <span className="text-[10px] text-slate-500 block truncate">
                  {source.frequency}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
