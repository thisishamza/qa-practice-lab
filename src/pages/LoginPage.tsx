import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../features/auth/useAuth'
import { fetchAccounts } from '../features/auth/api'
import {
  TRAINING_CREDENTIALS_URL,
  trainingPasswordFor,
} from '../features/auth/trainingAccounts'
import { DemoAccountsPanel } from '../features/auth/DemoAccountsPanel'
import type { DemoAccount } from '../shared/commerce'
import { Breadcrumbs } from '../components/ui/PageChrome'
import { PageHeader } from '../components/ui/PageHeader'
import { LoadingState, ErrorState } from '../components/ui/States'
import { Callout } from '../components/ui/Callout'
import { Button } from '../components/ui/Button'
import { Icon } from '../components/ui/Icon'
import { useDocumentTitle } from '../lib/useDocumentTitle'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

const fieldIds = { email: 'login-email', password: 'login-password' } as const

function initialErrors(): Record<string, string> {
  return {}
}

export function LoginPage() {
  useDocumentTitle('Sign in')
  const navigate = useNavigate()
  const { loadState, customer, signIn } = useAuth()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errors, setErrors] = useState<Record<string, string>>(initialErrors)
  const [busy, setBusy] = useState(false)
  const [notice, setNotice] = useState<ReactNode>(null)
  const [filledNotice, setFilledNotice] = useState('')
  const passwordRef = useRef<HTMLInputElement>(null)
  const submitRef = useRef<HTMLButtonElement>(null)
  const summaryRef = useRef<HTMLDivElement>(null)

  const [accounts, setAccounts] = useState<DemoAccount[] | null>(null)
  const [accountsError, setAccountsError] = useState<string | null>(null)
  const [accountsAttempt, setAccountsAttempt] = useState(0)

  useEffect(() => {
    const controller = new AbortController()
    fetchAccounts(controller.signal)
      .then((data) => {
        setAccounts(data)
        setAccountsError(null)
      })
      .catch((error: unknown) => {
        if (controller.signal.aborted) return
        setAccountsError(
          error instanceof Error ? error.message : 'The demo accounts could not be loaded.',
        )
      })
    return () => controller.abort()
  }, [accountsAttempt])

  function validate(): Record<string, string> {
    const found: Record<string, string> = {}
    if (!EMAIL_PATTERN.test(email.trim())) {
      found.email = 'Enter the email address of a demo account.'
    }
    if (password.length === 0) {
      found.password = 'Enter the password for the demo account.'
    }
    return found
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (busy) return

    const found = validate()
    setErrors(found)
    if (Object.keys(found).length > 0) {
      setNotice(null)
      requestAnimationFrame(() => summaryRef.current?.focus())
      return
    }

    setBusy(true)
    setNotice(null)
    const outcome = await signIn(email.trim().toLowerCase(), password)
    setBusy(false)

    if (outcome.ok) {
      navigate('/account', { replace: true })
      return
    }
    if (outcome.suspended) {
      setNotice(
        <Callout tone="warning" title="That training account is suspended">
          {outcome.message} Try one of the active demo accounts on the right.
        </Callout>,
      )
      return
    }
    setNotice(
      <Callout tone="danger" title="Sign-in failed">
        {outcome.message}
      </Callout>,
    )
  }

  function fillAccount(account: DemoAccount) {
    const password = trainingPasswordFor(account.email)
    setEmail(account.email)
    setPassword(password ?? '')
    setErrors({})
    setNotice(null)
    setFilledNotice(
      password
        ? `Filled the sign-in form for ${account.name}. Select Sign in to continue.`
        : `Filled the email for ${account.name}. Its training password is not listed here.`,
    )
    requestAnimationFrame(() => submitRef.current?.focus())
  }

  const signedIn = customer !== null
  const errorSummaryVisible = Object.keys(errors).length > 0

  return (
    <div className="stack">
      <Breadcrumbs
        items={[{ label: 'Dashboard', to: '/' }, { label: 'Sign in' }]}
      />

      <PageHeader
        eyebrow="Meridian Outfitters"
        title="Sign in"
        description="Practice the customer sign-in flow with synthetic accounts. This is a fictional training environment — authentication here checks a training fixture, never a real identity."
      />

      <p className="catalogue-availability">
        Fictional training accounts · synthetic data only · no real identity checks
      </p>

      {loadState.status === 'loading' ? (
        <LoadingState label="Checking your session…" />
      ) : null}

      {loadState.status === 'error' ? (
        <ErrorState
          title="Your account status could not be checked"
          description={loadState.message}
        />
      ) : null}

      {loadState.status === 'ready' && signedIn ? (
        <Callout tone="info" title="You are already signed in">
          You are signed in as <strong>{customer?.name}</strong> ({customer?.email}).{' '}
          <Link to="/account">Go to your account</Link> or sign out there first.
        </Callout>
      ) : null}

      {loadState.status === 'ready' && !signedIn ? (
        <div className="cart-layout">
          <form
            className="checkout-form"
            noValidate
            aria-label="Sign in form"
            onSubmit={(event) => void handleSubmit(event)}
          >
            <fieldset className="checkout-fieldset">
              <legend className="checkout-legend">Sign in</legend>
              <p className="checkout-hint">
                Use one of the fictional demo accounts. The passwords are public training
                fixtures — listed beside each account and in the{' '}
                <a href={TRAINING_CREDENTIALS_URL} target="_blank" rel="noreferrer">
                  project README
                </a>
                . Never use them for any real service.
              </p>

              <p className="sr-only" role="status">
                {filledNotice}
              </p>

              {notice ? <div role="alert">{notice}</div> : null}

              {errorSummaryVisible ? (
                <div
                  className="checkout-error-summary"
                  role="alert"
                  tabIndex={-1}
                  ref={summaryRef}
                  aria-labelledby="login-error-title"
                >
                  <h2 id="login-error-title">There is a problem</h2>
                  <ul>
                    {errors.email ? (
                      <li>
                        <a href={`#${fieldIds.email}`}>{errors.email}</a>
                      </li>
                    ) : null}
                    {errors.password ? (
                      <li>
                        <a href={`#${fieldIds.password}`}>{errors.password}</a>
                      </li>
                    ) : null}
                  </ul>
                </div>
              ) : null}

              <div className="checkout-field">
                <label htmlFor={fieldIds.email}>Email</label>
                <input
                  id={fieldIds.email}
                  name="email"
                  type="email"
                  autoComplete="username"
                  autoCapitalize="none"
                  spellCheck={false}
                  value={email}
                  onChange={(event) => {
                    setEmail(event.target.value)
                    setErrors((prev) => {
                      if (!prev.email) return prev
                      const copy = { ...prev }
                      delete copy.email
                      return copy
                    })
                  }}
                  aria-invalid={errors.email ? 'true' : undefined}
                  aria-describedby={errors.email ? 'login-email-error' : undefined}
                />
                {errors.email ? (
                  <p className="checkout-field-error" id="login-email-error">
                    {errors.email}
                  </p>
                ) : null}
              </div>

              <div className="checkout-field">
                <label htmlFor={fieldIds.password}>Password</label>
                <input
                  id={fieldIds.password}
                  ref={passwordRef}
                  name="password"
                  type="password"
                  autoComplete="current-password"
                  value={password}
                  onChange={(event) => {
                    setPassword(event.target.value)
                    setErrors((prev) => {
                      if (!prev.password) return prev
                      const copy = { ...prev }
                      delete copy.password
                      return copy
                    })
                  }}
                  aria-invalid={errors.password ? 'true' : undefined}
                  aria-describedby={errors.password ? 'login-password-error' : undefined}
                />
                {errors.password ? (
                  <p className="checkout-field-error" id="login-password-error">
                    {errors.password}
                  </p>
                ) : null}
              </div>

              <Button type="submit" ref={submitRef} disabled={busy}>
                <Icon name="lock" size={16} />
                {busy ? 'Signing in…' : 'Sign in'}
              </Button>
            </fieldset>
          </form>

          <DemoAccountsPanel
            accounts={accounts}
            accountsError={accountsError}
            onRetry={() => setAccountsAttempt((value) => value + 1)}
            onUseAccount={fillAccount}
          />
        </div>
      ) : null}
    </div>
  )
}
