import { useState } from 'react'
import { useApp } from '../lib/AppContext.jsx'

// Sign-in. Nothing is pre-filled: the link can be shared as-is. Branding: the Moov
// logo is served from /moov-logo.png (drop the file in /public); until it exists the
// text wordmark shows instead.
export default function LoginPage() {
  const { login } = useApp()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState(null)
  const [busy, setBusy] = useState(false)
  const [logoOk, setLogoOk] = useState(true)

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
      <form className="login-card" onSubmit={submit} autoComplete="on">
        <div className="login-logo">
          {logoOk ? (
            <img src="/moov-logo.png" alt="Moov" onError={() => setLogoOk(false)} />
          ) : (
            <span className="login-wordmark">moov</span>
          )}
        </div>
        <div className="login-title">Service Network</div>
        <div className="login-sub">Warranty dispatch, coverage &amp; station performance · US &amp; Canada</div>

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

        <div className="login-foot">Authorized Moov service partners &amp; staff only. Need access? Ask your network administrator.</div>
      </form>
    </div>
  )
}
