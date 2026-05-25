import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Sparkles,
  ArrowRight,
  Clock,
  Cpu,
  Terminal,
  Heart
} from "lucide-react";

export const LandingPage = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 100, damping: 15 }
    }
  };

  const featureCards = [
    {
      icon: Clock,
      title: "Real-time Detection",
      desc: "Instantly captures latency deviations and error surges in under 5 seconds."
    },
    {
      icon: Sparkles,
      title: "AI-Powered Explanations",
      desc: "No complex query languages. Receives plain-text human-friendly root cause explanations."
    },
    {
      icon: Terminal,
      title: "Storytelling Timeline",
      desc: "Traces logs, deployments, and metrics in an interactive animated narrative timeline."
    },
    {
      icon: Cpu,
      title: "1-Click Mitigations",
      desc: "Reverts faulty deployments or scales clusters with automated, safe execution scripts."
    }
  ];

  return (
    <div className="min-h-screen bg-brand-cream select-none overflow-x-hidden text-[#525254] font-sans relative antialiased">
      {/* Cinematic Glowing Backgrounds (Softer and warmer cream glow) */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] rounded-full amber-glow pointer-events-none filter blur-3xl opacity-50 -translate-y-1/2" />
      <div className="absolute bottom-10 right-1/4 w-[600px] h-[600px] rounded-full beige-glow pointer-events-none filter blur-3xl opacity-40 translate-y-1/2" />
      
      {/* Decorative Grid Lines */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(140,140,140,0.012)_1px,transparent_1px),linear-gradient(to_bottom,rgba(140,140,140,0.012)_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />

      {/* Landing Navbar */}
      <header className="max-w-7xl mx-auto h-24 px-6 md:px-12 flex items-center justify-between relative z-10 select-none">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-brand-charcoal text-white flex items-center justify-center font-display font-medium text-sm shadow-sm select-none">
            TG
          </div>
          <span className="font-display font-semibold text-brand-espresso-dark text-lg tracking-tight">TraceGuard AI</span>
        </div>
        <div className="flex items-center gap-6">
          <Link
            to="/dashboard"
            className="text-[13px] font-sans font-medium tracking-tight text-brand-walnut/70 hover:text-brand-espresso-dark transition-colors duration-200"
          >
            Launch Console
          </Link>
          <Link
            to="/dashboard"
            className="text-[13px] font-sans font-semibold bg-brand-charcoal text-white px-4 py-2.5 rounded-xl hover:bg-brand-charcoal/90 transition-all duration-200 flex items-center gap-1.5 shadow-sm"
          >
            <span>Live Demo</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 pt-24 pb-20 relative z-10 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="bg-white border border-brand-charcoal-border px-4 py-2 rounded-full flex items-center gap-2 mb-8 shadow-sm"
        >
          <Sparkles className="w-3.5 h-3.5 text-brand-amber animate-pulse" />
          <span className="text-[11px] font-sans tracking-widest text-brand-charcoal/80 uppercase font-semibold">Intelligent API Observability</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-display text-4xl sm:text-5xl md:text-6xl text-brand-espresso-dark font-semibold tracking-tight max-w-4xl leading-[1.12] mb-8"
        >
          Know why your app broke <br />
          <span className="bg-gradient-to-r from-brand-charcoal via-brand-blue-dark to-brand-walnut bg-clip-text text-transparent">
            before users complain.
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-sm sm:text-[15px] md:text-base text-brand-walnut/80 max-w-2xl font-normal leading-relaxed mb-12"
        >
          TraceGuard AI continuously monitors APIs, detects anomalies, explains failures, and helps engineering teams resolve incidents faster.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
        >
          <Link
            to="/dashboard"
            className="w-full sm:w-auto text-[13px] bg-brand-charcoal hover:bg-brand-charcoal/90 text-white font-semibold px-8 py-4 rounded-xl transition-all shadow-sm hover:shadow-md flex items-center justify-center gap-2 group font-sans"
          >
            <span>Launch Dashboard</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
          <a
            href="#features"
            className="w-full sm:w-auto text-[13px] text-brand-espresso-dark bg-white border border-brand-charcoal-border hover:border-brand-beige-dark px-8 py-4 rounded-xl transition-all flex items-center justify-center gap-2 font-sans font-semibold shadow-sm"
          >
            Explore Features
          </a>
        </motion.div>
      </section>

      {/* Floating Dashboard Preview */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 pb-28 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="w-full rounded-2xl border border-brand-charcoal-border bg-white p-4 relative shadow-premium overflow-hidden group card-glow-orange"
        >
          {/* Glass Overlay Dot Controls */}
          <div className="flex items-center justify-between border-b border-brand-charcoal-border pb-3 mb-4 select-none">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-brand-terracotta/40 block" />
              <span className="w-2.5 h-2.5 rounded-full bg-brand-amber/40 block" />
              <span className="w-2.5 h-2.5 rounded-full bg-brand-green/40 block" />
            </div>
            <div className="text-[10px] font-sans tracking-widest uppercase text-brand-walnut/50 font-semibold">
              TraceGuard AI Workspace Console
            </div>
            <div className="w-12" />
          </div>

          {/* Actual Mock Dashboard Layout Preview */}
          <div className="rounded-xl overflow-hidden bg-brand-cream border border-brand-charcoal-border/70 p-6 relative">
            <div className="flex items-start justify-between gap-6 mb-6">
              <div className="space-y-1">
                <span className="text-[10px] font-sans tracking-widest text-brand-terracotta bg-brand-terracotta/10 px-2.5 py-1 rounded font-semibold uppercase">Active Incident</span>
                <h3 className="font-display font-semibold text-lg text-brand-espresso-dark mt-2">Checkout Failures Surge</h3>
                <p className="text-xs text-brand-walnut/60 font-sans">TraceGuard AI Platform • payments API endpoint</p>
              </div>
              <div className="bg-white border border-brand-charcoal-border rounded-xl px-4 py-2.5 text-right font-sans select-none shadow-sm">
                <span className="text-[10px] text-brand-walnut/50 block uppercase tracking-wider font-medium">Confidence</span>
                <span className="text-base font-bold text-brand-amber">98%</span>
              </div>
            </div>

            {/* Simulated Conversational Analysis Box */}
            <div className="bg-white border border-brand-charcoal-border rounded-xl p-4 mb-6 shadow-sm">
              <div className="flex items-center gap-2.5 mb-2.5">
                <div className="w-5 h-5 rounded-full bg-brand-charcoal text-white flex items-center justify-center font-display font-semibold text-[9px]">AI</div>
                <span className="text-xs font-semibold text-brand-espresso-dark font-display">Root Cause Isolated</span>
              </div>
              <p className="text-xs text-brand-charcoal leading-relaxed font-sans">
                "A recent deployment (v2.45.1) is causing timeout errors in the Payment Gateway service. This is increasing checkout failures."
              </p>
            </div>

            {/* Blur Overlay to entice user to click */}
            <div className="absolute inset-0 bg-gradient-to-t from-brand-cream via-transparent to-transparent flex items-end justify-center pb-8 select-none">
              <Link
                to="/dashboard"
                className="bg-brand-charcoal text-white text-[13px] font-semibold uppercase tracking-wider font-sans px-6 py-3.5 rounded-xl hover:bg-brand-charcoal/90 transition-all duration-300 hover:scale-105 shadow-sm"
              >
                <span>Enter Live Interactive Demo</span>
                <ArrowRight className="w-3.5 h-3.5 animate-pulse" />
              </Link>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Features Grid */}
      <section id="features" className="max-w-7xl mx-auto px-6 md:px-12 py-24 border-t border-brand-charcoal-border relative z-10 select-none">
        <div className="text-center max-w-2xl mx-auto mb-20">
          <h2 className="text-3xl font-display font-semibold text-brand-espresso-dark mb-4">
            A cleaner way to understand operations
          </h2>
          <p className="text-sm text-brand-walnut/70 leading-relaxed font-normal">
            We avoid dashboard clutter, charts overloading, and cybersecurity cyberpunk aesthetics. TraceGuard AI feels quiet, intelligent, and soothing when systems experience anomalies.
          </p>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {featureCards.map((card, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              className="bg-white border border-brand-charcoal-border rounded-2xl p-8 glass-panel-hover"
            >
              <div className="w-10 h-10 rounded-xl bg-brand-cream border border-brand-charcoal-border flex items-center justify-center mb-6">
                <card.icon className="w-5 h-5 text-brand-charcoal" />
              </div>
              <h4 className="font-display font-semibold text-brand-espresso-dark text-lg mb-2">{card.title}</h4>
              <p className="text-xs text-brand-charcoal/80 leading-relaxed font-normal">{card.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Interactive AI Explanation Demo Section */}
      <section className="bg-white border-t border-b border-brand-charcoal-border select-none relative overflow-hidden py-24 z-10">
        <div className="max-w-5xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="text-[10px] tracking-widest font-sans text-brand-walnut/50 uppercase block mb-3 font-semibold">Emotional Design</span>
            <h2 className="text-4xl font-display font-semibold text-brand-espresso-dark tracking-tight mb-5">
              The app broke, <br />
              and AI figured out why.
            </h2>
            <p className="text-sm text-brand-charcoal/80 leading-relaxed mb-6 font-normal">
              TraceGuard AI structures incident flows like a storybook. Instead of forcing your teams to open 24 tabs, query logs, trace traceIDs, and reload database graphs, we synthesize the sequence into simple text paragraphs.
            </p>
            <div className="space-y-4">
              <div className="flex gap-3">
                <div className="w-5 h-5 rounded-full bg-brand-green-light border border-brand-green/20 text-brand-green flex items-center justify-center text-xs shrink-0 font-sans">✓</div>
                <div>
                  <h5 className="text-[15px] font-semibold text-brand-espresso-dark font-display">Speeds up Mean Time to Resolution (MTTR)</h5>
                  <p className="text-xs text-[#707073] font-normal mt-1">Saves hours of context switching between metrics and releases.</p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="w-5 h-5 rounded-full bg-brand-green-light border border-brand-green/20 text-brand-green flex items-center justify-center text-xs shrink-0 font-sans">✓</div>
                <div>
                  <h5 className="text-[15px] font-semibold text-brand-espresso-dark font-display">Maintains Calmness</h5>
                  <p className="text-xs text-[#707073] font-normal mt-1">Quiet soft-stone themes reassure operators during high-severity events.</p>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-brand-cream border border-brand-charcoal-border rounded-2xl p-6 shadow-sm relative">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-2 h-2 rounded-full bg-brand-amber animate-pulse" />
              <span className="text-xs font-sans text-brand-walnut/80">TraceGuard Incident #1402</span>
            </div>
            <div className="space-y-3 font-sans text-xs leading-relaxed">
              <div className="p-3 rounded-lg bg-white border border-brand-charcoal-border shadow-sm">
                <span className="text-brand-terracotta font-semibold block mb-1">ANOMALY</span>
                <span className="text-brand-charcoal">API `/api/v1/payment/charge` returned HTTP 504 Timeout rate spike (94.2%).</span>
              </div>
              <div className="p-3 rounded-lg bg-white border border-brand-charcoal-border shadow-sm">
                <span className="text-brand-amber font-semibold block mb-1">AI DIAGNOSIS</span>
                <span className="text-brand-espresso-dark font-medium">"Connection pool starved at DB read-replicas. Recommending rolling back DevOps deploy #1402."</span>
              </div>
              <div className="flex justify-between items-center bg-[#FAF9F7] border border-brand-charcoal-border p-3 rounded-lg">
                <span className="text-brand-charcoal font-medium">Action Recommendation</span>
                <Link to="/dashboard" className="text-[11px] font-sans font-semibold bg-brand-charcoal text-white px-3 py-1.5 rounded transition-all">
                  Rollback Now
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Counter Section */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 py-24 select-none">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <span className="text-3xl sm:text-4xl md:text-5xl font-display font-semibold text-brand-espresso-dark block mb-2">5s</span>
            <span className="text-[10px] text-brand-walnut/60 font-sans uppercase tracking-widest font-semibold">Detection Time</span>
          </div>
          <div>
            <span className="text-3xl sm:text-4xl md:text-5xl font-display font-semibold text-brand-espresso-dark block mb-2">94%</span>
            <span className="text-[10px] text-brand-walnut/60 font-sans uppercase tracking-widest font-semibold">Average MTTR Drop</span>
          </div>
          <div>
            <span className="text-3xl sm:text-4xl md:text-5xl font-display font-semibold text-brand-espresso-dark block mb-2">Zero</span>
            <span className="text-[10px] text-brand-walnut/60 font-sans uppercase tracking-widest font-semibold">Agent Overhead</span>
          </div>
          <div>
            <span className="text-3xl sm:text-4xl md:text-5xl font-display font-semibold text-brand-espresso-dark block mb-2">10k+</span>
            <span className="text-[10px] text-brand-walnut/60 font-sans uppercase tracking-widest font-semibold">Deploys Monitored</span>
          </div>
        </div>
      </section>

      {/* Landing Footer */}
      <footer className="border-t border-brand-charcoal-border py-12 select-none relative z-10 bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded bg-brand-charcoal flex items-center justify-center font-display font-medium text-white text-sm">
              TG
            </div>
            <span className="font-display font-semibold text-brand-espresso-dark text-sm tracking-tight">TraceGuard AI</span>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-brand-walnut/60 font-sans">
            <span>Crafted with</span>
            <Heart className="w-3 h-3 text-brand-terracotta fill-brand-terracotta" />
            <span>for Hackathon MVP</span>
          </div>
          <p className="text-[11px] text-brand-walnut/50 font-sans">
            © 2026 TraceGuard AI, Inc. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};
export default LandingPage;
