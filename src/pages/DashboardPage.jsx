import React from "react";
import { Link } from "react-router-dom";
import { useApp } from "../context/AppContext";
import { motion } from "framer-motion";
import {
  Sparkles,
  ArrowRight,
  TrendingUp,
  Clock,
  Users,
  Terminal as TerminalIcon,
  RotateCcw,
  CheckCircle,
  HelpCircle
} from "lucide-react";

export const DashboardPage = () => {
  const { incidents, logs, isRollingBack, isHealed, isLoading, triggerRollback } = useApp();
  
  // Grab our primary active/resolved incident defensively
  const safeIncidents = Array.isArray(incidents) ? incidents : [];
  const activeIncident = safeIncidents.find(inc => inc.id === "incident-1") || safeIncidents[0] || {};

  const timelineIcons = {
    deployment: "📦",
    latency: "⚡",
    error: "🚨",
    ai: "✨"
  };

  // Shimmer Loader Screen matching the Pinterest visual layout exactly
  if (isLoading) {
    return (
      <div className="space-y-8 select-none">
        {/* Shimmer 1: Top incident card skeleton */}
        <div className="bg-white border border-brand-charcoal-border rounded-2xl p-8 animate-pulse flex flex-col md:flex-row justify-between items-start md:items-center gap-6 shadow-sm">
          <div className="space-y-3 flex-1">
            <div className="h-4 bg-[#FAF9F7] rounded w-24" />
            <div className="h-6 bg-[#FAF9F7] rounded w-1/2" />
            <div className="h-4 bg-[#FAF9F7] rounded w-2/3" />
            <div className="flex gap-4 pt-2">
              <div className="h-7 bg-[#FAF9F7] rounded-xl w-32" />
              <div className="h-7 bg-[#FAF9F7] rounded-xl w-32" />
            </div>
          </div>
          <div className="h-10 bg-[#FAF9F7] rounded-xl w-32 shrink-0 self-end md:self-auto" />
        </div>

        {/* Shimmer Grid: AI Explanation & Suggested Fixes */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 bg-white border border-brand-charcoal-border rounded-2xl p-8 animate-pulse space-y-6 shadow-sm">
            <div className="flex items-center justify-between border-b border-brand-charcoal-border pb-4">
              <div className="h-5 bg-[#FAF9F7] rounded w-40" />
              <div className="h-8 bg-[#FAF9F7] rounded-xl w-20" />
            </div>
            <div className="space-y-3">
              <div className="h-4 bg-[#FAF9F7] rounded w-full" />
              <div className="h-4 bg-[#FAF9F7] rounded w-11/12" />
              <div className="h-4 bg-[#FAF9F7] rounded w-4/5" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
              <div className="h-16 bg-[#FAF9F7] rounded-xl" />
              <div className="h-16 bg-[#FAF9F7] rounded-xl" />
            </div>
          </div>

          <div className="bg-white border border-brand-charcoal-border rounded-2xl p-8 animate-pulse space-y-6 shadow-sm">
            <div className="border-b border-brand-charcoal-border pb-4">
              <div className="h-5 bg-[#FAF9F7] rounded w-36" />
              <div className="h-3 bg-[#FAF9F7] rounded w-24 mt-1" />
            </div>
            <div className="space-y-4">
              <div className="h-20 bg-[#FAF9F7] rounded-xl" />
              <div className="h-20 bg-[#FAF9F7] rounded-xl" />
            </div>
          </div>
        </div>

        {/* Shimmer Grid: Timeline & Logs */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="bg-white border border-brand-charcoal-border rounded-2xl p-8 animate-pulse space-y-6 shadow-sm">
            <div className="border-b border-brand-charcoal-border pb-4">
              <div className="h-5 bg-[#FAF9F7] rounded w-44" />
            </div>
            <div className="space-y-4 pl-4">
              <div className="h-12 bg-[#FAF9F7] rounded-xl" />
              <div className="h-12 bg-[#FAF9F7] rounded-xl" />
              <div className="h-12 bg-[#FAF9F7] rounded-xl" />
            </div>
          </div>

          <div className="lg:col-span-2 bg-white border border-brand-charcoal-border rounded-2xl p-8 animate-pulse flex flex-col justify-between h-[480px] shadow-sm">
            <div className="border-b border-brand-charcoal-border pb-4">
              <div className="h-5 bg-[#FAF9F7] rounded w-32" />
            </div>
            <div className="bg-[#FAF9F6] border border-[#EBEBE9] rounded-2xl p-5 flex-1 mt-4 space-y-3">
              <div className="h-8 bg-white rounded-xl" />
              <div className="h-8 bg-white rounded-xl" />
              <div className="h-8 bg-white rounded-xl" />
              <div className="h-8 bg-white rounded-xl" />
            </div>
          </div>
        </div>

        {/* Subtle, highly premium connection indicator */}
        <div className="flex items-center justify-center gap-2 text-xs font-sans text-brand-walnut/50 pt-2 select-none">
          <span className="w-1.5 h-1.5 rounded-full bg-brand-walnut/40 animate-ping" />
          <span>Connecting to live telemetry...</span>
        </div>
      </div>
    );
  }

  const safeTimeline = Array.isArray(activeIncident?.timeline) ? activeIncident.timeline : [];
  const safeFixes = Array.isArray(activeIncident?.suggestedFixes) ? activeIncident.suggestedFixes : [];
  const safeLogs = Array.isArray(logs) ? logs : [];

  return (
    <div className="space-y-8">
      {/* 1. TOP INCIDENT CARD */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className={`bg-white border border-brand-charcoal-border border-l-4 rounded-2xl p-8 relative overflow-hidden flex flex-col md:flex-row justify-between items-start md:items-center gap-6 ${
          isHealed 
            ? "border-l-brand-green bg-gradient-to-r from-white to-[#F4FAF6] card-glow-green" 
            : "border-l-brand-terracotta bg-gradient-to-r from-white to-[#FFF5F4] card-glow-red"
        }`}
      >
        <div className="space-y-2.5 max-w-2xl">
          <div className="flex items-center gap-3">
            <span className={`text-[10px] font-sans tracking-widest uppercase px-3 py-1 rounded-full font-semibold ${
              isHealed 
                ? "bg-[#6B8E7D]/10 text-brand-green" 
                : "bg-brand-terracotta/10 text-brand-terracotta"
            }`}>
              {isHealed ? "RESOLVED" : "CRITICAL INCIDENT"}
            </span>
            <span className="text-xs text-brand-walnut-light/60 font-sans flex items-center gap-1 select-none">
              <Clock className="w-3.5 h-3.5" />
              Started {activeIncident?.startTime || "11:29 AM"} ({activeIncident?.date || "Today"})
            </span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-display font-semibold text-brand-espresso-dark tracking-tight leading-snug">
            {isHealed ? "Checkout failures resolved" : activeIncident?.title || "Checkout issues detected"}
          </h2>
          <p className="text-sm sm:text-[15px] text-brand-walnut/80 leading-relaxed font-normal">
            {isHealed ? "Zomato Production payments API is fully healthy after rollback mitigation." : activeIncident?.subtitle || "Users are unable to complete payments."}
          </p>

          <div className="flex flex-wrap gap-4 pt-3 font-sans text-sm text-brand-walnut-light/60 select-none">
            <div className="flex items-center gap-2 bg-[#FAF9F7] px-3.5 py-2 rounded-xl border border-brand-charcoal-border shadow-sm">
              <Users className="w-3.5 h-3.5 text-brand-walnut-light" />
              <span>Affected Customers: <strong className="text-brand-espresso-dark font-medium">{isHealed ? "0" : activeIncident?.affectedUsers || "0"}</strong></span>
            </div>
            <div className="flex items-center gap-2 bg-[#FAF9F7] px-3.5 py-2 rounded-xl border border-brand-charcoal-border shadow-sm">
              <TrendingUp className="w-3.5 h-3.5 text-brand-terracotta" />
              <span>Failure Rate: <strong className="text-brand-espresso-dark font-medium">{isHealed ? "0.0%" : activeIncident?.affectedRate || "0%"}</strong></span>
            </div>
          </div>
        </div>

        <div className="shrink-0 flex items-center gap-3 w-full md:w-auto mt-4 md:mt-0 justify-end">
          <Link
            to="/incident/incident-1"
            className="w-full md:w-auto text-[13px] font-sans font-medium border border-brand-charcoal-border text-brand-espresso-dark bg-white hover:bg-[#FAF9F7] px-5 py-3.5 rounded-xl transition-all text-center flex items-center justify-center gap-2 group shadow-sm"
          >
            <span>View Full Incident</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </motion.div>

      {/* Grid: AI Explanation & Suggested Fixes */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* 2. AI DIAGNOSIS CARD */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="lg:col-span-2 bg-white border border-brand-charcoal-border rounded-2xl p-8 flex flex-col justify-between relative overflow-hidden bg-gradient-to-tr from-white to-[#FAF9F7]/30 shadow-sm"
        >
          {/* Ambient Glows */}
          <div className="absolute top-0 right-0 w-32 h-32 rounded-full amber-glow pointer-events-none opacity-40 filter blur-xl" />
          
          <div>
            <div className="flex items-center justify-between border-b border-brand-charcoal-border pb-5 mb-5 select-none">
              <div className="flex items-center gap-2.5">
                <Sparkles className="w-4.5 h-4.5 text-brand-amber animate-pulse" />
                <h3 className="font-display font-semibold text-brand-espresso-dark text-base">TraceGuard AI Diagnosis</h3>
              </div>
              <div className="bg-[#FAF9F7] border border-brand-charcoal-border px-3 py-1.5 rounded-xl text-right font-sans shadow-sm">
                <span className="text-[10px] tracking-widest text-brand-walnut-light/50 block uppercase font-semibold">Confidence</span>
                <span className="text-sm font-semibold text-brand-amber">{activeIncident?.aiDiagnosis?.confidence || 92}% Match</span>
              </div>
            </div>

            <div className="space-y-5">
              <p className="text-sm text-brand-espresso-dark leading-relaxed font-sans font-normal">
                {isHealed ? (
                  "The root cause has been mitigated. The connection pool issue in the Payment Gateway database cluster was resolved when we reverted commit #fa28b1 (Release v2.45.1) back to v2.45.0. Connections have dropped to average healthy baselines, and transaction latency has returned to normal."
                ) : (
                  activeIncident?.aiDiagnosis?.summary ? `"${activeIncident.aiDiagnosis.summary}"` : "Awaiting AI telemetry compilation..."
                )}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-3 font-sans text-xs select-none">
                <div className="p-4 bg-[#FAF9F7]/70 rounded-xl border border-brand-charcoal-border shadow-sm">
                  <span className="text-[10px] tracking-widest uppercase font-medium text-brand-walnut-light/60 block mb-1.5">Probably Cause</span>
                  <span className="text-sm text-brand-espresso-dark font-normal break-all">
                    {isHealed 
                      ? "None (Restored to v2.45.0)" 
                      : activeIncident?.aiDiagnosis?.probableCause || "Release v2.45.1 Configuration mapping"}
                  </span>
                </div>
                <div className="p-4 bg-[#FAF9F7]/70 rounded-xl border border-brand-charcoal-border shadow-sm">
                  <span className="text-[10px] tracking-widest uppercase font-medium text-brand-walnut-light/60 block mb-1.5">Impact Scope</span>
                  <span className="text-sm text-brand-espresso-dark font-normal leading-relaxed">
                    {isHealed 
                      ? "0 API endpoints failing" 
                      : activeIncident?.aiDiagnosis?.impact || "Checkout completion drops"}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-brand-charcoal-border pt-5 mt-8 flex items-center justify-between text-xs font-sans text-brand-walnut/50 select-none">
            <span>TraceGuard AI Inference Engine</span>
            <div className="flex items-center gap-1 cursor-help hover:text-brand-espresso-dark transition-colors duration-200">
              <span>Why this diagnosis?</span>
              <HelpCircle className="w-3.5 h-3.5" />
            </div>
          </div>
        </motion.div>

        {/* 3. SUGGESTED FIXES PANEL */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="bg-white border border-brand-charcoal-border rounded-2xl p-8 flex flex-col justify-between shadow-sm"
        >
          <div>
            <div className="border-b border-brand-charcoal-border pb-5 mb-5 select-none">
              <h3 className="font-display font-semibold text-brand-espresso-dark text-base">Suggested Fixes</h3>
              <p className="text-xs text-brand-walnut/50 font-normal mt-1">Instant AI-compiled playbooks</p>
            </div>

            <div className="space-y-4">
              {safeFixes.map((fix) => {
                const isRollbackButton = fix?.id === "fix-live-1" || fix?.id === "fix-1";
                const isResolved = fix?.status === "resolved";

                return (
                  <div
                    key={fix?.id || Math.random()}
                    className={`p-4 rounded-xl border flex flex-col justify-between gap-3 shadow-sm ${
                      isResolved
                        ? "bg-[#F4FAF6] border-[#E2EFE7]"
                        : "bg-[#FAF9F7]/70 border-brand-charcoal-border"
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between mb-1.5 select-none">
                        <h4 className="text-[13px] font-semibold text-brand-espresso-dark">{fix?.title || "Mitigation action"}</h4>
                        <span className={`text-[10px] font-sans uppercase tracking-wider px-2.5 py-0.5 rounded-full font-semibold ${
                          isResolved
                            ? "bg-[#6B8E7D]/10 text-brand-green"
                            : fix?.urgency === "Critical"
                            ? "bg-brand-terracotta/10 text-brand-terracotta animate-pulse"
                            : "bg-[#EEEEEC] text-brand-walnut-light/60"
                        }`}>
                          {isResolved ? "Completed" : fix?.urgency || "Active"}
                        </span>
                      </div>
                      <p className="text-xs text-[#525254] leading-relaxed font-normal">{fix?.description || "Run checks."}</p>
                    </div>

                    {isRollbackButton && !isResolved && (
                      <button
                        onClick={triggerRollback}
                        disabled={isRollingBack}
                        className={`w-full text-[13px] font-semibold font-sans px-3 py-2.5 rounded-xl transition-all duration-300 flex items-center justify-center gap-1.5 shadow-sm border border-brand-charcoal ${
                          isRollingBack
                            ? "bg-white text-brand-walnut/40 border border-brand-charcoal-border cursor-not-allowed"
                            : "bg-brand-charcoal hover:bg-brand-charcoal/90 text-white"
                        }`}
                      >
                        {isRollingBack ? (
                          <>
                            <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                            <span>Rolling Back...</span>
                          </>
                        ) : (
                          <>
                            <RotateCcw className="w-3.5 h-3.5" />
                            <span>Trigger Rollback (1-Click)</span>
                          </>
                        )}
                      </button>
                    )}

                    {isResolved && (
                      <div className="flex items-center gap-1.5 text-xs font-sans font-semibold text-brand-green select-none">
                        <CheckCircle className="w-3.5 h-3.5 animate-bounce" />
                        <span>Reverted cleanly. Telemetry nominal.</span>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="text-[10px] text-brand-walnut-light/50 font-sans tracking-widest uppercase text-center mt-6 select-none font-semibold">
            TraceGuard Security Sandbox Active
          </div>
        </motion.div>
      </div>

      {/* Grid: Timeline & Logs */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* 4. TIMELINE SECTION */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.3 }}
          className="bg-white border border-brand-charcoal-border rounded-2xl p-8 shadow-sm"
        >
          <div className="border-b border-brand-charcoal-border pb-5 mb-6 select-none">
            <h3 className="font-display font-semibold text-brand-espresso-dark text-base">Incident Timeline</h3>
            <p className="text-xs text-brand-walnut/60 font-normal mt-1">Sequence of events leading to failure</p>
          </div>

          <div className="relative pl-6 space-y-6 select-none before:absolute before:left-2 before:top-2 before:bottom-2 before:w-0.5 before:bg-brand-charcoal-border">
            {safeTimeline.map((item, index) => (
              <div key={item?.id || index} className="relative">
                <span className="absolute -left-7 top-0.5 w-4.5 h-4.5 rounded-full bg-white border border-brand-charcoal-border flex items-center justify-center text-[10px] shadow-sm select-none">
                  {timelineIcons[item?.type] || "•"}
                </span>
                <div className="space-y-1">
                  <div className="flex items-center justify-between">
                    <h4 className="text-[13px] font-semibold text-brand-espresso-dark">{item?.title || "Operational Event"}</h4>
                    <span className="text-xs font-sans text-brand-walnut/40">{item?.time || "11:24 AM"}</span>
                  </div>
                  <p className="text-xs text-brand-charcoal/80 leading-relaxed font-normal">{item?.message || "Event recorded."}</p>
                  <p className="text-xs text-brand-walnut/40 font-mono leading-relaxed">{item?.detail || "Logged."}</p>
                </div>
              </div>
            ))}

            {isHealed && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="relative"
              >
                <span className="absolute -left-7 top-0.5 w-4.5 h-4.5 rounded-full bg-[#F4FAF6] border border-[#6B8E7D]/20 flex items-center justify-center text-[10px] shadow-sm">
                  ✨
                </span>
                <div className="space-y-1">
                  <div className="flex items-center justify-between">
                    <h4 className="text-[13px] font-semibold text-brand-green font-display">System Healed Successfully</h4>
                    <span className="text-xs font-sans text-brand-walnut/40">11:34 AM</span>
                  </div>
                  <p className="text-xs text-brand-charcoal/80 leading-relaxed font-normal">Rollback execution finished cleanly. Transaction rates stabilized.</p>
                  <p className="text-xs text-brand-walnut/40 font-mono leading-relaxed">Latency: 145ms avg. Error rate: 0.0%.</p>
                </div>
              </motion.div>
            )}
          </div>
        </motion.div>

        {/* 5. LOGS SECTION */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.4 }}
          className="lg:col-span-2 bg-white border border-brand-charcoal-border rounded-2xl p-8 flex flex-col justify-between h-[480px] shadow-sm"
        >
          <div className="border-b border-brand-charcoal-border pb-5 mb-4 flex items-center justify-between select-none">
            <div>
              <h3 className="font-display font-semibold text-brand-espresso-dark text-base">Live Logs</h3>
              <p className="text-xs text-brand-walnut/60 font-normal mt-1">Real-time payment gateway request telemetry</p>
            </div>
            <div className="flex items-center gap-1.5 text-xs text-brand-walnut/50 font-sans font-semibold tracking-wider">
              <TerminalIcon className="w-3.5 h-3.5 text-brand-walnut/60" />
              <span>STDOUT STREAM</span>
            </div>
          </div>

          {/* Simple scrollable terminal interface */}
          <div className="flex-1 min-h-0 bg-[#F7F7F6] border border-[#EBEBE9] rounded-2xl p-5 font-mono text-[11px] overflow-y-auto space-y-2.5 select-text no-scrollbar shadow-inner text-brand-charcoal">
            {safeLogs.map((log, idx) => {
              const isError = log?.status >= 500;
              const statusColor = isError ? "text-brand-terracotta font-bold" : "text-brand-green font-bold";
              const methodBg = log?.method === "POST" ? "bg-[#EEEEEC] border-brand-charcoal-border text-brand-walnut" : "bg-white text-brand-charcoal/70";

              return (
                <div key={log?.id || idx} className="p-2.5 bg-white rounded-xl border border-brand-charcoal-border/70 hover:bg-[#F2EFE8] hover:border-brand-beige-dark transition-all flex items-start gap-3 shadow-sm">
                  <span className="text-brand-walnut/40 shrink-0 select-none">{log?.timestamp || "11:28 AM"}</span>
                  <span className={`px-1.5 py-0.5 rounded border text-[9px] font-bold tracking-wider shrink-0 select-none ${methodBg}`}>{log?.method || "GET"}</span>
                  <span className="text-brand-espresso-dark font-medium shrink-0">{log?.endpoint || "/api/payment"}</span>
                  <span className={`font-bold shrink-0 select-none ${statusColor}`}>{log?.status || 200} {log?.statusText || "OK"}</span>
                  <span className="text-brand-walnut/50 shrink-0 font-light select-none">({log?.latency || 0}ms)</span>
                  <span className="text-brand-charcoal/85 truncate flex-1 min-w-[200px]">{log?.message || "Completed."}</span>
                </div>
              );
            })}
            <div className="flex items-center gap-1 text-brand-walnut/30 select-none pt-1">
              <span className="w-1.5 h-3 bg-brand-walnut/50 inline-block terminal-cursor" />
              <span>Listening on standard socket ap-south-1.zomato.payment...</span>
            </div>
          </div>

          <div className="text-[9px] text-brand-walnut/40 font-mono pt-3 border-t border-brand-charcoal-border/40 mt-3 select-none text-right font-semibold">
            Lines displayed: {safeLogs.length} | Socket: Active Connected
          </div>
        </motion.div>
      </div>
    </div>
  );
};
export default DashboardPage;
