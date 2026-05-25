export const mockLogs = [
  {
    id: "log-1",
    timestamp: "11:31:04 AM",
    method: "POST",
    endpoint: "/api/v1/payment/charge",
    status: 504,
    statusText: "Gateway Timeout",
    message: "DB connection pool exhausted. Failed to acquire connection in 10000ms. Replica URL: db-replica.zomato.prod:5432",
    latency: 10014,
    service: "Payment Gateway"
  },
  {
    id: "log-2",
    timestamp: "11:30:58 AM",
    method: "POST",
    endpoint: "/api/v1/payment/charge",
    status: 504,
    statusText: "Gateway Timeout",
    message: "DB connection pool exhausted. Failed to acquire connection in 10000ms. Replica URL: db-replica.zomato.prod:5432",
    latency: 10005,
    service: "Payment Gateway"
  },
  {
    id: "log-3",
    timestamp: "11:30:45 AM",
    method: "GET",
    endpoint: "/api/v1/cart/items",
    status: 200,
    statusText: "OK",
    message: "Fetched 4 items for user_98241",
    latency: 124,
    service: "Cart API"
  },
  {
    id: "log-4",
    timestamp: "11:30:30 AM",
    method: "POST",
    endpoint: "/api/v1/payment/charge",
    status: 504,
    statusText: "Gateway Timeout",
    message: "DB connection pool exhausted. Failed to acquire connection in 10000ms. Replica URL: db-replica.zomato.prod:5432",
    latency: 10012,
    service: "Payment Gateway"
  },
  {
    id: "log-5",
    timestamp: "11:30:15 AM",
    method: "POST",
    endpoint: "/api/v1/checkout/complete",
    status: 500,
    statusText: "Internal Server Error",
    message: "Downstream service /api/v1/payment/charge timed out.",
    latency: 10240,
    service: "Checkout API"
  },
  {
    id: "log-6",
    timestamp: "11:29:55 AM",
    method: "POST",
    endpoint: "/api/v1/payment/charge",
    status: 504,
    statusText: "Gateway Timeout",
    message: "DB connection pool exhausted. Failed to acquire connection in 10000ms. Replica URL: db-replica.zomato.prod:5432",
    latency: 10002,
    service: "Payment Gateway"
  },
  {
    id: "log-7",
    timestamp: "11:29:40 AM",
    method: "GET",
    endpoint: "/api/v1/restaurants/recommendations",
    status: 200,
    statusText: "OK",
    message: "Loaded 25 custom recommendations for user_98241",
    latency: 84,
    service: "Search API"
  },
  {
    id: "log-8",
    timestamp: "11:29:12 AM",
    method: "POST",
    endpoint: "/api/v1/payment/charge",
    status: 504,
    statusText: "Gateway Timeout",
    message: "DB connection pool exhausted. Failed to acquire connection in 10000ms. Replica URL: db-replica.zomato.prod:5432",
    latency: 10008,
    service: "Payment Gateway"
  },
  {
    id: "log-9",
    timestamp: "11:28:50 AM",
    method: "POST",
    endpoint: "/api/v1/auth/verify-session",
    status: 200,
    statusText: "OK",
    message: "Session token validated successfully",
    latency: 18,
    service: "Auth Service"
  },
  {
    id: "log-10",
    timestamp: "11:28:15 AM",
    method: "POST",
    endpoint: "/api/v1/payment/charge",
    status: 504,
    statusText: "Gateway Timeout",
    message: "DB connection pool exhausted. Failed to acquire connection in 10000ms. Replica URL: db-replica.zomato.prod:5432",
    latency: 10004,
    service: "Payment Gateway"
  }
];

export const mockHealedLogs = [
  {
    id: "log-h1",
    timestamp: "11:34:45 AM",
    method: "POST",
    endpoint: "/api/v1/payment/charge",
    status: 200,
    statusText: "OK",
    message: "Payment transaction completed successfully. Charge ID: ch_8f9a2",
    latency: 154,
    service: "Payment Gateway"
  },
  {
    id: "log-h2",
    timestamp: "11:34:38 AM",
    method: "POST",
    endpoint: "/api/v1/checkout/complete",
    status: 200,
    statusText: "OK",
    message: "Order finalized successfully. Order ID: ord_55214",
    latency: 185,
    service: "Checkout API"
  },
  {
    id: "log-h3",
    timestamp: "11:34:20 AM",
    method: "POST",
    endpoint: "/api/v1/payment/charge",
    status: 200,
    statusText: "OK",
    message: "Payment transaction completed successfully. Charge ID: ch_8f9a1",
    latency: 142,
    service: "Payment Gateway"
  },
  {
    id: "log-h4",
    timestamp: "11:34:12 AM",
    method: "GET",
    endpoint: "/api/v1/cart/items",
    status: 200,
    statusText: "OK",
    message: "Fetched 1 items for user_10423",
    latency: 105,
    service: "Cart API"
  },
  {
    id: "log-h5",
    timestamp: "11:34:02 AM",
    method: "POST",
    endpoint: "/api/v1/payment/charge",
    status: 200,
    statusText: "OK",
    message: "Payment transaction completed successfully. Charge ID: ch_8f9a0",
    latency: 138,
    service: "Payment Gateway"
  }
];
