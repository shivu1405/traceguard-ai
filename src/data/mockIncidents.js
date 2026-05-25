export const mockIncidents = [
  {
    id: "incident-1",
    title: "Checkout issues detected",
    subtitle: "Users are unable to complete payments on Zomato Production.",
    service: "Payment Gateway API",
    status: "active",
    severity: "critical",
    startTime: "11:29 AM",
    date: "Today, May 24",
    affectedUsers: "2,480",
    affectedRate: "94.2%",
    apiEndpoint: "/api/v1/payment/charge",
    aiDiagnosis: {
      confidence: 98,
      summary: "A recent deployment (v2.45.1) is causing timeout errors in the Payment Gateway service. This is increasing checkout failures.",
      reason: "The deployment introduced an incorrect read-replica database URL configuration, causing connection pool exhaustion and subsequent 504 Gateway Timeouts during payment token verification.",
      impact: "Checkout completion rate has dropped by 94.2%. Cart purchases remain pending. Users receive 'Transaction Timeout' at payment gateway.",
      probableCause: "Release v2.45.1 - Commit #fa28b1 (Merge pull request #1402: Add transactional database read-replicas)",
    },
    timeline: [
      {
        id: "t1",
        time: "11:24 AM",
        type: "deployment",
        title: "Deployment completed",
        message: "Release v2.45.1 pushed by CI/CD (DevOps team).",
        detail: "Changes included database scaling and replica connection pooling optimizations.",
        icon: "package"
      },
      {
        id: "t2",
        time: "11:27 AM",
        type: "latency",
        title: "Latency spike detected",
        message: "Payment Gateway API average latency increased from 145ms to 8,240ms.",
        detail: "Triggered alert severity: WARNING. Downstream Cart service threads began waiting.",
        icon: "clock"
      },
      {
        id: "t3",
        time: "11:29 AM",
        type: "error",
        title: "Checkout failures surge",
        message: "Checkout errors rose to 94.2% of all cart transactions.",
        detail: "HTTP 504 Gateway Timeout returned from /api/v1/payment/charge.",
        icon: "alert"
      },
      {
        id: "t4",
        time: "11:31 AM",
        type: "ai",
        title: "AI identified probable cause",
        message: "TraceGuard AI localized root cause to connection pool exhaustion on Payment Gateway v2.45.1.",
        detail: "Confidence level: 98%. Recommends immediate rollback to Release v2.45.0.",
        icon: "sparkles"
      }
    ],
    suggestedFixes: [
      {
        id: "fix-1",
        title: "Rollback deployment",
        description: "Revert cluster to stable release v2.45.0 immediately.",
        urgency: "Critical",
        impact: "High (Restores full payment flow)",
        status: "active"
      },
      {
        id: "fix-2",
        title: "Increase timeout limit",
        description: "Temporarily change API gateway proxy timeouts to 30 seconds.",
        urgency: "Medium",
        impact: "Low (Mitigates immediate drops but increases thread locking)",
        status: "disabled"
      },
      {
        id: "fix-3",
        title: "Scale payment containers",
        description: "Double instance count on AWS ECS cluster from 4 to 8 containers.",
        urgency: "Low",
        impact: "Medium (Delays connection starvation but increases infrastructure costs)",
        status: "disabled"
      }
    ],
    analytics: {
      labels: ["11:15", "11:20", "11:25", "11:30", "11:35", "11:40"],
      successRate: [99.5, 99.4, 98.1, 5.8, 5.2, 5.0],
      errorRate: [0.5, 0.6, 1.9, 94.2, 94.8, 95.0],
      latency: [142, 145, 450, 8240, 8450, 8310]
    }
  },
  {
    id: "incident-2",
    title: "Cart API latency slowdown",
    subtitle: "Cart loading speeds degraded during peak lunch hour.",
    service: "Cart API",
    status: "resolved",
    severity: "warning",
    startTime: "01:10 PM",
    date: "Yesterday, May 23",
    affectedUsers: "850",
    affectedRate: "12.4%",
    apiEndpoint: "/api/v1/cart/items",
    aiDiagnosis: {
      confidence: 89,
      summary: "Redis cache memory saturation caused cache eviction, forcing Cart items lookup directly to MongoDB.",
      reason: "Maxmemory setting reached without LRU policy, leading to OOM-like cache state.",
      impact: "Users experienced slow cart updates (average 3.2 seconds page load).",
      probableCause: "Redis instance reached standard 8GB cap.",
    },
    timeline: [
      { id: "t2-1", time: "01:10 PM", type: "warning", title: "Latency threshold crossed", message: "Cart API load exceeded 2,000ms limit." },
      { id: "t2-2", time: "01:15 PM", type: "ai", title: "Cache failure diagnosed", message: "TraceGuard AI detected Redis eviction failures." },
      { id: "t2-3", time: "01:25 PM", type: "resolution", title: "Scale complete", message: "Redis memory limit increased to 16GB. Cache re-warmed." }
    ],
    suggestedFixes: [
      { id: "fix-2-1", title: "Increase Redis memory", description: "Scale cache node size to r6g.large.", urgency: "High", impact: "Resolved", status: "resolved" }
    ],
    analytics: {
      labels: ["01:00", "01:10", "01:20", "01:30", "01:40", "01:50"],
      successRate: [99.8, 99.5, 99.2, 99.7, 99.9, 100],
      errorRate: [0.2, 0.5, 0.8, 0.3, 0.1, 0],
      latency: [110, 1850, 3200, 480, 120, 105]
    }
  },
  {
    id: "incident-3",
    title: "Restaurant loading search failure",
    subtitle: "Search queries returned empty results for specific cuisines.",
    service: "Search API",
    status: "resolved",
    severity: "critical",
    startTime: "09:40 PM",
    date: "May 22, 2026",
    affectedUsers: "4,120",
    affectedRate: "100%",
    apiEndpoint: "/api/v1/restaurants/search",
    aiDiagnosis: {
      confidence: 96,
      summary: "Elasticsearch index shard corruption occurred due to a node restart under heavy ingestion.",
      reason: "Primary shard lost connection during standard replica synchronization.",
      impact: "Search page returned zero restaurants for regional cuisine keywords.",
      probableCause: "Node ES-03 crashed and restarted.",
    },
    timeline: [
      { id: "t3-1", time: "09:40 PM", type: "error", title: "Search returns 0 results", message: "Elasticsearch queries returned HTTP 500 error." },
      { id: "t3-2", time: "09:45 PM", type: "ai", title: "Shard corruption isolated", message: "TraceGuard AI pointed to index 'zomato_restaurants_v3' shard #2 corruption." },
      { id: "t3-3", time: "10:10 PM", type: "resolution", title: "Index recovered", message: "Restored ES shard from snapshot s3://zomato-backups/es-2026-05-22." }
    ],
    suggestedFixes: [
      { id: "fix-3-1", title: "Restore shard", description: "Trigger index recovery from hourly snapshot.", urgency: "Critical", impact: "Resolved", status: "resolved" }
    ],
    analytics: {
      labels: ["21:30", "21:40", "21:50", "22:00", "22:10", "22:20"],
      successRate: [99.9, 10.5, 2.1, 4.5, 98.4, 99.8],
      errorRate: [0.1, 89.5, 97.9, 95.5, 1.6, 0.2],
      latency: [98, 480, 520, 580, 105, 96]
    }
  }
];
