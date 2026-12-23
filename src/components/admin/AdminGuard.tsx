/**
 * File: src/components/admin/AdminGuard.tsx
 * Purpose: Route guard that checks Supabase auth session and administrator role before rendering admin pages.
 * Used by: src/App.tsx wrapping AdminPage.
 * Notes: Uses src/lib/auth.ts helpers so no direct Supabase client calls live in UI components.
 */

import { useEffect, useState, type FC, type PropsWithChildren } from 'react';
import { Navigate } from 'react-router-dom';
import { CircleNotch } from '@/components/ui/icons';
import {
  checkIsAdmin,
  getCurrentSession,
  isSupabaseConfigured,
  subscribeToAuthChanges,
} from '@/lib/auth';
import { getErrorMessage } from '@/lib/format';

type AuthState = 'checking' | 'allowed' | 'denied' | 'error';

export const AdminGuard: FC<PropsWithChildren> = ({ children }) => {
  const [state, setState] = useState<AuthState>('checking');
  const [failureMessage, setFailureMessage] = useState(
    'Configure Supabase and apply the admin portal migration before signing in.',
  );

  useEffect(() => {
    if (!isSupabaseConfigured) {
      setState('error');
      return;
    }

    let active = true;
    const verifyAdmin = async () => {
      try {
        const isAdmin = await checkIsAdmin();
        if (active) setState(isAdmin ? 'allowed' : 'denied');
      } catch (caught) {
        if (active) {
          setFailureMessage(getErrorMessage(caught, 'Unable to verify administrator access.'));
          setState('error');
        }
      }
    };

    void getCurrentSession()
      .then((session) => {
        if (!active) return;
        if (!session) setState('denied');
        else void verifyAdmin();
      })
      .catch((caught: unknown) => {
        if (!active) return;
        setFailureMessage(getErrorMessage(caught, 'Unable to read the current session.'));
        setState('error');
      });

    const unsubscribe = subscribeToAuthChanges((session) => {
      if (!session) setState('denied');
      else void verifyAdmin();
    });

    return () => {
      active = false;
      unsubscribe();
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
          <p className="mt-3 max-w-lg text-sm text-secondaryText">{failureMessage}</p>
        </div>
      </main>
    );
  }
  return children;
};
