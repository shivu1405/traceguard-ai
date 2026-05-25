import React from "react";
import { NavLink } from "react-router-dom";
import { useApp } from "../context/AppContext";
import {
  LayoutDashboard,
  AlertOctagon,
  Cpu,
  Sparkles,
  ShieldCheck
} from "lucide-react";

export const Sidebar = () => {
  const { isHealed } = useApp();

  const menuItems = [
    { name: "Overview", path: "/dashboard", icon: LayoutDashboard },
    { name: "Incidents", path: "/incident/incident-1", icon: AlertOctagon, badge: !isHealed ? "1" : null },
    { name: "APIs", path: "/apis", icon: Cpu },
    { name: "AI Assistant", path: "/ai-assistant", icon: Sparkles, glow: true }
  ];

  return (
    <aside className="w-64 h-screen bg-white border-r border-brand-charcoal-border flex flex-col justify-between py-8 shrink-0 sticky top-0">
      {/* Brand Header */}
      <div>
        <div className="px-6 mb-10">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-brand-charcoal text-white flex items-center justify-center font-display font-semibold text-sm shadow-sm select-none">
              TG
            </div>
            <div>
              <span className="font-display font-semibold text-brand-espresso-dark text-base tracking-tight block">TraceGuard AI</span>
              <span className="text-[9px] block text-brand-walnut-light/60 font-sans tracking-widest -mt-0.5 uppercase font-medium">Operations Platform</span>
            </div>
          </div>
        </div>

        {/* Workspace Indicator */}
        <div className="px-4 mb-8 select-none">
          <div className="bg-[#FAF9F7] border border-brand-charcoal-border rounded-2xl p-4 flex items-center justify-between">
            <div>
              <span className="text-[10px] uppercase tracking-widest text-brand-walnut-light/50 block font-sans font-medium">Workspace</span>
              <span className="text-xs font-semibold text-brand-espresso-dark truncate max-w-[120px] block mt-0.5">Zomato Prod</span>
            </div>
            <div className="flex items-center gap-2">
              <span className={`w-1.5 h-1.5 rounded-full block ${isHealed ? "bg-brand-green animate-pulse" : "bg-brand-terracotta animate-ping"}`} />
              <span className={`text-[10px] font-sans font-semibold uppercase tracking-widest ${isHealed ? "text-brand-green" : "text-brand-terracotta"}`}>
                {isHealed ? "Healthy" : "Critical"}
              </span>
            </div>
          </div>
        </div>

        {/* Navigation List */}
        <nav className="px-3 space-y-2">
          {menuItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center justify-between px-4 py-3 rounded-xl text-[13px] font-sans transition-all duration-200 group ${
                  isActive
                    ? "bg-[#FAF9F7] border border-brand-charcoal-border text-brand-espresso-dark font-medium shadow-sm"
                    : "text-brand-charcoal/70 hover:text-brand-espresso-dark hover:bg-brand-cream/40 border border-transparent"
                }`
              }
            >
              <div className="flex items-center gap-3">
                <item.icon className="w-4 h-4 text-inherit" />
                <span>{item.name}</span>
              </div>
              {item.badge && (
                <span className="bg-brand-terracotta/10 text-brand-terracotta text-[10px] font-sans font-semibold px-2 py-0.5 rounded-full border border-brand-terracotta/20">
                  {item.badge}
                </span>
              )}
              {item.glow && !isHealed && (
                <span className="w-1.5 h-1.5 rounded-full bg-brand-amber animate-pulse" />
              )}
            </NavLink>
          ))}
        </nav>
      </div>

      {/* Sidebar Footer */}
      <div className="px-4">
        <div className="bg-[#FAF9F7] border border-brand-charcoal-border rounded-2xl p-4 select-none">
          <div className="flex items-center gap-2 mb-2">
            <ShieldCheck className="w-4 h-4 text-brand-walnut" />
            <span className="text-xs font-semibold text-brand-espresso-dark font-display">System Integrity</span>
          </div>
          <p className="text-[11px] text-[#707073] leading-relaxed font-sans">
            {isHealed ? (
              "All APIs nominal. Connection pooling operating within 15-20ms latency bounds."
            ) : (
              "CRITICAL: Payment Gateway API experiencing 94.2% timeout rate. Recommendation pending action."
            )}
          </p>
        </div>
      </div>
    </aside>
  );
};
export default Sidebar;
