export const mockApis = [
  {
    id: "api-1",
    name: "Payment Gateway API",
    endpoint: "/api/v1/payment/*",
    status: "critical",
    latency: "8,240ms",
    normalLatency: "145ms",
    errorRate: "94.2%",
    normalErrorRate: "0.2%",
    uptime: "99.85%",
    description: "Processes debit, credit, and digital wallet charge requests.",
    history24h: [142, 145, 140, 148, 142, 150, 144, 145, 4200, 8240, 8450, 8310]
  },
  {
    id: "api-2",
    name: "Checkout API",
    endpoint: "/api/v1/checkout/*",
    status: "critical",
    latency: "8,450ms",
    normalLatency: "180ms",
    errorRate: "95.0%",
    normalErrorRate: "0.4%",
    uptime: "99.91%",
    description: "Coordinates shopping cart clearance, delivery options, and payment triggers.",
    history24h: [180, 185, 178, 182, 180, 190, 184, 182, 3800, 8450, 8600, 8500]
  },
  {
    id: "api-3",
    name: "Cart API",
    endpoint: "/api/v1/cart/*",
    status: "healthy",
    latency: "115ms",
    normalLatency: "115ms",
    errorRate: "0.0%",
    normalErrorRate: "0.0%",
    uptime: "99.98%",
    description: "Saves and lists shopping cart items dynamically in real time.",
    history24h: [110, 115, 112, 118, 114, 115, 110, 116, 120, 118, 115, 115]
  },
  {
    id: "api-4",
    name: "Search API",
    endpoint: "/api/v1/restaurants/search",
    status: "healthy",
    latency: "94ms",
    normalLatency: "94ms",
    errorRate: "0.0%",
    normalErrorRate: "0.0%",
    uptime: "99.78%",
    description: "Indexes and queries restaurants based on location, menu items, and filters.",
    history24h: [90, 94, 92, 98, 95, 94, 91, 93, 95, 94, 96, 94]
  },
  {
    id: "api-5",
    name: "Auth Service",
    endpoint: "/api/v1/auth/*",
    status: "healthy",
    latency: "18ms",
    normalLatency: "18ms",
    errorRate: "0.0%",
    normalErrorRate: "0.0%",
    uptime: "99.99%",
    description: "Authenticates users and validates JSON Web Tokens (JWT).",
    history24h: [18, 20, 19, 18, 18, 21, 18, 17, 18, 19, 18, 18]
  }
];
