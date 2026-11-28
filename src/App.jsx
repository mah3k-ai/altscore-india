import React, { useState } from 'react';
import Navbar from './components/Navbar';
import OnboardingFlow from './components/BorrowerApp/OnboardingFlow';
import ScoreDashboard from './components/BorrowerApp/ScoreDashboard';
import TrustMatrix from './components/BorrowerApp/TrustMatrix';
import LoanOffers from './components/BorrowerApp/LoanOffers';
import ConsentManager from './components/BorrowerApp/ConsentManager';
import LenderDashboard from './components/LenderConsole/LenderDashboard';
import AnomalyInspector from './components/FraudInspector/AnomalyInspector';
import HowToTry from './components/HowToTry';
import { PERSONAS } from './data/personas';
import { RefreshCw, Smartphone, ChevronRight } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState('borrower'); // 'borrower' | 'lender' | 'fraud'
  const [activePersonaId, setActivePersonaId] = useState('ravi');
  const [isMobileFrame, setIsMobileFrame] = useState(false);
  const [language, setLanguage] = useState('en'); // 'en' | 'hi'
  
  // Track onboarding completion status
  const [completedOnboarding, setCompletedOnboarding] = useState({
    ravi: true,
    sunita: true,
    vikram: true
  });

  const [isConsentModalOpen, setIsConsentModalOpen] = useState(false);
  const [isHowToTryOpen, setIsHowToTryOpen] = useState(false);

  const currentPersona = PERSONAS[activePersonaId] || PERSONAS.ravi;
  const isOnboarded = completedOnboarding[activePersonaId];

  const handleCompleteOnboarding = () => {
    setCompletedOnboarding((prev) => ({ ...prev, [activePersonaId]: true }));
  };

  const handleRestartOnboarding = () => {
    setCompletedOnboarding((prev) => ({ ...prev, [activePersonaId]: false }));
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans">
      {/* Global Navigation Header */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        activePersonaId={activePersonaId}
        setActivePersonaId={(id) => {
          setActivePersonaId(id);
        }}
        isMobileFrame={isMobileFrame}
        setIsMobileFrame={setIsMobileFrame}
        language={language}
        setLanguage={setLanguage}
        onOpenHowToTry={() => setIsHowToTryOpen(true)}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8">
        {/* Borrower View */}
        {activeTab === 'borrower' && (
          <div className="flex flex-col items-center">
            {/* Quick Helper Subheader */}
            <div className="w-full max-w-4xl flex items-center justify-between mb-4 text-xs text-slate-400">
              <div className="flex items-center gap-2">
                <span>Active Profile:</span>
                <span className="font-bold text-white bg-slate-800 px-2.5 py-1 rounded-lg border border-slate-700">
                  {currentPersona.avatar} {language === 'hi' ? currentPersona.hindiName : currentPersona.name} ({currentPersona.city})
                </span>
              </div>

              <button
                onClick={handleRestartOnboarding}
                className="flex items-center gap-1.5 text-emerald-400 hover:text-emerald-300 font-medium transition"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Replay Onboarding & Consent Flow</span>
              </button>
            </div>

            {/* Container: Either Mobile Device Mockup or Full Screen Container */}
            <div
              className={`w-full transition-all duration-300 ${
                isMobileFrame
                  ? 'max-w-[420px] bg-slate-900 rounded-[48px] p-4 shadow-2xl border-4 border-slate-700 ring-12 ring-slate-800/60'
                  : 'max-w-4xl'
              }`}
            >
              {isMobileFrame && (
                /* Mobile Phone Bezel / Dynamic Island / Status Bar */
                <div className="mb-3 px-4 pt-1 flex items-center justify-between text-[11px] text-slate-400 font-medium">
                  <span>9:41</span>
                  <div className="w-20 h-4 bg-slate-800 rounded-full mx-auto" />
                  <div className="flex items-center gap-1">
                    <span>5G</span>
                    <div className="w-4 h-2.5 border border-slate-400 rounded-xs flex items-center p-0.5">
                      <div className="w-full h-full bg-emerald-400 rounded-2xs" />
                    </div>
                  </div>
                </div>
              )}

              <div className="rounded-3xl overflow-hidden bg-slate-100 shadow-lg">
                {!isOnboarded ? (
                  <OnboardingFlow
                    persona={currentPersona}
                    language={language}
                    onCompleteOnboarding={handleCompleteOnboarding}
                  />
                ) : (
                  <div className="p-4 sm:p-6 bg-slate-100 text-slate-900">
                    {/* Score Dashboard & Gauge */}
                    <ScoreDashboard
                      persona={currentPersona}
                      language={language}
                      onOpenConsentModal={() => setIsConsentModalOpen(true)}
                    />

                    {/* Standout Special Feature: TrustMatrix Factor DNA & What-If Simulator */}
                    <TrustMatrix
                      persona={currentPersona}
                      language={language}
                    />

                    {/* Pre-Approved Micro-Loan Marketplace */}
                    <LoanOffers
                      persona={currentPersona}
                      language={language}
                    />
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Lender Underwriting Console View */}
        {activeTab === 'lender' && (
          <LenderDashboard
            persona={currentPersona}
            language={language}
          />
        )}

        {/* Fraud & Anomaly Shield View */}
        {activeTab === 'fraud' && (
          <AnomalyInspector
            persona={currentPersona}
          />
        )}
      </main>

      {/* DPDP Consent Governance Modal */}
      <ConsentManager
        persona={currentPersona}
        isOpen={isConsentModalOpen}
        onClose={() => setIsConsentModalOpen(false)}
      />

      {/* How to Try Guide Modal */}
      <HowToTry
        isOpen={isHowToTryOpen}
        onClose={() => setIsHowToTryOpen(false)}
      />

      {/* Global Footer */}
      <footer className="mt-auto border-t border-slate-800/80 bg-slate-900/60 py-4 text-center text-xs text-slate-400 px-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-slate-300">AltScore India</span>
            <span>•</span>
            <span>Team Avira (B.Tech AIML)</span>
            <span>•</span>
            <span>B2B2C Financial Inclusion Prototype</span>
          </div>
          <div className="flex items-center gap-3 text-slate-400">
            <span>XGBoost + SHAP Explainable AI</span>
            <span>•</span>
            <span>RBI Account Aggregator</span>
            <span>•</span>
            <span>DPDP Act 2023 Compliant</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
