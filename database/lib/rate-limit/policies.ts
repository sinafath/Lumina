export interface RateLimitPolicy {
  scope: string;
  limit: number;
  windowMs: number;
}

const MINUTE = 60 * 1000;
const TEN_MINUTES = 10 * MINUTE;
const FIFTEEN_MINUTES = 15 * MINUTE;
const HOUR = 60 * MINUTE;

export const RATE_LIMIT_POLICIES = {
  proxy: { scope: "proxy", limit: 300, windowMs: MINUTE },

  checkoutSubmit: {
    scope: "checkout-submit",
    limit: 10,
    windowMs: TEN_MINUTES,
  },

  loginIp: { scope: "login", limit: 20, windowMs: FIFTEEN_MINUTES },
  loginEmail: { scope: "login", limit: 5, windowMs: FIFTEEN_MINUTES },
  registerEmail: { scope: "register", limit: 5, windowMs: FIFTEEN_MINUTES },
  registerIp: { scope: "register", limit: 10, windowMs: FIFTEEN_MINUTES },

  resetRequestIp: {
    scope: "reset-request",
    limit: 10,
    windowMs: HOUR,
  },
  resetRequestEmail: {
    scope: "reset-request",
    limit: 3,
    windowMs: HOUR,
  },
  resetIp: { scope: "reset", limit: 20, windowMs: FIFTEEN_MINUTES },
  resetToken: { scope: "reset", limit: 5, windowMs: FIFTEEN_MINUTES },
  logoutIp: { scope: "logout", limit: 20, windowMs: FIFTEEN_MINUTES },
} as const satisfies Record<string, RateLimitPolicy>;

export default RATE_LIMIT_POLICIES;
