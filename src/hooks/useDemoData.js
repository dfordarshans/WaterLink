import { useContext } from 'react';
import { DemoDataContext } from '@/context/contexts';

export function useDemoData() {
  const ctx = useContext(DemoDataContext);
  if (!ctx) {
    throw new Error('useDemoData must be used within a DemoDataProvider');
  }
  return ctx;
}
