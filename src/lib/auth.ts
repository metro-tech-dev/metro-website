/**
 * File: src/lib/auth.ts
 * Purpose: Encapsulates Supabase authentication and admin-role checks outside React components.
 * Used by: src/components/admin/AdminGuard.tsx, src/pages/AdminLoginPage.tsx, src/pages/AdminPage.tsx.
 * Notes: Requires Supabase environment variables to be configured; throws via requireSupabase() otherwise.
 */

import type { Session } from '@supabase/supabase-js';
import { isSupabaseConfigured, requireSupabase } from './supabase';

export { isSupabaseConfigured };

export async function getCurrentSession(): Promise<Session | null> {
  const { data, error } = await requireSupabase().auth.getSession();
  if (error) throw error;
  return data.session;
}

export async function checkIsAdmin(): Promise<boolean> {
  const { data, error } = await requireSupabase().rpc('is_admin');
  if (error) throw error;
  return Boolean(data);
}

export async function signInAdmin(email: string, password: string): Promise<void> {
  const client = requireSupabase();
  const { error: signInError } = await client.auth.signInWithPassword({ email, password });
  if (signInError) throw signInError;

  const isAdmin = await checkIsAdmin();
  if (!isAdmin) {
    await client.auth.signOut();
    throw new Error('This account does not have administrator access.');
  }
}

export async function sendAdminPasswordReset(email: string): Promise<void> {
  const { error } = await requireSupabase().auth.resetPasswordForEmail(email, {
    redirectTo: `${window.location.origin}/admin/login`,
  });
  if (error) throw error;
}

export async function signOutAdmin(): Promise<void> {
  const { error } = await requireSupabase().auth.signOut();
  if (error) throw error;
}

export function subscribeToAuthChanges(callback: (session: Session | null) => void): () => void {
  const { data } = requireSupabase().auth.onAuthStateChange((_event, session) => {
    callback(session);
  });
  return () => data.subscription.unsubscribe();
}
