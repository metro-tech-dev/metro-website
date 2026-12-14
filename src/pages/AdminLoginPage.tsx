import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, DoorOpen, LockKey } from '@/components/ui/icons';
import { isSupabaseConfigured, requireSupabase } from '@/lib/supabase';
import { startAdminDemoSession } from '@/lib/adminDemo';

const fieldClass =
  'mt-2 h-12 w-full rounded-md border border-border bg-white px-4 text-sm text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20';

export function AdminLoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');
    setMessage('');
    setLoading(true);

    try {
      if (import.meta.env.DEV) {
        const demoEmail = 'demo@metro.test';
        const demoPassword = 'MetroDemo2026!';
        if (email.trim().toLowerCase() === demoEmail && password === demoPassword) {
          startAdminDemoSession();
          navigate('/admin', { replace: true });
          return;
        }
      }

      const client = requireSupabase();
      const { error: signInError } = await client.auth.signInWithPassword({ email, password });
      if (signInError) throw signInError;

      const { data: isAdmin, error: roleError } = await client.rpc('is_admin');
      if (roleError) throw roleError;
      if (!isAdmin) {
        await client.auth.signOut();
        throw new Error('This account does not have administrator access.');
      }

      navigate('/admin', { replace: true });
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'Unable to sign in.');
    } finally {
      setLoading(false);
    }
  };

  const handlePasswordReset = async () => {
    setError('');
    setMessage('');
    if (!email.trim()) {
      setError('Enter your admin email address first.');
      return;
    }

    setLoading(true);
    try {
      const client = requireSupabase();
      const { error: resetError } = await client.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/admin/login`,
      });
      if (resetError) throw resetError;
      setMessage('If this email belongs to an admin account, a password reset link is on its way.');
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'Unable to request a password reset.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="grid min-h-screen bg-background lg:grid-cols-[1fr_1fr]">
      <section className="relative hidden overflow-hidden bg-secondary p-12 text-white lg:flex lg:flex-col lg:justify-between">
        <Link to="/" className="inline-flex w-fit" aria-label="Return to Metro Finance">
          <img src="/images/logo.svg" alt="Metro Finance" width={140} height={42} />
        </Link>
        <div className="relative z-10 max-w-xl">
          <p className="type-eyebrow text-primary">Metro Finance</p>
          <h1 className="mt-4 font-display text-5xl font-medium leading-tight">
            Good decisions start with clear insight.
          </h1>
          <p className="mt-5 max-w-lg text-base leading-relaxed text-white/65">
            Manage the stories we publish and keep every client enquiry in view.
          </p>
        </div>
        <p className="text-sm text-white/45">Secure workspace for Metro Finance administrators</p>
        <div className="absolute -bottom-28 -right-20 h-96 w-96 rounded-full border border-white/10" />
        <div className="absolute -bottom-16 -right-8 h-72 w-72 rounded-full border border-white/10" />
      </section>

      <section className="flex min-h-screen flex-col justify-center px-6 py-12 sm:px-12 lg:px-20">
        <Link to="/" className="mb-16 inline-flex items-center gap-2 text-sm text-secondaryText hover:text-secondary lg:hidden">
          <ArrowLeft size={18} /> Back to website
        </Link>
        <div className="mx-auto w-full max-w-md">
          <div className="mb-8 grid h-12 w-12 place-items-center rounded-xl bg-primary/10 text-primary-text">
            <LockKey size={24} weight="duotone" />
          </div>
          <p className="type-eyebrow text-muted">Admin workspace</p>
          <h2 className="mt-3 font-display text-3xl font-semibold">Sign in</h2>
          <p className="mt-2 text-sm text-secondaryText">
            Use your invited administrator account to continue.
          </p>

          {import.meta.env.DEV && (
            <div className="mt-6 rounded-md border border-primary/20 bg-primary/5 p-4 text-sm">
              <p className="font-semibold text-primary-text">Local demo access</p>
              <p className="mt-1 text-secondaryText">
                Email: <code>demo@metro.test</code>
                <br />
                Password: <code>MetroDemo2026!</code>
              </p>
              <p className="mt-2 text-xs text-secondaryText">
                Demo access is available only in the local development server. Changes are temporary.
              </p>
            </div>
          )}
          {!isSupabaseConfigured && !import.meta.env.DEV && (
            <p role="alert" className="mt-6 rounded-md border border-warning/40 bg-warning-bg p-4 text-sm text-foreground">
              Supabase is not configured. Add its project URL and publishable key to your local
              environment, then apply the admin portal migration.
            </p>
          )}
          {error && <p role="alert" className="mt-6 rounded-md bg-danger-bg p-4 text-sm text-danger">{error}</p>}
          {message && <p role="status" className="mt-6 rounded-md bg-success-bg p-4 text-sm text-success-text">{message}</p>}

          <form onSubmit={handleLogin} className="mt-8 space-y-5">
            <label className="block text-sm font-medium">
              Email address
              <input
                autoComplete="username"
                className={fieldClass}
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
              />
            </label>
            <label className="block text-sm font-medium">
              Password
              <input
                autoComplete="current-password"
                className={fieldClass}
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                required
              />
            </label>
            <button
              type="submit"
              disabled={loading || (!isSupabaseConfigured && !import.meta.env.DEV)}
              className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-md bg-secondary px-5 text-sm font-semibold text-white transition-colors hover:bg-primary disabled:cursor-not-allowed disabled:opacity-50"
            >
              <DoorOpen size={19} /> {loading ? 'Signing in…' : 'Sign in securely'}
            </button>
          </form>
          <button
            type="button"
            onClick={() => void handlePasswordReset()}
            disabled={loading || !isSupabaseConfigured}
            className="mt-5 text-sm font-medium text-secondaryText underline-offset-4 hover:text-primary-text hover:underline disabled:opacity-50"
          >
            Forgot password?
          </button>
          <Link to="/" className="mt-12 hidden items-center gap-2 text-sm text-secondaryText hover:text-secondary lg:inline-flex">
            <ArrowLeft size={18} /> Back to website
          </Link>
        </div>
      </section>
    </main>
  );
}
