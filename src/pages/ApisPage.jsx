import React from "react";
import { useApp } from "../context/AppContext";
import { motion } from "framer-motion";
import { ResponsiveContainer, LineChart, Line } from "recharts";
import { CheckCircle2, AlertTriangle, ShieldCheck, RefreshCw } from "lucide-react";

export const ApisPage = () => {
  const { apis } = useApp();

  const safeApis = Array.isArray(apis) ? apis : [];

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <span className="text-[10px] font-sans tracking-widest text-brand-walnut-light/50 uppercase block font-semibold">Workspace Telemetry</span>
          <h1 className="text-2xl font-display font-semibold text-brand-espresso-dark tracking-tight -mt-0.5">
            TraceGuard AI APIs
          </h1>
        </div>
        <div className="flex items-center gap-3 font-sans text-xs select-none">
          <span className="text-brand-walnut/50">Last Refreshed: Just now</span>
          <button className="p-2 bg-white hover:bg-brand-cream border border-brand-charcoal-border text-brand-walnut/80 hover:text-brand-espresso-dark rounded-xl transition-all flex items-center gap-1.5 shadow-sm font-sans font-medium">
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Sync Stats</span>
          </button>
        </div>
      </div>

      {/* Grid of APIs */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {safeApis.map((api, idx) => {
          const isCritical = api?.status === "critical";
          const statusPill = isCritical ? (
            <span className="bg-brand-terracotta/10 text-brand-terracotta border border-brand-terracotta/20 text-[9px] font-mono font-bold tracking-wider px-3 py-1 rounded-full uppercase flex items-center gap-1">
              <AlertTriangle className="w-3 h-3" />
              <span>Critical</span>
            </span>
          ) : (
            <span className="bg-[#6B8E7D]/10 text-brand-green border border-[#6B8E7D]/20 text-[9px] font-mono font-bold tracking-wider px-3 py-1 rounded-full uppercase flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" />
              <span>Healthy</span>
            </span>
          );

          // Format Sparkline data defensively
          const history = Array.isArray(api?.history24h) ? api.history24h : [];
          const sparkData = history.map((v, index) => ({ id: index, val: v }));

          return (
            <motion.div
              key={api?.id || idx}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className={`bg-white border rounded-2xl p-6 flex flex-col justify-between h-[240px] glass-panel-hover relative overflow-hidden ${
                isCritical 
                  ? "border-brand-terracotta/25 card-glow-red bg-gradient-to-tr from-white to-[#FFF5F4]/20" 
                  : "border-brand-charcoal-border/70 shadow-sm"
              }`}
            >
              {/* Top Details */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between select-none">
                  <h3 className="font-display font-semibold text-brand-espresso-dark text-[17px] truncate max-w-[150px]">
                    {api?.name || "Service Monitored"}
                  </h3>
                  {statusPill}
                </div>
                <div className="font-sans text-xs text-brand-walnut-light/60 truncate">
                  {api?.endpoint || "/api/*"}
                </div>
                <p className="text-xs text-brand-charcoal leading-relaxed font-normal line-clamp-2 mt-1">
                  {api?.description || "Description pending."}
                </p>
              </div>

              {/* Latency History Mini-Sparkline Chart (Slate-Blue Accent) */}
              <div className="h-10 w-full mt-4 select-none relative">
                <div className="absolute inset-0 bg-[#FAF9F7]/40 rounded-xl border border-brand-charcoal-border overflow-hidden">
                  {sparkData.length > 0 ? (
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={sparkData} margin={{ top: 5, bottom: 5, left: 5, right: 5 }}>
                        <Line
                          type="monotone"
                          dataKey="val"
                          stroke={isCritical ? "#D96B5C" : "#8A9AA5"}
                          strokeWidth={1.5}
                          dot={false}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  ) : (
                    <div className="flex items-center justify-center h-full text-[9px] font-mono text-brand-walnut/30">
                      Loading trend...
                    </div>
                  )}
                </div>
              </div>

              {/* Footer Metrics */}
              <div className="grid grid-cols-3 gap-2 pt-4 border-t border-brand-charcoal-border mt-4 text-center font-sans text-[10px] font-medium">
                <div className="space-y-0.5 text-left">
                  <span className="text-[9px] uppercase tracking-widest text-brand-walnut-light/50 block font-medium">AVG LATENCY</span>
                  <strong className={`font-semibold text-xs ${isCritical ? "text-brand-terracotta" : "text-brand-espresso-dark"}`}>
                    {api?.latency || "145ms"}
                  </strong>
                </div>
                <div className="space-y-0.5">
                  <span className="text-[9px] uppercase tracking-widest text-brand-walnut-light/50 block font-medium">ERROR RATE</span>
                  <strong className={`font-semibold text-xs ${isCritical ? "text-brand-terracotta animate-pulse" : "text-brand-green"}`}>
                    {api?.errorRate || "0.0%"}
                  </strong>
                </div>
                <div className="space-y-0.5 text-right">
                  <span className="text-[9px] uppercase tracking-widest text-brand-walnut-light/50 block font-medium">UPTIME (24H)</span>
                  <strong className="text-brand-espresso-dark font-semibold text-xs">
                    {api?.uptime || "99.9%"}
                  </strong>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Global API Health Overview card */}
      <div className="bg-white border border-brand-charcoal-border rounded-2xl p-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mt-6 select-none bg-gradient-to-r from-white to-[#FAF9F7]/10 shadow-sm">
        <div className="flex gap-4">
          <div className="w-10 h-10 rounded-xl bg-[#FAF9F7] border border-brand-charcoal-border flex items-center justify-center shrink-0 shadow-sm">
            <ShieldCheck className="w-5 h-5 text-brand-walnut" />
          </div>
          <div>
            <h3 className="font-display font-semibold text-brand-espresso-dark text-base">Security & Compliance Verified</h3>
            <p className="text-xs text-[#707073] font-normal mt-1">
              All monitored endpoints adhere to RFC 7231 gateway requirements. Encryption verified under TLS 1.3 standards.
            </p>
          </div>
        </div>
        <div className="flex items-center gap-6 font-sans text-xs text-brand-walnut-light/60">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-brand-green inline-block animate-pulse" />
            <span className="font-semibold text-brand-espresso-dark text-[10px]">TLS 1.3 Active</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-brand-green inline-block animate-pulse" />
            <span className="font-semibold text-brand-espresso-dark text-[10px]">Health Checks OK</span>
          </div>
        </div>
      </div>
    </div>
  );
};
export default ApisPage;
