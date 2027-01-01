'use client';
import { useActionState } from 'react';
import { login } from './actions';

export default function Login() {
  const [error, go, busy] = useActionState(login, null);
  return (
    <form action={go} className="signin">
      <label>Username<input name="username" autoComplete="username" required /></label>
      <label>Password<input name="password" type="password" autoComplete="current-password" required /></label>
      <button className="btn" disabled={busy}>{busy ? 'Signing in' : 'Sign in'}</button>
      <p role="alert">{error}</p>
    </form>
  );
}
