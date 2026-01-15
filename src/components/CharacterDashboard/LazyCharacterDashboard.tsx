/**
 * LazyCharacterDashboard
 * Wrapper component that lazy-loads the CharacterDashboard
 * 
 * Performance: Code-splitting for faster initial page load
 * The heavy dashboard component is loaded only when needed
 */

'use client';

import dynamic from 'next/dynamic';
import { Character } from '@/types';
import { DashboardSkeleton } from '@/components/ui';

// Dynamic import with Next.js for better code splitting
const CharacterDashboard = dynamic(
  () => import('@/components/CharacterDashboard/CharacterDashboard'),
  {
    loading: () => <DashboardSkeleton />,
    ssr: false, // Client-only since it uses hooks and browser APIs
  }
);

interface LazyCharacterDashboardProps {
  initialCharacters: Character[];
}

export default function LazyCharacterDashboard({
  initialCharacters,
}: LazyCharacterDashboardProps) {
  return <CharacterDashboard initialCharacters={initialCharacters} />;
}
