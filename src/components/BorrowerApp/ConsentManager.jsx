import React, { useState } from 'react';
import { ShieldCheck, X, Pause, Play, Trash2, CheckCircle2, AlertTriangle, FileText, Lock } from 'lucide-react';

export default function ConsentManager({ persona, isOpen, onClose }) {
  if (!isOpen) return null;

  const [consentList, setConsentList] = useState(
    persona.dataSources.map((ds) => ({
      ...ds,
      status: ds.active ? 'ACTIVE' : 'PAUSED',
      lastSynced: 'Nov 23, 2026, 12:45 PM'
    }))
  );

  const [revokedMessage, setRevokedMessage] = useState(null);

  const togglePause = (id) => {
    setConsentList((prev) =>
      prev.map((item) => {
        if (item.id === id) {
          const nextStatus = item.status === 'ACTIVE' ? 'PAUSED' : 'ACTIVE';
          return { ...item, status: nextStatus };
        }
        return item;
      })
    );
  };

  const handleRevoke = (id, name) => {
    setConsentList((prev) => prev.filter((item) => item.id !== id));
    setRevokedMessage(`Consent for "${name}" permanently revoked. Data purged from scoring engine.`);
    setTimeout(() => setRevokedMessage(null), 3000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 text-slate-800 animate-in fade-in zoom-in-95 duration-150">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-4">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-base text-slate-900">Consent Governance Manager</h3>
              <p className="text-[11px] text-slate-500">RBI Account Aggregator & DPDP Act 2023</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Consent Artifact Metadata */}
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs mb-4">
          <div className="flex justify-between items-center mb-1">
            <span className="text-slate-500 font-medium">Digital Consent ID:</span>
            <code className="text-indigo-600 font-bold text-[11px]">{persona.consentArtifactId}</code>
          </div>
          <div className="flex justify-between items-center mb-1">
            <span className="text-slate-500 font-medium">Timestamp:</span>
            <span className="text-slate-700 font-mono text-[11px]">{persona.consentTimestamp}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-slate-500 font-medium">Data Principal Rights:</span>
            <span className="text-emerald-700 font-semibold text-[11px]">Right to Revoke & Erase</span>
          </div>
        </div>

        {revokedMessage && (
          <div className="bg-amber-50 border border-amber-300 text-amber-900 text-xs p-3 rounded-xl mb-3 flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
            <span>{revokedMessage}</span>
          </div>
        )}

        {/* List of Data Consents */}
        <div className="space-y-2.5 mb-5 max-h-64 overflow-y-auto pr-1">
          {consentList.map((item) => (
            <div
              key={item.id}
              className="p-3 rounded-xl border border-slate-200 bg-white flex items-center justify-between gap-3 text-xs shadow-2xs"
            >
              <div>
                <div className="flex items-center gap-2">
                  <h4 className="font-bold text-slate-900">{item.name}</h4>
                  <span
                    className={`text-[10px] font-bold px-1.5 py-0.2 rounded ${
                      item.status === 'ACTIVE'
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-amber-100 text-amber-800'
                    }`}
                  >
                    {item.status}
                  </span>
                </div>
                <span className="text-[11px] text-slate-500 block mt-0.5">
                  Last Sync: {item.lastSynced}
                </span>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  onClick={() => togglePause(item.id)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold flex items-center gap-1 transition ${
                    item.status === 'ACTIVE'
                      ? 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                      : 'bg-emerald-50 hover:bg-emerald-100 text-emerald-700'
                  }`}
                  title={item.status === 'ACTIVE' ? 'Pause Sync' : 'Resume Sync'}
                >
                  {item.status === 'ACTIVE' ? (
                    <>
                      <Pause className="w-3 h-3" />
                      <span>Pause</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-3 h-3" />
                      <span>Resume</span>
                    </>
                  )}
                </button>

                <button
                  onClick={() => handleRevoke(item.id, item.name)}
                  className="p-1.5 text-rose-600 hover:bg-rose-50 rounded-lg transition"
                  title="Revoke and Delete Shared Data"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}

          {consentList.length === 0 && (
            <div className="p-4 text-center text-slate-500 text-xs italic">
              All consents revoked. AltScore cannot compute scores without consented data.
            </div>
          )}
        </div>

        <button
          onClick={onClose}
          className="w-full bg-slate-900 hover:bg-slate-800 text-white font-semibold py-2.5 rounded-xl text-xs transition"
        >
          Save & Close
        </button>
      </div>
    </div>
  );
}
