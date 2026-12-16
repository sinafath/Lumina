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

  experienceFiltersTransform: {
    scope: "experience-filters-transform",
    limit: 60,
    windowMs: MINUTE,
  },
  listExperiencesFilter: {
    scope: "list-experiences-filter",
    limit: 60,
    windowMs: MINUTE,
  },
  listExperiencesFromSearchParams: {
    scope: "list-experiences-from-search-params",
    limit: 60,
    windowMs: MINUTE,
  },
  experienceCardBySlug: {
    scope: "experience-card-by-slug",
    limit: 60,
    windowMs: MINUTE,
  },
  ExperienceCardById:{
    scope: "experience-card-by-id",
    limit: 500,
    windowMs: MINUTE,
  },
  experiencePageBySlug: {
    scope: "experience-page-by-slug",
    limit: 60,
    windowMs: MINUTE,
  },
  latestExperiences: {
    scope: "latest-experiences",
    limit: 60,
    windowMs: MINUTE,
  },
  experienceSlugs: {
    scope: "experience-slugs",
    limit: 60,
    windowMs: MINUTE,
  },
  similarExperiencesByCategory: {
    scope: "similar-experiences-by-category",
    limit: 60,
    windowMs: MINUTE,
  },

  featuredCategories: {
    scope: "featured-categories",
    limit: 60,
    windowMs: MINUTE,
  },
  listDestinationsFilter: {
    scope: "list-destinations-filter",
    limit: 60,
    windowMs: MINUTE,
  },
  listDestinationRegions: {
    scope: "list-destination-regions",
    limit: 60,
    windowMs: MINUTE,
  },
  listDestinationsFromSearchParams: {
    scope: "list-destinations-from-search-params",
    limit: 60,
    windowMs: MINUTE,
  },

  userProfile: { scope: "user-profile", limit: 60, windowMs: MINUTE },
  deleteUserAccount: {
    scope: "delete-user-account",
    limit: 60,
    windowMs: MINUTE,
  },
  createUser: { scope: "create-user", limit: 60, windowMs: MINUTE },

  checkoutSummary: {
    scope: "checkout-summary",
    limit: 60,
    windowMs: MINUTE,
  },
  checkoutGuestDetails: {
    scope: "checkout-guest-details",
    limit: 60,
    windowMs: MINUTE,
  },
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
} as const satisfies Record<string, RateLimitPolicy>;

export default RATE_LIMIT_POLICIES;
