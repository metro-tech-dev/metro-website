import { useEffect, useState, type FC, type PropsWithChildren } from 'react';
import { Navigate } from 'react-router-dom';
import { CircleNotch } from '@/components/ui/icons';
import { isSupabaseConfigured, requireSupabase } from '@/lib/supabase';
import { isAdminDemoEnabled, isAdminDemoSession } from '@/lib/adminDemo';

type AuthState = 'checking' | 'allowed' | 'denied' | 'error';

export const AdminGuard: FC<PropsWithChildren> = ({ children }) => {
  const [state, setState] = useState<AuthState>('checking');
  const [failureMessage, setFailureMessage] = useState(
    'Configure Supabase and apply the admin portal migration before signing in.',
  );

  useEffect(() => {
    if (isAdminDemoEnabled() && isAdminDemoSession()) {
      setState('allowed');
      return;
    }

    if (!isSupabaseConfigured) {
      setState('error');
      return;
    }

    const client = requireSupabase();
    let active = true;
    const check = async () => {
      try {
        const { data, error } = await client.rpc('is_admin');
        if (error) throw error;
        if (active) setState(data ? 'allowed' : 'denied');
      } catch (caught) {
        if (active) {
          setFailureMessage(
            caught instanceof Error ? caught.message : 'Unable to verify administrator access.',
          );
          setState('error');
        }
      }
    };

    void client.auth
      .getSession()
      .then(({ data, error }) => {
        if (!active) return;
        if (error) {
          setFailureMessage(error.message);
          setState('error');
        } else if (!data.session) {
          setState('denied');
        } else {
          void check();
        }
      })
      .catch((caught: unknown) => {
        if (!active) return;
        setFailureMessage(
          caught instanceof Error ? caught.message : 'Unable to read the current session.',
        );
        setState('error');
      });

    const { data: listener } = client.auth.onAuthStateChange((_event, session) => {
      if (!session) setState('denied');
      else void check();
    });

    return () => {
      active = false;
      listener.subscription.unsubscribe();
    };
  }, []);

  if (state === 'checking') {
    return (
      <main className="grid min-h-screen place-items-center text-secondary">
        <CircleNotch className="animate-spin" size={32} />
        <span className="sr-only">Checking administrator access</span>
      </main>
    );
  }
  if (state === 'denied') return <Navigate to="/admin/login" replace />;
  if (state === 'error') {
    return (
      <main className="grid min-h-screen place-items-center px-6 text-center">
        <div>
          <h1 className="font-display text-2xl font-semibold">Admin portal unavailable</h1>
          <p className="mt-3 max-w-lg text-sm text-secondaryText">
            {failureMessage}
          </p>
        </div>
      </main>
    );
  }
  return children;
};
