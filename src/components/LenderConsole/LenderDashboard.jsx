import React, { useState } from 'react';
import { Terminal, Cpu, Play, CheckCircle2, ShieldAlert, Copy, Check, DollarSign, Layers, Database, Lock } from 'lucide-react';
import { TRANSLATIONS } from '../../data/translations';

export default function LenderDashboard({ persona, language }) {
  const t = TRANSLATIONS[language];
  const [copied, setCopied] = useState(false);
  const [apiCallsCount, setApiCallsCount] = useState(148);
  const [isCallingApi, setIsCallingApi] = useState(false);
  const [underwriterThreshold, setUnderwriterThreshold] = useState(680);
  const [anomalyThreshold, setAnomalyThreshold] = useState(0.20);

  const isAnomaly = persona.anomalyStatus === 'FLAGGED_ANOMALY';

  // Synthetic API Response Object
  const apiResponse = {
    status: 'SUCCESS',
    timestamp: new Date().toISOString(),
    latency_ms: 182,
    request_id: `req_${Math.random().toString(36).substring(2, 10)}`,
    borrower_reference: {
      phone_hash: `sha256_${persona.phone.slice(-4)}`,
      aadhaar_masked: persona.aadhaarMasked,
      pan_masked: persona.panMasked
    },
    consent_verification: {
      consent_artifact_id: persona.consentArtifactId,
      consent_status: 'ACTIVE_VALIDATED',
      expiry: '2027-02-21T00:00:00Z',
      purpose: 'CREDIT_DECISIONING_MICRO_LOAN'
    },
    credit_assessment: {
      trust_score: persona.altScore,
      score_range: '300-900',
      risk_band: persona.riskBand,
      confidence_index: persona.confidenceScore,
      model_metadata: {
        model_name: 'altscore-xgboost-ensemble-v2.1',
        auc_roc: 0.884,
        ks_statistic: 48.2
      }
    },
    fraud_and_integrity: {
      anomaly_score: persona.anomalyScore,
      anomaly_status: persona.anomalyStatus,
      circular_transfer_flag: isAnomaly,
      kyc_name_match_score: isAnomaly ? 0.42 : 0.98,
      recommended_action: isAnomaly ? 'MANUAL_KYC_HOLD' : 'PROCEED_AUTOMATED'
    },
    shap_reason_codes: persona.shapFactors.map((f) => ({
      code: f.id.toUpperCase(),
      feature: f.technicalKey,
      shap_value: f.points / 10,
      direction: f.type === 'positive' ? 'POSITIVE_CONTRIBUTION' : 'NEGATIVE_CONTRIBUTION',
      user_readable_reason: f.feature
    })),
    billing: {
      fee_inr: 1.50,
      lender_account: 'DMI_FINANCE_PROD_01',
      settlement: 'MONTHLY_RECON'
    }
  };

  const handleTestApiCall = () => {
    setIsCallingApi(true);
    setTimeout(() => {
      setIsCallingApi(false);
      setApiCallsCount((prev) => prev + 1);
    }, 350);
  };

  const handleCopyJson = () => {
    navigator.clipboard.writeText(JSON.stringify(apiResponse, null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Underwriter Decision Recommendation
  let decision = 'APPROVE';
  let decisionColor = 'bg-emerald-100 text-emerald-800 border-emerald-300';
  let decisionReason = 'Score exceeds threshold and fraud anomaly is low.';

  if (isAnomaly || persona.anomalyScore > anomalyThreshold) {
    decision = 'REJECT / FRAUD HOLD';
    decisionColor = 'bg-rose-100 text-rose-800 border-rose-300';
    decisionReason = 'High anomaly score detected. Fails fraud shield policy.';
  } else if (persona.altScore < underwriterThreshold) {
    decision = 'MANUAL UNDERWRITING REVIEW';
    decisionColor = 'bg-amber-100 text-amber-800 border-amber-300';
    decisionReason = 'Score is below straight-through automated approval threshold.';
  }

  return (
    <div className="space-y-6">
      {/* Top Banner / Billing Summary */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 text-white flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-md">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-emerald-400 animate-pulse" />
            <h2 className="text-base font-bold tracking-tight text-white">
              {t.lenderWorkbench}
            </h2>
            <span className="text-[10px] font-mono bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 px-2 py-0.5 rounded">
              Lender: DMI Finance NBFC
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Real-time alternative data credit decisioning API for thin-file micro-lending.
          </p>
        </div>

        {/* Micro-Fee Billing Meter */}
        <div className="flex items-center gap-4 bg-slate-800/80 border border-slate-700/80 px-4 py-2 rounded-xl text-xs">
          <div>
            <span className="text-[10px] text-slate-400 uppercase font-semibold block">API Calls Today</span>
            <span className="text-base font-bold text-white">{apiCallsCount} requests</span>
          </div>
          <div className="h-7 w-px bg-slate-700" />
          <div>
            <span className="text-[10px] text-slate-400 uppercase font-semibold block">Micro-Fee Billed</span>
            <span className="text-base font-bold text-emerald-400">₹{(apiCallsCount * 1.5).toFixed(2)}</span>
          </div>
        </div>
      </div>

      {/* Main Grid: Left Underwriting Policy Config, Right Live API JSON Console */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Underwriting Decision & Policy Simulator (5 cols) */}
        <div className="lg:col-span-5 space-y-5">
          {/* Automated Underwriting Verdict */}
          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs">
            <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">
              Automated Underwriting Decision
            </h3>

            <div className={`p-4 rounded-xl border mb-3 flex items-start gap-3 ${decisionColor}`}>
              {decision.includes('APPROVE') ? (
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              ) : (
                <ShieldAlert className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
              )}
              <div>
                <h4 className="font-extrabold text-sm">{decision}</h4>
                <p className="text-xs mt-0.5">{decisionReason}</p>
              </div>
            </div>

            <div className="space-y-2 text-xs">
              <div className="flex justify-between py-1 border-b border-slate-100">
                <span className="text-slate-500">Applicant:</span>
                <span className="font-bold text-slate-800">{persona.name}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-100">
                <span className="text-slate-500">Trust Score:</span>
                <span className="font-bold text-slate-800">{persona.altScore} / 900</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-100">
                <span className="text-slate-500">Anomaly Index:</span>
                <span className={`font-bold ${persona.anomalyScore > 0.2 ? 'text-rose-600' : 'text-emerald-700'}`}>
                  {persona.anomalyScore} ({persona.anomalyStatus})
                </span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-slate-500">Consent Verified:</span>
                <span className="text-emerald-700 font-bold flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Active RBI Token
                </span>
              </div>
            </div>
          </div>

          {/* Underwriter Policy Thresholds Slider */}
          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-4">
            <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-2">
              <Layers className="w-4 h-4 text-emerald-600" />
              <span>Policy Rule Configurator</span>
            </h3>

            <div>
              <div className="flex justify-between text-xs font-semibold mb-1">
                <span className="text-slate-600">Min Straight-Through Score:</span>
                <span className="text-emerald-700 font-bold">{underwriterThreshold}</span>
              </div>
              <input
                type="range"
                min="500"
                max="800"
                step="10"
                value={underwriterThreshold}
                onChange={(e) => setUnderwriterThreshold(Number(e.target.value))}
                className="w-full accent-emerald-600 cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-400">
                <span>500 (Aggressive)</span>
                <span>800 (Conservative)</span>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-semibold mb-1">
                <span className="text-slate-600">Max Anomaly Tolerance:</span>
                <span className="text-rose-600 font-bold">{anomalyThreshold.toFixed(2)}</span>
              </div>
              <input
                type="range"
                min="0.05"
                max="0.50"
                step="0.05"
                value={anomalyThreshold}
                onChange={(e) => setAnomalyThreshold(Number(e.target.value))}
                className="w-full accent-rose-600 cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-400">
                <span>0.05 (Zero-fraud)</span>
                <span>0.50 (Relaxed)</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Live Interactive REST API Terminal (7 cols) */}
        <div className="lg:col-span-7 bg-slate-950 rounded-2xl border border-slate-800 p-4 sm:p-5 text-slate-200 font-mono shadow-xl flex flex-col justify-between">
          <div>
            {/* Terminal Top Bar */}
            <div className="flex items-center justify-between pb-3 border-b border-slate-800 mb-3 text-xs">
              <div className="flex items-center gap-2">
                <Terminal className="w-4 h-4 text-emerald-400" />
                <span className="font-bold text-white">POST https://api.altscore.in/v1/credit/trust-score</span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={handleTestApiCall}
                  disabled={isCallingApi}
                  className="bg-emerald-600 hover:bg-emerald-500 text-white px-2.5 py-1 rounded text-xs flex items-center gap-1.5 transition disabled:opacity-50"
                >
                  <Play className="w-3 h-3 fill-current" />
                  <span>{isCallingApi ? 'Calling...' : 'Send Request'}</span>
                </button>
                <button
                  onClick={handleCopyJson}
                  className="p-1 text-slate-400 hover:text-white rounded hover:bg-slate-800 transition"
                  title="Copy JSON Payload"
                >
                  {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Request cURL snippet */}
            <div className="bg-slate-900/80 p-2.5 rounded-lg border border-slate-800 text-[11px] text-slate-400 mb-3 overflow-x-auto">
              <code>
                curl -X POST "https://api.altscore.in/v1/credit/trust-score" \<br />
                &nbsp;&nbsp;-H "Authorization: Bearer dmi_live_key_994a" \<br />
                &nbsp;&nbsp;-H "Content-Type: application/json" \<br />
                &nbsp;&nbsp;-d '&#123; "consent_token": "{persona.consentArtifactId}", "target_user_phone": "{persona.phone}" &#125;'
              </code>
            </div>

            {/* Response JSON Payload */}
            <div className="text-[11px] leading-relaxed max-h-[380px] overflow-y-auto pr-2 bg-slate-900/40 p-3 rounded-lg border border-slate-800/60">
              <pre className="text-emerald-400/90 whitespace-pre-wrap">
                {JSON.stringify(apiResponse, null, 2)}
              </pre>
            </div>
          </div>

          {/* Footer Metadata */}
          <div className="mt-4 pt-3 border-t border-slate-800 flex items-center justify-between text-[11px] text-slate-400 font-sans">
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              Status: 200 OK (Latency: 182ms)
            </span>
            <span className="text-slate-500">
              Micro-Fee: ₹1.50 • Audit ID: {apiResponse.request_id}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
