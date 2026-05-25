import React from "react";
import { Outlet, Link } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import { useApp } from "../context/AppContext";
import { ArrowLeft, CheckCircle2, AlertTriangle, ArrowUpRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export const DashboardLayout = () => {
  const { isHealed, isRollingBack, rollbackStep } = useApp();

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-[#F9F9F8] select-none text-[#525254] font-sans">
      {/* Sidebar Navigation */}
      <Sidebar />

      {/* Main Layout Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden relative">
        {/* Dynamic Header Status Bar (Editorial soft corals/sages) */}
        <AnimatePresence mode="wait">
          {!isHealed ? (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "44px", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="bg-[#FFF5F4] border-b border-[#F6E4E2] flex items-center justify-between px-8 text-xs shrink-0 select-none text-brand-terracotta"
            >
              <div className="flex items-center gap-2.5 font-sans font-medium text-[13px]">
                <AlertTriangle className="w-3.5 h-3.5 text-brand-terracotta animate-pulse" />
                <span className="font-semibold tracking-tight">Active Incident: Checkout failures surge on Zomato Production</span>
              </div>
              <span className="bg-brand-terracotta/10 px-2.5 py-0.5 rounded-full text-[10px] uppercase tracking-widest font-sans font-semibold">Critical</span>
            </motion.div>
          ) : (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "44px", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="bg-[#F4FAF6] border-b border-[#E2EFE7] flex items-center justify-between px-8 text-xs shrink-0 select-none text-brand-green"
            >
              <div className="flex items-center gap-2.5 font-sans font-medium text-[13px]">
                <CheckCircle2 className="w-3.5 h-3.5 text-brand-green animate-pulse" />
                <span className="font-semibold tracking-tight">System restored. Release v2.45.0 active. All telemetry nominal.</span>
              </div>
              <span className="bg-[#6B8E7D]/10 px-2.5 py-0.5 rounded-full text-[10px] uppercase tracking-widest font-sans font-semibold">Resolved</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Global Rollback Progress Alert (Breathable off-white box, rounded-2xl) */}
        <AnimatePresence>
          {isRollingBack && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="absolute top-14 left-1/2 -translate-x-1/2 z-50 w-full max-w-md bg-white border border-brand-charcoal-border rounded-2xl p-6 shadow-premium text-center card-glow-orange"
            >
              <div className="flex items-center justify-center gap-3 mb-2 select-none">
                <div className="w-3.5 h-3.5 border-2 border-brand-walnut border-t-transparent rounded-full animate-spin" />
                <span className="text-[13px] font-semibold text-brand-espresso-dark">Triggering Safe Rollback...</span>
              </div>
              <p className="text-[10px] text-brand-walnut/60 font-mono select-none">{rollbackStep}</p>
              <div className="w-full bg-[#FAF9F7] border border-brand-charcoal-border h-2 rounded-full overflow-hidden mt-4">
                <motion.div
                  initial={{ width: "0%" }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 4.5, ease: "linear" }}
                  className="h-full bg-brand-walnut"
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Main Header bar (Art-directed spacious padding) */}
        <header className="h-20 border-b border-brand-charcoal-border bg-white flex items-center justify-between px-8 shrink-0 select-none">
          <div className="flex items-center gap-4">
            <Link
              to="/"
              className="flex items-center gap-2 text-[13px] font-sans font-medium text-brand-walnut/50 hover:text-brand-espresso-dark transition-colors duration-200 group"
            >
              <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-0.5" />
              <span>Console Home</span>
            </Link>
            <div className="w-px h-4 bg-brand-charcoal-border" />
            <div className="flex items-center gap-2">
              <span className="text-[10px] uppercase tracking-widest text-brand-walnut-light/50 font-sans font-medium">Region</span>
              <span className="text-xs font-sans font-medium text-brand-espresso-dark bg-[#FAF9F7] border border-brand-charcoal-border px-2 py-0.5 rounded-lg">ap-south-1</span>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <a 
              href="https://github.com" 
              target="_blank" 
              rel="noreferrer" 
              className="flex items-center gap-1.5 text-[13px] text-brand-walnut/60 hover:text-brand-espresso-dark bg-[#FAF9F7] hover:bg-brand-cream-dark border border-brand-charcoal-border px-3 py-2 rounded-xl transition-all font-sans font-medium"
            >
              <span>GitHub Code</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-brand-cream border border-brand-charcoal-border flex items-center justify-center font-medium text-xs text-brand-espresso-dark shadow-sm">
                JD
              </div>
              <span className="text-[13px] text-brand-espresso-dark font-medium font-sans hidden md:inline">John Doe (DevOps)</span>
            </div>
          </div>
        </header>

        {/* Scrollable Page Body */}
        <main className="flex-1 overflow-y-auto no-scrollbar ambient-bg p-10">
          <Outlet />
        </main>
      </div>
    </div>
  );
};
export default DashboardLayout;
