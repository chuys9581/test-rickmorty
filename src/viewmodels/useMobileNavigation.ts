/**
 * useMobileNavigation Hook (ViewModel)
 * Manages mobile carousel navigation for character list
 * 
 * Single Responsibility: Only handles mobile navigation logic
 */

import { useState, useCallback, useEffect } from 'react';
import { Character } from '@/types';

interface UseMobileNavigationParams {
  /** Full list of characters */
  characters: Character[];
  /** Currently selected character */
  selectedCharacter: Character | null;
  /** Callback when selection should change */
  onSelectCharacter: (character: Character) => void;
  /** Number of visible items (default: 2) */
  visibleCount?: number;
}

export interface UseMobileNavigationReturn {
  /** Starting index of visible window */
  startIndex: number;
  /** Characters currently visible in the window */
  visibleCharacters: Character[];
  /** Whether navigation to previous is available */
  canNavigatePrev: boolean;
  /** Whether navigation to next is available */
  canNavigateNext: boolean;
  /** Navigate to previous items */
  navigatePrev: () => void;
  /** Navigate to next items */
  navigateNext: () => void;
  /** Reset navigation to start */
  resetNavigation: () => void;
}

/**
 * Hook for managing mobile carousel navigation
 */
export function useMobileNavigation({
  characters,
  selectedCharacter,
  onSelectCharacter,
  visibleCount = 2,
}: UseMobileNavigationParams): UseMobileNavigationReturn {
  const [startIndex, setStartIndex] = useState(0);

  // Calculate max start index
  const maxStartIndex = Math.max(0, characters.length - visibleCount);

  // Get visible characters
  const visibleCharacters = characters.slice(startIndex, startIndex + visibleCount);

  // Navigation availability
  const canNavigatePrev = startIndex > 0;
  const canNavigateNext = startIndex < maxStartIndex;

  // Sync start index when selected character changes
  useEffect(() => {
    if (!selectedCharacter) return;

    const selectedIndex = characters.findIndex((c) => c.id === selectedCharacter.id);
    if (selectedIndex === -1) return;

    // Only adjust if selected character is outside visible window
    if (selectedIndex < startIndex) {
      setStartIndex(selectedIndex);
    } else if (selectedIndex >= startIndex + visibleCount) {
      setStartIndex(Math.min(selectedIndex - visibleCount + 1, maxStartIndex));
    }
  }, [selectedCharacter, characters, startIndex, visibleCount, maxStartIndex]);

  // Reset when characters change (e.g., search results)
  useEffect(() => {
    setStartIndex(0);
  }, [characters.length]);

  const navigatePrev = useCallback(() => {
    setStartIndex((prev) => {
      const newIndex = Math.max(prev - 1, 0);
      const newVisible = characters.slice(newIndex, newIndex + visibleCount);
      if (newVisible[0]) {
        onSelectCharacter(newVisible[0]);
      }
      return newIndex;
    });
  }, [characters, visibleCount, onSelectCharacter]);

  const navigateNext = useCallback(() => {
    setStartIndex((prev) => {
      const newIndex = Math.min(prev + 1, maxStartIndex);
      const newVisible = characters.slice(newIndex, newIndex + visibleCount);
      if (newVisible[0]) {
        onSelectCharacter(newVisible[0]);
      }
      return newIndex;
    });
  }, [characters, visibleCount, maxStartIndex, onSelectCharacter]);

  const resetNavigation = useCallback(() => {
    setStartIndex(0);
  }, []);

  return {
    startIndex,
    visibleCharacters,
    canNavigatePrev,
    canNavigateNext,
    navigatePrev,
    navigateNext,
    resetNavigation,
  };
}
