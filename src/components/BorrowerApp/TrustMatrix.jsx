import React, { useState } from 'react';
import { Sparkles, TrendingUp, CheckCircle, AlertTriangle, ArrowUpRight, HelpCircle, Sliders, ChevronDown, ChevronUp, Info, Check } from 'lucide-react';
import { TRANSLATIONS } from '../../data/translations';

export default function TrustMatrix({ persona, language }) {
  const t = TRANSLATIONS[language];
  const [showTechnicalDetails, setShowTechnicalDetails] = useState(false);

  // Growth Simulator Habits state
  const [simHabits, setSimHabits] = useState({
    utilityStreak: false,
    bufferBalance: false,
    upiFrequency: false,
    gigMilestone: false
  });

  // Calculate simulated additional points
  const habitPoints = {
    utilityStreak: 25,
    bufferBalance: 20,
    upiFrequency: 30,
    gigMilestone: 22
  };

  const simulatedBoost = Object.keys(simHabits).reduce((sum, key) => {
    return sum + (simHabits[key] ? habitPoints[key] : 0);
  }, 0);

  const baseScore = persona.altScore;
  const projectedScore = Math.min(900, baseScore + simulatedBoost);

  const toggleHabit = (key) => {
    setSimHabits((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const isAnomaly = persona.anomalyStatus === 'FLAGGED_ANOMALY';

  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm overflow-hidden mb-6">
      {/* Header Banner - Special Feature Highlight */}
      <div className="bg-gradient-to-r from-emerald-700 via-teal-700 to-emerald-800 p-4 sm:p-5 text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20 shrink-0 shadow-inner">
            <Sparkles className="w-5 h-5 text-amber-300 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-bold text-base tracking-tight flex items-center gap-1.5">
                TrustMatrix™ Factor DNA
              </h3>
              <span className="bg-amber-400 text-slate-950 font-black text-[10px] px-2 py-0.5 rounded-full uppercase tracking-wider">
                Explainable AI
              </span>
            </div>
            <p className="text-xs text-emerald-100 mt-0.5">
              {language === 'hi' 
                ? 'कोई गुप्त नियम नहीं — देखें कि आपके दैनिक अनुशासन से कैसे अंक बने' 
                : 'Zero black-box mystery — transparent breakdown of every point gained or lost'}
            </p>
          </div>
        </div>

        {/* Technical / Plain View Toggle */}
        <button
          onClick={() => setShowTechnicalDetails(!showTechnicalDetails)}
          className="self-end sm:self-auto bg-white/15 hover:bg-white/25 border border-white/20 text-xs px-3 py-1.5 rounded-lg flex items-center gap-1.5 font-medium transition"
        >
          <span>{showTechnicalDetails ? 'View Plain Language' : 'Inspect Technical SHAP'}</span>
          {showTechnicalDetails ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
        </button>
      </div>

      <div className="p-4 sm:p-6 space-y-6">
        {/* If Flagged Anomaly */}
        {isAnomaly && (
          <div className="bg-rose-50 border border-rose-200 rounded-xl p-4 text-xs text-rose-900 flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
            <div>
              <h4 className="font-bold text-sm text-rose-950 mb-1">
                Score Integrity Hold: Anomaly Detected
              </h4>
              <p className="leading-relaxed">
                Our machine learning anomaly layer identified circular fund movements and unnatural volume surges. As mandated by fair lending rules, no loan offers are unlocked until human verification is completed.
              </p>
            </div>
          </div>
        )}

        {/* SHAP Factor Waterfall / List */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
              <span>{t.positiveFactors} & {t.negativeFactors}</span>
            </h4>
            <span className="text-[11px] text-slate-500">
              Generated via XGBoost Tree Explainer
            </span>
          </div>

          <div className="space-y-3">
            {persona.shapFactors.map((factor) => {
              const isPos = factor.points > 0;
              return (
                <div
                  key={factor.id}
                  className={`p-3.5 rounded-xl border transition-all ${
                    isPos
                      ? 'bg-emerald-50/40 border-emerald-200/80 hover:bg-emerald-50/80'
                      : 'bg-rose-50/40 border-rose-200/80 hover:bg-rose-50/80'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3 mb-1.5">
                    <div className="flex items-center gap-2">
                      <div
                        className={`w-6 h-6 rounded-lg flex items-center justify-center font-bold text-xs ${
                          isPos
                            ? 'bg-emerald-600 text-white'
                            : 'bg-rose-600 text-white'
                        }`}
                      >
                        {isPos ? '+' : '−'}
                      </div>
                      <div>
                        <h5 className="text-xs font-bold text-slate-900">
                          {language === 'hi' ? factor.featureHindi : factor.feature}
                        </h5>
                        <span className="text-[10px] text-slate-500 font-medium">
                          Category: {factor.category}
                        </span>
                      </div>
                    </div>

                    <div className="text-right shrink-0">
                      <span
                        className={`inline-block font-black text-xs px-2 py-0.5 rounded-md ${
                          isPos
                            ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                            : 'bg-rose-100 text-rose-800 border border-rose-300'
                        }`}
                      >
                        {isPos ? `+${factor.points} pts` : `${factor.points} pts`}
                      </span>
                    </div>
                  </div>

                  <p className="text-xs text-slate-600 pl-8 leading-relaxed">
                    {language === 'hi' ? factor.explanationHindi : factor.explanation}
                  </p>

                  {/* Technical Underwriter View */}
                  {showTechnicalDetails && (
                    <div className="mt-2.5 pt-2 border-t border-slate-200/60 pl-8 text-[11px] font-mono text-slate-500 flex flex-wrap items-center justify-between gap-2">
                      <span>Feature: <code className="text-indigo-600 font-semibold">{factor.technicalKey}</code></span>
                      <span>Raw Val: <span className="text-slate-800 font-semibold">{factor.technicalVal}</span></span>
                      <span>SHAP Impact: <span className={isPos ? 'text-emerald-700 font-bold' : 'text-rose-700 font-bold'}>
                        {isPos ? `+${(factor.points / 10).toFixed(2)}` : `${(factor.points / 10).toFixed(2)}`}
                      </span></span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* STANDOUT FEATURE PART 2: Interactive "What-If" Score Growth Simulator */}
        {!isAnomaly && (
          <div className="bg-gradient-to-br from-slate-900 via-slate-850 to-slate-900 text-white p-4 sm:p-5 rounded-2xl border border-slate-800 shadow-md">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4 pb-3 border-b border-slate-800">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center border border-emerald-500/30">
                  <Sliders className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white tracking-tight flex items-center gap-2">
                    {t.simulatorTitle}
                    <span className="text-[10px] bg-emerald-500/30 text-emerald-300 px-2 py-0.5 rounded font-bold border border-emerald-500/40">
                      Interactive
                    </span>
                  </h4>
                  <p className="text-[11px] text-slate-400">
                    {t.simulatorSubtitle}
                  </p>
                </div>
              </div>

              {/* Real-time score projection gauge */}
              <div className="bg-slate-800/90 border border-slate-700 px-3.5 py-1.5 rounded-xl flex items-center gap-3 self-start sm:self-auto">
                <div>
                  <span className="text-[10px] uppercase font-bold text-slate-400 block">Projected Score</span>
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-xl font-black text-emerald-400">{projectedScore}</span>
                    <span className="text-xs text-slate-500">/ 900</span>
                  </div>
                </div>
                {simulatedBoost > 0 && (
                  <span className="bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs font-bold px-2 py-0.5 rounded-md flex items-center gap-1">
                    <TrendingUp className="w-3 h-3" />
                    +{simulatedBoost} pts
                  </span>
                )}
              </div>
            </div>

            {/* Interactive Habit Toggles */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-4">
              {/* Habit 1 */}
              <button
                onClick={() => toggleHabit('utilityStreak')}
                className={`text-left p-3 rounded-xl border text-xs transition flex items-start justify-between gap-2 ${
                  simHabits.utilityStreak
                    ? 'bg-emerald-950/70 border-emerald-500 text-emerald-100 shadow-sm'
                    : 'bg-slate-800/60 border-slate-700/80 text-slate-300 hover:bg-slate-800'
                }`}
              >
                <div>
                  <span className="font-bold block text-white">⚡ Pay electricity on-time for next 3 months</span>
                  <span className="text-[11px] text-slate-400 mt-0.5 block">Establishes 100% on-time payment track record</span>
                </div>
                <span className={`shrink-0 font-bold px-1.5 py-0.5 rounded text-[11px] ${simHabits.utilityStreak ? 'bg-emerald-500 text-slate-950' : 'bg-slate-700 text-slate-300'}`}>
                  +{habitPoints.utilityStreak} pts
                </span>
              </button>

              {/* Habit 2 */}
              <button
                onClick={() => toggleHabit('bufferBalance')}
                className={`text-left p-3 rounded-xl border text-xs transition flex items-start justify-between gap-2 ${
                  simHabits.bufferBalance
                    ? 'bg-emerald-950/70 border-emerald-500 text-emerald-100 shadow-sm'
                    : 'bg-slate-800/60 border-slate-700/80 text-slate-300 hover:bg-slate-800'
                }`}
              >
                <div>
                  <span className="font-bold block text-white">💰 Maintain ₹2,500 buffer balance at month-end</span>
                  <span className="text-[11px] text-slate-400 mt-0.5 block">Eliminates negative buffer volatility penalty</span>
                </div>
                <span className={`shrink-0 font-bold px-1.5 py-0.5 rounded text-[11px] ${simHabits.bufferBalance ? 'bg-emerald-500 text-slate-950' : 'bg-slate-700 text-slate-300'}`}>
                  +{habitPoints.bufferBalance} pts
                </span>
              </button>

              {/* Habit 3 */}
              <button
                onClick={() => toggleHabit('upiFrequency')}
                className={`text-left p-3 rounded-xl border text-xs transition flex items-start justify-between gap-2 ${
                  simHabits.upiFrequency
                    ? 'bg-emerald-950/70 border-emerald-500 text-emerald-100 shadow-sm'
                    : 'bg-slate-800/60 border-slate-700/80 text-slate-300 hover:bg-slate-800'
                }`}
              >
                <div>
                  <span className="font-bold block text-white">📱 Accept 20+ UPI QR payments weekly</span>
                  <span className="text-[11px] text-slate-400 mt-0.5 block">Strengthens business cash-flow velocity signal</span>
                </div>
                <span className={`shrink-0 font-bold px-1.5 py-0.5 rounded text-[11px] ${simHabits.upiFrequency ? 'bg-emerald-500 text-slate-950' : 'bg-slate-700 text-slate-300'}`}>
                  +{habitPoints.upiFrequency} pts
                </span>
              </button>

              {/* Habit 4 */}
              <button
                onClick={() => toggleHabit('gigMilestone')}
                className={`text-left p-3 rounded-xl border text-xs transition flex items-start justify-between gap-2 ${
                  simHabits.gigMilestone
                    ? 'bg-emerald-950/70 border-emerald-500 text-emerald-100 shadow-sm'
                    : 'bg-slate-800/60 border-slate-700/80 text-slate-300 hover:bg-slate-800'
                }`}
              >
                <div>
                  <span className="font-bold block text-white">⭐ Maintain ≥4.85★ gig rating for 60 days</span>
                  <span className="text-[11px] text-slate-400 mt-0.5 block">Demonstrates premier platform reliability</span>
                </div>
                <span className={`shrink-0 font-bold px-1.5 py-0.5 rounded text-[11px] ${simHabits.gigMilestone ? 'bg-emerald-500 text-slate-950' : 'bg-slate-700 text-slate-300'}`}>
                  +{habitPoints.gigMilestone} pts
                </span>
              </button>
            </div>

            {/* Simulated Loan Unlock Perks */}
            {simulatedBoost > 0 ? (
              <div className="bg-emerald-900/30 border border-emerald-500/40 rounded-xl p-3 text-xs text-emerald-200 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>
                    <strong>Projected Impact:</strong> Reaching <strong>{projectedScore}</strong> unlocks <strong>1.5% lower interest rate</strong> & up to <strong>₹50,000 credit limit</strong>!
                  </span>
                </div>
                <span className="text-[10px] uppercase font-bold tracking-wider bg-emerald-400 text-slate-950 px-2 py-1 rounded">
                  Supercharged
                </span>
              </div>
            ) : (
              <p className="text-[11px] text-slate-400 italic text-center">
                Click any of the financial habits above to see your projected score increase!
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
