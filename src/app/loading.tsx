/**
 * Loading component for the app route
 * Shown automatically by Next.js while the page is loading
 */

import { DashboardSkeleton } from '@/components/ui';

export default function Loading() {
  return (
    <main>
      <div 
        className="pageLogo" 
        style={{ 
          width: 260, 
          height: 84, 
          backgroundColor: 'transparent' 
        }} 
      />
      <div className="ground-gradient" aria-hidden="true" />
      <DashboardSkeleton />
    </main>
  );
}
