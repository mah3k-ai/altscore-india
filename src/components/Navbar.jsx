import React from 'react';
import { Smartphone, Monitor, ShieldAlert, Cpu, HelpCircle, Globe, UserCheck, ShieldCheck } from 'lucide-react';
import { PERSONAS } from '../data/personas';
import { TRANSLATIONS } from '../data/translations';

export default function Navbar({
  activeTab,
  setActiveTab,
  activePersonaId,
  setActivePersonaId,
  isMobileFrame,
  setIsMobileFrame,
  language,
  setLanguage,
  onOpenHowToTry
}) {
  const t = TRANSLATIONS[language];
  const currentPersona = PERSONAS[activePersonaId];

  return (
    <header className="bg-slate-900 border-b border-slate-800 text-white sticky top-0 z-50 shadow-lg">
      {/* Top Banner with Trust / India Stack badge */}
      <div className="bg-gradient-to-r from-emerald-900/60 via-slate-900 to-emerald-950/60 border-b border-emerald-800/30 px-4 py-1.5 text-xs text-slate-300 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1 bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-2 py-0.5 rounded-full font-medium text-[11px]">
            <ShieldCheck className="w-3 h-3 text-emerald-400" />
            RBI Account Aggregator (AA) Ecosystem
          </span>
          <span className="hidden sm:inline text-slate-400">|</span>
          <span className="hidden sm:inline text-slate-300">DPDP Act 2023 Consent Compliant</span>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-[11px] text-slate-400 hidden md:inline">
            190M+ Thin-File Indians • Financial Inclusion Engine
          </span>
          <button
            onClick={() => setLanguage(language === 'en' ? 'hi' : 'en')}
            className="flex items-center gap-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 px-2.5 py-0.5 rounded text-xs transition"
            title="Switch Language / भाषा बदलें"
          >
            <Globe className="w-3 h-3 text-emerald-400" />
            <span className="font-semibold">{language === 'en' ? 'हिंदी' : 'English'}</span>
          </button>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-4">
        {/* Brand */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-600 to-teal-400 flex items-center justify-center shadow-lg shadow-emerald-500/20 text-white font-black text-xl tracking-tight border border-emerald-400/30">
            A<span className="text-amber-300">S</span>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-lg font-bold text-white tracking-tight flex items-center gap-1.5">
                {t.appTitle}
                <span className="text-[10px] uppercase font-bold tracking-wider bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 px-1.5 py-0.5 rounded">
                  v1.0 MVP
                </span>
              </h1>
            </div>
            <p className="text-xs text-slate-400 hidden md:block">
              {t.tagline}
            </p>
          </div>
        </div>

        {/* View Mode Switcher Tabs */}
        <div className="flex items-center bg-slate-800/90 p-1 rounded-xl border border-slate-700/80 shadow-inner">
          <button
            onClick={() => setActiveTab('borrower')}
            className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition ${
              activeTab === 'borrower'
                ? 'bg-emerald-600 text-white shadow-md'
                : 'text-slate-300 hover:text-white hover:bg-slate-700/50'
            }`}
          >
            <Smartphone className="w-3.5 h-3.5" />
            <span>{t.tabBorrower}</span>
          </button>

          <button
            onClick={() => setActiveTab('lender')}
            className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition ${
              activeTab === 'lender'
                ? 'bg-emerald-600 text-white shadow-md'
                : 'text-slate-300 hover:text-white hover:bg-slate-700/50'
            }`}
          >
            <Cpu className="w-3.5 h-3.5" />
            <span>{t.tabLender}</span>
          </button>

          <button
            onClick={() => setActiveTab('fraud')}
            className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition ${
              activeTab === 'fraud'
                ? 'bg-emerald-600 text-white shadow-md'
                : 'text-slate-300 hover:text-white hover:bg-slate-700/50'
            }`}
          >
            <ShieldAlert className="w-3.5 h-3.5" />
            <span>{t.tabFraud}</span>
          </button>
        </div>

        {/* Persona Selector & Frame Controls */}
        <div className="flex items-center gap-3">
          {/* Persona quick switch */}
          <div className="flex items-center gap-2 bg-slate-800 border border-slate-700 rounded-lg px-2.5 py-1.5">
            <span className="text-xs text-slate-400 font-medium hidden lg:inline">{t.switchPersona}</span>
            <select
              value={activePersonaId}
              onChange={(e) => setActivePersonaId(e.target.value)}
              className="bg-transparent text-xs text-white font-medium focus:outline-none cursor-pointer"
            >
              <option value="ravi" className="bg-slate-800 text-white">🛵 Ravi (Swiggy / Uber)</option>
              <option value="sunita" className="bg-slate-800 text-white">🧺 Sunita (Street Vendor)</option>
              <option value="vikram" className="bg-slate-800 text-rose-300">⚠️ Vikram (Fraud / Circular)</option>
            </select>
          </div>

          {/* Device Frame Toggle (only active in Borrower view) */}
          {activeTab === 'borrower' && (
            <button
              onClick={() => setIsMobileFrame(!isMobileFrame)}
              className="hidden sm:flex items-center gap-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 px-2.5 py-1.5 rounded-lg text-xs transition"
              title="Toggle Mobile View Frame"
            >
              {isMobileFrame ? (
                <>
                  <Monitor className="w-3.5 h-3.5 text-emerald-400" />
                  <span>{t.fullScreen}</span>
                </>
              ) : (
                <>
                  <Smartphone className="w-3.5 h-3.5 text-emerald-400" />
                  <span>{t.deviceFrame}</span>
                </>
              )}
            </button>
          )}

          {/* How to try guide button */}
          <button
            onClick={onOpenHowToTry}
            className="flex items-center gap-1.5 bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-500/40 px-3 py-1.5 rounded-lg text-xs font-medium transition shadow-sm"
          >
            <HelpCircle className="w-3.5 h-3.5" />
            <span className="hidden md:inline">{t.howToTry}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
