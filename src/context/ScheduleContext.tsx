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
