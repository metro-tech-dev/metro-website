/**
 * File: src/context/ScheduleContext.tsx
 * Purpose: Shares scheduling dialog state across the application.
 * Used by: schedule triggers and app shell.
 * Notes: Consumers must be inside its provider.
 */
import { createContext, useContext } from 'react';

interface ScheduleContextValue {
  openScheduleModal: () => void;
}

export const ScheduleContext = createContext<ScheduleContextValue | null>(null);

export function useScheduleCall(): () => void {
  const ctx = useContext(ScheduleContext);
  if (!ctx) {
    throw new Error('useScheduleCall must be used within a PageLayout');
  }
  return ctx.openScheduleModal;
}
