// Presentational demo-account directory for the training login page.
// Passwords shown here are public training fixtures (see trainingAccounts.ts);
// the API directory remains credential-free. Kept separate from LoginPage so
// the account list can be rendered and tested without mounting the form.

import type { DemoAccount } from '../../shared/commerce'
import { Button } from '../../components/ui/Button'
import { Tag } from '../../components/ui/Tag'
import { TRAINING_CREDENTIALS_URL, trainingPasswordFor } from './trainingAccounts'

interface DemoAccountsPanelProps {
  accounts: DemoAccount[] | null
  accountsError: string | null
  onRetry: () => void
  onUseAccount: (account: DemoAccount) => void
}

export function DemoAccountsPanel({
  accounts,
  accountsError,
  onRetry,
  onUseAccount,
}: DemoAccountsPanelProps) {
  return (
    <aside className="demo-accounts" aria-label="Demo accounts">
      <h2 className="demo-accounts-title">Demo accounts</h2>
      <p className="demo-accounts-hint">
        Fictional accounts for practising sign-in, session handling and access control. No real
        people, addresses or credentials exist here.
      </p>

      {accountsError ? (
        <p className="demo-accounts-error" role="alert">
          {accountsError}{' '}
          <button type="button" className="demo-accounts-retry" onClick={onRetry}>
            Try again
          </button>
        </p>
      ) : null}

      {!accounts && !accountsError ? (
        <p className="demo-accounts-hint">Loading demo accounts…</p>
      ) : null}

      <ul className="demo-account-list">
        {accounts?.map((account) => {
          const password = trainingPasswordFor(account.email)
          return (
            <li key={account.email} className="demo-account">
              <div className="demo-account-main">
                <span className="demo-account-name">{account.name}</span>
                <span className="demo-account-email">{account.email}</span>
                {password ? (
                  <span className="demo-account-credential">
                    <span className="demo-account-credential-label">Password</span>
                    <code>{password}</code>
                  </span>
                ) : null}
                {account.status === 'suspended' ? (
                  <span className="demo-account-note">
                    Sign-in is expected to fail — that is the exercise.
                  </span>
                ) : null}
              </div>
              <div className="demo-account-meta">
                <Tag tone={account.role === 'staff' ? 'in-design' : 'neutral'}>
                  {account.role === 'staff' ? 'Staff' : 'Customer'}
                </Tag>
                {account.status === 'suspended' ? (
                  <Tag tone="warn">Suspended</Tag>
                ) : (
                  <Tag tone="ready">Active</Tag>
                )}
              </div>
              <Button type="button" variant="ghost" size="sm" onClick={() => onUseAccount(account)}>
                Use this account
              </Button>
            </li>
          )
        })}
      </ul>
      <p className="demo-accounts-hint">
        Passwords are intentionally public training fixtures.{' '}
        <a href={TRAINING_CREDENTIALS_URL} target="_blank" rel="noreferrer">
          View the training credentials in the README
        </a>
        . A suspended account is expected to be refused — that is part of the practice exercise.
      </p>
    </aside>
  )
}
