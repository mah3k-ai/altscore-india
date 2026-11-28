import React from 'react';
import { ShieldAlert, AlertTriangle, CheckCircle2, ArrowRightLeft, Activity, UserX, Database, GitBranch } from 'lucide-react';

export default function AnomalyInspector({ persona }) {
  const isAnomaly = persona.anomalyStatus === 'FLAGGED_ANOMALY';

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 text-white flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className={`w-3 h-3 rounded-full ${isAnomaly ? 'bg-rose-500 animate-ping' : 'bg-emerald-400'}`} />
            <h2 className="text-base font-bold tracking-tight text-white">
              ML Fraud & Integrity Layer Inspector
            </h2>
            <span className={`text-[10px] font-bold px-2 py-0.5 rounded border uppercase ${
              isAnomaly ? 'bg-rose-500/20 text-rose-300 border-rose-500/40' : 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
            }`}>
              {persona.anomalyStatus}
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Detects circular transfers (ping-pong gaming), velocity spikes, and KYC mismatches before score release.
          </p>
        </div>

        <div className="bg-slate-800 border border-slate-700 px-3.5 py-2 rounded-xl text-xs flex items-center gap-3">
          <div>
            <span className="text-[10px] text-slate-400 uppercase font-semibold block">Composite Anomaly Score</span>
            <span className={`text-base font-black ${isAnomaly ? 'text-rose-400' : 'text-emerald-400'}`}>
              {(persona.anomalyScore * 100).toFixed(0)}% (Threshold: 20%)
            </span>
          </div>
        </div>
      </div>

      {/* Grid of 3 Core Fraud Detection Engines */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {/* Engine 1: Graph Circular Transfer Detection */}
        <div className={`p-5 rounded-2xl border bg-white shadow-xs ${
          isAnomaly ? 'border-rose-300 ring-2 ring-rose-500/10' : 'border-slate-200'
        }`}>
          <div className="flex items-center justify-between mb-3">
            <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${
              isAnomaly ? 'bg-rose-100 text-rose-700' : 'bg-emerald-100 text-emerald-700'
            }`}>
              <ArrowRightLeft className="w-5 h-5" />
            </div>
            <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
              isAnomaly ? 'bg-rose-100 text-rose-800' : 'bg-emerald-100 text-emerald-800'
            }`}>
              {isAnomaly ? 'CYCLE DETECTED' : 'CLEAN GRAPH'}
            </span>
          </div>

          <h3 className="font-bold text-sm text-slate-900 mb-1">
            Circular Fund Movement (Graph Scan)
          </h3>
          <p className="text-xs text-slate-500 mb-4 leading-relaxed">
            Checks if borrower transfers money between 2 VPAs in a closed loop to fake monthly turnover.
          </p>

          {/* Visual Graph Diagram */}
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 text-center text-xs">
            {isAnomaly ? (
              <div className="space-y-2">
                <div className="flex items-center justify-center gap-2 font-mono text-[11px] text-rose-700 font-bold">
                  <span>Account A (vikram@upi)</span>
                  <span>⇄</span>
                  <span>Account B (friend@upi)</span>
                </div>
                <div className="bg-rose-100 text-rose-900 text-[11px] p-2 rounded-lg font-medium text-left">
                  ⚠️ 14 transfers of exactly ₹12,500 back and forth in 72 hours. 91% cyclic coefficient.
                </div>
              </div>
            ) : (
              <div className="text-slate-600 text-xs py-2 flex items-center justify-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Diverse counterparty graph (48 distinct retail payers)</span>
              </div>
            )}
          </div>
        </div>

        {/* Engine 2: Velocity Spike & Inactivity Burst */}
        <div className={`p-5 rounded-2xl border bg-white shadow-xs ${
          isAnomaly ? 'border-rose-300 ring-2 ring-rose-500/10' : 'border-slate-200'
        }`}>
          <div className="flex items-center justify-between mb-3">
            <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${
              isAnomaly ? 'bg-rose-100 text-rose-700' : 'bg-emerald-100 text-emerald-700'
            }`}>
              <Activity className="w-5 h-5" />
            </div>
            <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
              isAnomaly ? 'bg-rose-100 text-rose-800' : 'bg-emerald-100 text-emerald-800'
            }`}>
              {isAnomaly ? 'VELOCITY SPIKE' : 'ORGANIC VELOCITY'}
            </span>
          </div>

          <h3 className="font-bold text-sm text-slate-900 mb-1">
            Transaction Velocity Z-Score
          </h3>
          <p className="text-xs text-slate-500 mb-4 leading-relaxed">
            Identifies dormant accounts that suddenly surge in transaction volume days before applying.
          </p>

          <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs">
            {isAnomaly ? (
              <div className="space-y-1">
                <div className="flex justify-between">
                  <span className="text-slate-500">Z-Score Deviation:</span>
                  <span className="font-bold text-rose-700">+4.82 (Extreme)</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">11-Month Prior Avg:</span>
                  <span className="font-bold text-slate-700">₹0 / month</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Past 48h Volume:</span>
                  <span className="font-bold text-rose-700">₹1,85,000</span>
                </div>
              </div>
            ) : (
              <div className="space-y-1">
                <div className="flex justify-between">
                  <span className="text-slate-500">Z-Score Deviation:</span>
                  <span className="font-bold text-emerald-700">+0.14 (Normal)</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Inflow Consistency:</span>
                  <span className="font-bold text-slate-700">6+ months steady</span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Engine 3: KYC Identity Fuzzy Matcher */}
        <div className={`p-5 rounded-2xl border bg-white shadow-xs ${
          isAnomaly ? 'border-rose-300 ring-2 ring-rose-500/10' : 'border-slate-200'
        }`}>
          <div className="flex items-center justify-between mb-3">
            <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${
              isAnomaly ? 'bg-rose-100 text-rose-700' : 'bg-emerald-100 text-emerald-700'
            }`}>
              <UserX className="w-5 h-5" />
            </div>
            <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
              isAnomaly ? 'bg-rose-100 text-rose-800' : 'bg-emerald-100 text-emerald-800'
            }`}>
              {isAnomaly ? 'MISMATCH DETECTED' : 'IDENTITY VERIFIED'}
            </span>
          </div>

          <h3 className="font-bold text-sm text-slate-900 mb-1">
            Cross-Source Identity Consistency
          </h3>
          <p className="text-xs text-slate-500 mb-4 leading-relaxed">
            Fuzzy matches Aadhaar e-KYC name against electricity billing name and UPI account owner.
          </p>

          <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs">
            {isAnomaly ? (
              <div className="space-y-1">
                <div className="flex justify-between">
                  <span className="text-slate-500">Aadhaar Name:</span>
                  <span className="font-bold text-slate-800">Vikram Singh</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Discom Bill Name:</span>
                  <span className="font-bold text-rose-700">Ramesh Chandra (Mismatch)</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Fuzzy Match Score:</span>
                  <span className="font-bold text-rose-700">42% (Below 85% min)</span>
                </div>
              </div>
            ) : (
              <div className="space-y-1">
                <div className="flex justify-between">
                  <span className="text-slate-500">Aadhaar Match:</span>
                  <span className="font-bold text-emerald-700">100% Exact</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">UPI / Discom Match:</span>
                  <span className="font-bold text-emerald-700">98% High Confidence</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
