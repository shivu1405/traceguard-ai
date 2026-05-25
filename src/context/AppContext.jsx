import React, { createContext, useContext, useState, useEffect } from "react";
import { mockIncidents } from "../data/mockIncidents";
import { mockLogs, mockHealedLogs } from "../data/mockLogs";
import { mockApis } from "../data/mockApis";
import { getDashboard, getTimeline, getFixes } from "../services/api";

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [incidents, setIncidents] = useState(mockIncidents || []);
  const [logs, setLogs] = useState(mockLogs || []);
  const [apis, setApis] = useState(mockApis || []);
  const [isRollingBack, setIsRollingBack] = useState(false);
  const [isHealed, setIsHealed] = useState(false);
  const [rollbackStep, setRollbackStep] = useState("");
  
  // Dynamic API Status indicators
  const [isLoading, setIsLoading] = useState(true);
  const [isApiFallback, setIsApiFallback] = useState(false);

  // Fetch Live Data on mount
  useEffect(() => {
    const loadLiveData = async () => {
      try {
        setIsLoading(true);
        
        // Concurrent fetches to live API endpoints
        const [dashboardData, timelineData, fixesData] = await Promise.all([
          getDashboard(),
          getTimeline(),
          getFixes()
        ]);

        // 1. Map Live Dashboard details safely with fallbacks
        setIncidents(prev => {
          const safePrev = Array.isArray(prev) ? prev : [];
          return safePrev.map(inc => {
            if (inc.id === "incident-1") {
              const failureRate = dashboardData?.failureRate !== undefined && dashboardData?.failureRate !== null
                ? dashboardData.failureRate 
                : 50;
              const aiConfidence = parseInt(dashboardData?.aiConfidence) || 92;
              const aiExplanation = dashboardData?.aiExplanation || inc?.aiDiagnosis?.summary || "Anomaly detected.";
              const recommendation = dashboardData?.recommendation || inc?.aiDiagnosis?.impact || "Recommended rollback.";

              // Safe timeline mapping
              const rawTimeline = timelineData?.value || [];
              const mappedTimeline = Array.isArray(rawTimeline) 
                ? rawTimeline.map((item, idx) => ({
                    id: `t-live-${idx}`,
                    time: item?.time || "11:24 AM",
                    type: (item?.event || "").toLowerCase().includes("deployment") ? "deployment" : (item?.event || "").toLowerCase().includes("latency") ? "latency" : (item?.event || "").toLowerCase().includes("failure") ? "error" : "ai",
                    title: item?.event || "Operational Event",
                    message: item?.event || "Operational Event",
                    detail: `Telemetry milestone recorded.`,
                    icon: (item?.event || "").toLowerCase().includes("deployment") ? "package" : "clock"
                  }))
                : [];

              // Safe suggested fixes mapping
              const rawFixes = fixesData?.value || [];
              const mappedFixes = Array.isArray(rawFixes)
                ? rawFixes.map((item, idx) => ({
                    id: `fix-live-${idx + 1}`,
                    title: item?.title || "Mitigation check",
                    description: item?.description || "Inspect endpoint anomalies.",
                    urgency: idx === 0 ? "Critical" : idx === 1 ? "Medium" : "Low",
                    impact: idx === 0 ? "High (Reverts deployment)" : "Medium (Alleviates thread locking)",
                    status: "active"
                  }))
                : [];

              return {
                ...inc,
                subtitle: `Users are experiencing timeout issues. (${failureRate}% Failure Rate)`,
                affectedUsers: "2,480",
                affectedRate: `${failureRate}%`,
                aiDiagnosis: {
                  ...inc.aiDiagnosis,
                  confidence: aiConfidence,
                  summary: aiExplanation,
                  impact: recommendation,
                },
                timeline: mappedTimeline.length > 0 ? mappedTimeline : (inc.timeline || []),
                suggestedFixes: mappedFixes.length > 0 ? mappedFixes : (inc.suggestedFixes || []),
                analytics: {
                  ...inc.analytics,
                  errorRate: [0.5, 0.6, 1.9, failureRate, failureRate + 1, failureRate + 1.2],
                  latency: [142, 145, 450, dashboardData?.logs?.[0]?.latency || 2340, dashboardData?.logs?.[1]?.latency || 2400, 2380]
                }
              };
            }
            return inc;
          });
        });

        // 2. Map Live Telemetry Logs Safely
        const rawLogs = dashboardData?.logs;
        if (Array.isArray(rawLogs) && rawLogs.length > 0) {
          setLogs(
            rawLogs.map((log, idx) => ({
              id: `log-live-${log?.id || idx}`,
              timestamp: log?.time || "11:28 AM",
              method: (log?.endpoint || "").toLowerCase().includes("payment") ? "POST" : "GET",
              endpoint: log?.endpoint || "/api/payment",
              status: log?.status || 504,
              statusText: log?.message || (log?.status === 200 ? "OK" : "Gateway Timeout"),
              message: `${log?.message || "Request completed."} - Latency: ${log?.latency || 0}ms`,
              latency: log?.latency || 0,
              service: (log?.endpoint || "").toLowerCase().includes("payment") ? "Payment Gateway" : "Cart API"
            }))
          );
        }

        // 3. Map Live Telemetry Latency back to API monitoring grid safely
        setApis(prev => {
          const safeApis = Array.isArray(prev) ? prev : [];
          return safeApis.map(api => {
            if (api.id === "api-1" || api.id === "api-2") {
              const latestLatency = dashboardData?.logs?.[0]?.latency || 2340;
              const failureRate = dashboardData?.failureRate !== undefined && dashboardData?.failureRate !== null
                ? dashboardData.failureRate 
                : 50;
              return {
                ...api,
                latency: `${latestLatency}ms`,
                errorRate: `${failureRate}%`
              };
            }
            return api;
          });
        });

        setIsApiFallback(false);
      } catch (error) {
        console.warn("Telemetry API backend is currently offline. Gracefully falling back to high-fidelity mock datasets.");
        setIsApiFallback(true);
      } finally {
        setIsLoading(false);
      }
    };

    loadLiveData();
  }, []);

  const triggerRollback = () => {
    if (isRollingBack || isHealed) return;
    setIsRollingBack(true);
    setRollbackStep("Reverting commits to stable release v2.45.0...");

    setTimeout(() => {
      setRollbackStep("Running deployment pipelines: Re-routing database endpoints...");
    }, 1500);

    setTimeout(() => {
      setRollbackStep("Traffic routing normalized. Running diagnostics...");
    }, 3000);

    setTimeout(() => {
      setIsHealed(true);
      setIsRollingBack(false);
      setRollbackStep("");

      // Update incidents - mark active incident as resolved
      setIncidents(prev => {
        const safePrev = Array.isArray(prev) ? prev : [];
        return safePrev.map(inc =>
          inc.id === "incident-1"
            ? {
                ...inc,
                status: "resolved",
                severity: "resolved",
                subtitle: "Checkout issues resolved. Release v2.45.0 is active.",
                analytics: {
                  ...inc.analytics,
                  successRate: [99.5, 99.4, 98.1, 50.0, 50.0, 99.8],
                  errorRate: [0.5, 0.6, 1.9, 50.0, 50.0, 0.2],
                  latency: [142, 145, 450, 2340, 2400, 148]
                },
                suggestedFixes: (inc?.suggestedFixes || []).map(fix =>
                  fix.id === "fix-live-1" || fix.id === "fix-1" ? { ...fix, status: "resolved" } : fix
                )
              }
            : inc
        );
      });

      // Update APIs - restore to healthy
      setApis(prev => {
        const safeApis = Array.isArray(prev) ? prev : [];
        return safeApis.map(api =>
          api.id === "api-1" || api.id === "api-2"
            ? {
                ...api,
                status: "healthy",
                latency: api.normalLatency,
                errorRate: api.normalErrorRate
              }
            : api
        );
      });

      // Prepend healed logs to simulate live logs healing
      setLogs(mockHealedLogs || []);
    }, 4500);
  };

  return (
    <AppContext.Provider
      value={{
        incidents,
        logs,
        apis,
        isRollingBack,
        isHealed,
        rollbackStep,
        isLoading,
        isApiFallback,
        triggerRollback
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);
