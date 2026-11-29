// Public training credentials for the synthetic sign-in simulation.
//
// These passwords are intentionally public fixtures, not secrets: they are
// already documented in README.md ("Training-only synthetic sign-in") and in
// the seed comments in db/migrations/0005_customers.sql. The API never returns
// them (GET /api/v1/auth/accounts stays credential-free); the login page uses
// this small client-side map so a first-time visitor can complete sign-in
// without leaving the product. Never reuse these values anywhere real.

import type { DemoAccount } from '../../shared/commerce'

/** The README section that documents the same public fixtures. */
export const TRAINING_CREDENTIALS_URL =
  'https://github.com/thisishamza/qa-practice-lab/blob/main/README.md#training-only-synthetic-sign-in'

/** Email → public training password. Keys are lower-case. */
export const TRAINING_PASSWORDS: Readonly<Record<string, string>> = {
  'amara.okafor@example.com': 'demo-amara-1001',
  'ben.whitmore@example.net': 'demo-ben-1002',
  'priya.raman@example.org': 'demo-priya-1003',
  'dana.reyes@example.com': 'demo-dana-1004',
  'rowan.ellison@example.com': 'demo-rowan-9001',
}

/** Resolve the public password for a demo account email, or null. */
export function trainingPasswordFor(email: string): string | null {
  return TRAINING_PASSWORDS[email.trim().toLowerCase()] ?? null
}

/** True when this account has a documented public training password. */
export function hasTrainingPassword(account: DemoAccount): boolean {
  return trainingPasswordFor(account.email) !== null
}
