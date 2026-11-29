// First-visit sign-in regression tests (new-user journey audit C1).
// The demo-account directory is presentational, so it can be rendered
// directly with a known account list; LoginPage itself renders statically
// because the account fetch only runs in an effect.
import { describe, expect, it } from 'vitest'
import { renderToStaticMarkup } from 'react-dom/server'
import { MemoryRouter } from 'react-router-dom'
import { LoginPage } from '../../src/pages/LoginPage'
import { DemoAccountsPanel } from '../../src/features/auth/DemoAccountsPanel'
import { AuthContext, type AuthContextValue } from '../../src/features/auth/auth-context'
import {
  TRAINING_CREDENTIALS_URL,
  TRAINING_PASSWORDS,
  trainingPasswordFor,
} from '../../src/features/auth/trainingAccounts'
import type { DemoAccount } from '../../src/shared/commerce'

const GUEST_AUTH: AuthContextValue = {
  loadState: { status: 'ready' },
  customer: null,
  suspended: false,
  refresh: () => {},
  signIn: () => Promise.resolve({ ok: false, message: 'not used' }),
  signOut: () => Promise.resolve(),
}

const ACCOUNTS: DemoAccount[] = [
  { name: 'Amara Okafor', email: 'amara.okafor@example.com', role: 'customer', status: 'active' },
  { name: 'Ben Whitmore', email: 'ben.whitmore@example.net', role: 'customer', status: 'active' },
  { name: 'Priya Raman', email: 'priya.raman@example.org', role: 'customer', status: 'active' },
  { name: 'Dana Reyes', email: 'dana.reyes@example.com', role: 'customer', status: 'suspended' },
  { name: 'Rowan Ellison', email: 'rowan.ellison@example.com', role: 'staff', status: 'active' },
]

function renderLogin(): string {
  return renderToStaticMarkup(
    <AuthContext.Provider value={GUEST_AUTH}>
      <MemoryRouter initialEntries={['/login']}>
        <LoginPage />
      </MemoryRouter>
    </AuthContext.Provider>,
  )
}

function renderAccounts(accounts: DemoAccount[] | null, accountsError: string | null = null) {
  return renderToStaticMarkup(
    <DemoAccountsPanel
      accounts={accounts}
      accountsError={accountsError}
      onRetry={() => {}}
      onUseAccount={() => {}}
    />,
  )
}

describe('LoginPage — first-visit sign-in', () => {
  const html = renderLogin()

  it('links the public training credentials instead of an unlinked README', () => {
    expect(html).toContain(TRAINING_CREDENTIALS_URL)
    expect(html).toContain('public training fixtures')
    expect(html).not.toContain('Passwords are documented in the project README')
  })

  it('still renders the sign-in form and a single h1', () => {
    expect(html.match(/<h1/g)?.length).toBe(1)
    expect(html).toContain('Sign in form')
    expect(html).toContain('type="password"')
  })
})

describe('DemoAccountsPanel — public credentials', () => {
  const html = renderAccounts(ACCOUNTS)

  it('shows every account email and its public training password', () => {
    for (const account of ACCOUNTS) {
      expect(html).toContain(account.email)
      const password = trainingPasswordFor(account.email)
      expect(password).not.toBeNull()
      expect(html).toContain(`<code>${password}</code>`)
    }
  })

  it('offers one action per account that can fill both fields', () => {
    expect(html.match(/Use this account/g)?.length).toBe(ACCOUNTS.length)
    expect(html).not.toContain('Use this email')
  })

  it('labels the suspended account as an expected refusal', () => {
    expect(html).toContain('Sign-in is expected to fail')
    expect(html).toContain('Suspended')
  })

  it('links the README credential section', () => {
    expect(html).toContain(TRAINING_CREDENTIALS_URL)
    expect(html).toContain('View the training credentials in the README')
  })

  it('keeps the loading and error states honest', () => {
    expect(renderAccounts(null)).toContain('Loading demo accounts…')
    expect(renderAccounts(null, 'The demo accounts could not be loaded.')).toContain(
      'The demo accounts could not be loaded.',
    )
  })
})

describe('trainingAccounts — public fixture map', () => {
  it('covers every seeded demo account', () => {
    expect(Object.keys(TRAINING_PASSWORDS)).toHaveLength(5)
    for (const account of ACCOUNTS) {
      expect(trainingPasswordFor(account.email)).toMatch(/^demo-/)
    }
  })

  it('normalises email case and surrounding whitespace', () => {
    expect(trainingPasswordFor('  AMARA.OKAFOR@EXAMPLE.COM ')).toBe('demo-amara-1001')
    expect(trainingPasswordFor('unknown@example.com')).toBeNull()
  })
})
