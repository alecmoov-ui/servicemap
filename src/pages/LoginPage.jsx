import { useState } from 'react'
import { useApp } from '../lib/AppContext.jsx'

// Sign-in: hero panel (brand photo + logo) beside the form. Nothing is pre-filled, so
// the link can be shared as-is. Assets live in /public (moov-logo-white.png, login-hero.jpg).
export default function LoginPage() {
  const { login } = useApp()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState(null)
  const [busy, setBusy] = useState(false)

  async function submit(e) {
    e.preventDefault()
    if (!email.trim() || !password) return setError('Enter your email and password.')
    setBusy(true)
    setError(null)
    try {
      await login(email.trim().toLowerCase(), password)
    } catch (err) {
      setError(err.message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="login">
      <div className="login-card">
        <aside className="login-hero" style={{ backgroundImage: 'url(/login-hero.jpg)', backgroundSize: 'cover', backgroundPosition: '30% center' }}>
          <div className="login-hero-inner">
            <img className="login-hero-logo" src="/moov-logo-white.png" alt="Moov Pool Products" />
            <div className="login-hero-title">Service Network</div>
            <div className="login-hero-text">
              Find authorized service centers, track dispatch performance and manage the warranty
              network across the US and Canada.
            </div>
          </div>
          <div className="login-hero-foot">Authorized Moov service partners &amp; staff only</div>
        </aside>

        <form className="login-form" onSubmit={submit} autoComplete="on">
          <h1>Sign in</h1>
          <p className="muted">Use the email and password your administrator set up for you.</p>
          <label className="field">
            <span>Email</span>
            <input type="email" name="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@moovpool.com" autoComplete="username" autoFocus />
          </label>
          <label className="field">
            <span>Password</span>
            <input type="password" name="password" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="current-password" />
          </label>
          {error && <div className="error">{error}</div>}
          <button className="primary block" disabled={busy}>{busy ? 'Signing in…' : 'Sign in'}</button>
          <div className="login-foot">Need access or a password reset? Ask your network administrator.</div>
        </form>
      </div>
    </div>
  )
}
