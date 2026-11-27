export interface Env {
  DB: D1Database;
  GRAPH_VERSION: string;
  GRAPH_BASE?: string;
  MODEL: string;
  PLAUSIBLE_URL: string;
  WA_TOKEN: string;
  WA_PHONE_ID: string;
  WA_APP_SECRET: string;
  WA_VERIFY_TOKEN: string;
  ANTHROPIC_API_KEY: string;
  ANTHROPIC_BASE_URL?: string;
  STAFF_PIN: string;
  SESSION_SECRET: string;
  REVIEW_URL?: string;
  TPL_SERVICE?: string;
  TPL_INSURANCE?: string;
  TPL_REVIEW?: string;
  TPL_TEST_RIDE?: string;
}

export const STAGES = ['new', 'contacted', 'test-ride', 'booked', 'delivered', 'service', 'lost'] as const;
export type Stage = (typeof STAGES)[number];
