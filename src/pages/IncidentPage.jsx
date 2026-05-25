import React from "react";
import { Link } from "react-router-dom";
import { useApp } from "../context/AppContext";
import { motion } from "framer-motion";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer
} from "recharts";
import {
  ArrowLeft,
  Calendar,
  Clock,
  Sparkles,
  GitCommit,
  UserCheck,
  AlertOctagon,
  CheckCircle,
  Database
} from "lucide-react";

export const IncidentPage = () => {
  const { incidents, isHealed } = useApp();
  
  // Grab our primary active/resolved incident defensively
  const safeIncidents = Array.isArray(incidents) ? incidents : [];
  const activeIncident = safeIncidents.find(inc => inc.id === "incident-1") || safeIncidents[0] || {};

  // Reformat Recharts metrics defensively
  const labels = Array.isArray(activeIncident?.analytics?.labels) ? activeIncident.analytics.labels : [];
  const chartData = labels.map((label, idx) => ({
    time: label || "11:15",
    successRate: activeIncident?.analytics?.successRate?.[idx] !== undefined ? activeIncident.analytics.successRate[idx] : 100,
    errorRate: activeIncident?.analytics?.errorRate?.[idx] !== undefined ? activeIncident.analytics.errorRate[idx] : 0,
    latency: activeIncident?.analytics?.latency?.[idx] !== undefined ? activeIncident.analytics.latency[idx] : 140
  }));

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white border border-brand-charcoal-border rounded-xl p-3 shadow font-mono text-[10px] select-none text-brand-espresso-dark">
          <p className="font-semibold text-brand-espresso-dark mb-1.5">Time: {label}</p>
          {payload.map((pld, idx) => (
            <p key={idx} style={{ color: pld.color }} className="flex justify-between gap-6">
              <span className="font-semibold">{pld.name}:</span>
              <strong className="text-brand-espresso-dark">
                {pld.name === "Latency" ? `${pld.value}ms` : `${pld.value}%`}
              </strong>
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="flex items-center gap-3">
        <Link
          to="/dashboard"
          className="p-2 bg-white border border-brand-charcoal-border rounded-xl hover:border-brand-beige-dark transition-all text-brand-walnut/70 hover:text-brand-espresso-dark shrink-0 shadow-sm"
        >
          <ArrowLeft className="w-4 h-4" />
        </Link>
        <div>
          <span className="text-[10px] font-sans tracking-widest text-brand-walnut-light/50 uppercase block font-semibold">Incident Deep-Dive</span>
          <h1 className="text-2xl font-display font-semibold text-brand-espresso-dark tracking-tight -mt-0.5">
            Full Post-Mortem & Telemetry
          </h1>
        </div>
      </div>

      {/* Incident Status Banner */}
      <div className={`p-6 rounded-2xl border flex flex-col md:flex-row justify-between items-start md:items-center gap-4 ${
        isHealed 
          ? "bg-[#F4FAF6] border-[#E2EFE7] text-brand-green" 
          : "bg-[#FFF5F4] border-[#F6E4E2] text-brand-terracotta"
      }`}>
        <div className="flex gap-3">
          {isHealed ? (
            <CheckCircle className="w-5 h-5 text-brand-green shrink-0 mt-0.5" />
          ) : (
            <AlertOctagon className="w-5 h-5 text-brand-terracotta shrink-0 mt-0.5" />
          )}
          <div className="space-y-1">
            <h3 className="text-sm font-semibold text-brand-espresso-dark">
              {isHealed ? "Incident Resolved - Recovery Validated" : "Incident Active - Investigation Required"}
            </h3>
            <p className="text-xs text-brand-charcoal/80 max-w-2xl leading-relaxed">
              {isHealed 
                ? "The incident has been completely mitigated. Checkout endpoints are returning successful 200 HTTP statuses."
                : "Active connection pool exhaustion detected in Payment Gateway. Failure rates exceed acceptable operational levels."
              }
            </p>
          </div>
        </div>
        <div className="flex gap-4 font-sans text-xs text-brand-walnut/50 shrink-0 select-none">
          <div className="flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5" />
            <span>Today, May 24</span>
          </div>
          <div className="flex items-center gap-1">
            <Clock className="w-3.5 h-3.5" />
            <span>Started {activeIncident?.startTime || "11:29 AM"}</span>
          </div>
        </div>
      </div>

      {/* Grid: Charts & Analytical Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recharts Area Analytics */}
        <div className="lg:col-span-2 space-y-8">
          {/* Chart 1: Error Rates */}
          <div className="bg-white border border-brand-charcoal-border rounded-2xl p-8 select-none shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="font-display font-semibold text-brand-espresso-dark text-base">Error Rate Surge</h3>
                <p className="text-xs text-brand-walnut-light/60 font-normal mt-1">Ratio of successful vs timing out checkout requests</p>
              </div>
              <span className="text-xs font-sans text-brand-terracotta bg-brand-terracotta/10 px-3 py-1 rounded-full border border-brand-terracotta/20 font-semibold">
                Critical Threshold: 5%
              </span>
            </div>
            
            <div className="h-60 w-full font-mono text-[10px]">
              {chartData.length > 0 ? (
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                    <defs>
                      <linearGradient id="colorError" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#D96B5C" stopOpacity={0.12}/>
                        <stop offset="95%" stopColor="#D96B5C" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <XAxis dataKey="time" stroke="#D4D4CE" tickLine={false} />
                    <YAxis stroke="#D4D4CE" tickLine={false} unit="%" />
                    <Tooltip content={<CustomTooltip />} />
                    <Area type="monotone" dataKey="errorRate" stroke="#D96B5C" strokeWidth={2} fillOpacity={1} fill="url(#colorError)" name="Error Rate" />
                  </AreaChart>
                </ResponsiveContainer>
              ) : (
                <div className="flex items-center justify-center h-full text-xs font-mono text-brand-walnut/50">
                  Loading metrics chart data...
                </div>
              )}
            </div>
          </div>

          {/* Chart 2: Latency Spikes */}
          <div className="bg-white border border-brand-charcoal-border rounded-2xl p-8 select-none shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="font-display font-semibold text-brand-espresso-dark text-base">Average Request Latency</h3>
                <p className="text-xs text-brand-walnut-light/60 font-normal mt-1">Roundtrip connection delays measured in milliseconds</p>
              </div>
              <span className="text-xs font-sans text-brand-blue-dark bg-brand-blue-light px-3 py-1 rounded-full border border-brand-blue/20 font-semibold">
                Baseline: ~145ms
              </span>
            </div>

            <div className="h-60 w-full font-mono text-[10px]">
              {chartData.length > 0 ? (
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <defs>
                      <linearGradient id="colorLatency" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#8A9AA5" stopOpacity={0.12}/>
                        <stop offset="95%" stopColor="#8A9AA5" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <XAxis dataKey="time" stroke="#D4D4CE" tickLine={false} />
                    <YAxis stroke="#D4D4CE" tickLine={false} unit="ms" />
                    <Tooltip content={<CustomTooltip />} />
                    <Area type="monotone" dataKey="latency" stroke="#8A9AA5" strokeWidth={2} fillOpacity={1} fill="url(#colorLatency)" name="Latency" />
                  </AreaChart>
                </ResponsiveContainer>
              ) : (
                <div className="flex items-center justify-center h-full text-xs font-mono text-brand-walnut/50">
                  Loading latency chart data...
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Analytical Sidebar Breakdown */}
        <div className="space-y-8">
          {/* AI Root Cause Detailed Analysis */}
          <div className="bg-white border border-brand-charcoal-border rounded-2xl p-8 bg-gradient-to-b from-white to-[#FAF9F7]/30 shadow-sm">
            <div className="flex items-center gap-2 mb-4 border-b border-brand-charcoal-border pb-3 select-none">
              <Sparkles className="w-4.5 h-4.5 text-brand-amber animate-pulse" />
              <h3 className="font-display font-semibold text-brand-espresso-dark text-sm">Deep-Root Cause Analysis</h3>
            </div>
            
            <div className="space-y-4 font-sans text-xs select-none">
              <div>
                <span className="text-[10px] uppercase tracking-widest font-medium text-brand-walnut-light/60 block mb-1.5">Trigger Event</span>
                <p className="text-brand-espresso-dark flex items-center gap-1.5">
                  <GitCommit className="w-3.5 h-3.5 text-brand-blue" />
                  <span className="font-medium text-brand-espresso-dark">v2.45.1 Release - Merge #1402</span>
                </p>
              </div>

              <div>
                <span className="text-[10px] uppercase tracking-widest font-medium text-brand-walnut-light/60 block mb-1.5">Identified Bug</span>
                <p className="text-brand-terracotta leading-relaxed bg-[#FFF5F4] border border-[#F6E4E2] p-3.5 rounded-xl font-normal text-xs sm:text-sm">
                  {activeIncident?.aiDiagnosis?.reason || "Config mapping error pointing write operations to transactional read-replicas inside the database clusters, exhausting client connection pools."}
                </p>
              </div>

              <div className="border-t border-brand-charcoal-border pt-4 space-y-2">
                <div className="flex justify-between items-center text-xs text-brand-walnut-light/60">
                  <span>Detection Confidence:</span>
                  <strong className="text-brand-espresso-dark font-medium">{activeIncident?.aiDiagnosis?.confidence || 92}%</strong>
                </div>
                <div className="flex justify-between items-center text-xs text-brand-walnut-light/60">
                  <span>Telemetry Resolution:</span>
                  <strong className="text-brand-espresso-dark font-medium">5 seconds</strong>
                </div>
                <div className="flex justify-between items-center text-xs text-brand-walnut-light/60">
                  <span>Impacted Endpoints:</span>
                  <strong className="text-brand-espresso-dark font-medium">2 services</strong>
                </div>
              </div>
            </div>
          </div>

          {/* Git Code Diff Box (Clean light code block) */}
          <div className="bg-white border border-brand-charcoal-border rounded-2xl p-8 shadow-sm">
            <div className="flex items-center gap-2 mb-4 border-b border-brand-charcoal-border pb-3 select-none">
              <Database className="w-4.5 h-4.5 text-brand-blue" />
              <h3 className="font-display font-semibold text-brand-espresso-dark text-sm">Deployment Diff Snippet</h3>
            </div>

            <div className="bg-[#F7F7F6] border border-[#EBEBE9] rounded-xl p-3.5 font-mono text-[9px] leading-normal text-brand-charcoal select-text">
              <span className="text-brand-walnut-light/40 block mb-1">// server/db/client.js</span>
              <div className="space-y-0.5">
                <p className="text-brand-walnut-light/60">const pool = new ConnectionPool(&#123;</p>
                <p className="text-brand-terracotta bg-[#FFF5F4] px-1 border-l border-brand-terracotta">-   url: process.env.DB_REPLICAS_URL,</p>
                <p className="text-brand-green bg-[#F4FAF6] px-1 border-l border-brand-green">+   url: process.env.DATABASE_MASTER_URL,</p>
                <p className="text-brand-walnut-light/60">    maxConnections: 100,</p>
                <p className="text-brand-walnut-light/60">    timeoutMs: 10000</p>
                <p className="text-brand-walnut-light/60">&#125;);</p>
              </div>
            </div>
            <p className="text-xs text-brand-walnut-light/60 leading-relaxed font-sans mt-4 font-normal select-none">
              Deploy config failed to resolve environment variables. Replacing DB_REPLICAS_URL with primary cluster endpoint resolves lock saturation.
            </p>
          </div>

          {/* Operations Team coordination card */}
          <div className="bg-[#FAF9F7] border border-brand-charcoal-border rounded-2xl p-4 flex items-center justify-between font-sans text-xs select-none">
            <div className="flex items-center gap-2">
              <UserCheck className="w-4 h-4 text-brand-green" />
              <span className="text-brand-espresso-dark font-medium">Incident Lead assigned</span>
            </div>
            <span className="text-brand-walnut-light/60">John Doe (On-Call)</span>
          </div>
        </div>
      </div>
    </div>
  );
};
export default IncidentPage;
