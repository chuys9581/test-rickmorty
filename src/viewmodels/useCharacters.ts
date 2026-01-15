/**
 * useCharacters Hook (ViewModel)
 * Main ViewModel for character search and selection
 * 
 * Single Responsibility: Manages character data and search
 * Open/Closed: Can be extended without modification
 */

import { useState, useEffect, useCallback } from 'react';
import { Character } from '@/types';
import { searchCharactersByName } from '@/services';
import { useDebounce } from './useDebounce';

interface UseCharactersParams {
  /** Initial characters from server-side rendering */
  initialCharacters: Character[];
  /** Debounce delay in ms (default: 500) */
  debounceDelay?: number;
}

export interface UseCharactersReturn {
  /** Current list of characters (search results or initial) */
  characters: Character[];
  /** Currently selected character */
  selectedCharacter: Character | null;
  /** Whether a search is in progress */
  isLoading: boolean;
  /** Current search term */
  searchTerm: string;
  /** Update search term */
  setSearchTerm: (term: string) => void;
  /** Select a character */
  selectCharacter: (character: Character) => void;
  /** Clear selection */
  clearSelection: () => void;
}

/**
 * Hook for managing character data and search functionality
 */
export function useCharacters({
  initialCharacters,
  debounceDelay = 500,
}: UseCharactersParams): UseCharactersReturn {
  const [characters, setCharacters] = useState<Character[]>(initialCharacters);
  const [selectedCharacter, setSelectedCharacter] = useState<Character | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // Debounce search term
  const debouncedSearchTerm = useDebounce(searchTerm, debounceDelay);

  // Auto-select first character on initial load
  useEffect(() => {
    if (initialCharacters.length > 0) {
      if (!selectedCharacter) {
        setSelectedCharacter(initialCharacters[0]);
      }
    }
  }, [initialCharacters, selectedCharacter]);

  // Search when debounced term changes
  useEffect(() => {
    const performSearch = async () => {
      setIsLoading(true);

      try {
        if (debouncedSearchTerm) {
          const results = await searchCharactersByName(debouncedSearchTerm);
          setCharacters(results);
          // Select first result if current selection not in results
          if (results.length > 0) {
            const currentInResults = results.find(c => c.id === selectedCharacter?.id);
            if (!currentInResults) {
              setSelectedCharacter(results[0]);
            }
          }
        } else {
          setCharacters(initialCharacters);
          // Reset selection to first initial character if needed
          if (initialCharacters.length > 0 && !initialCharacters.find(c => c.id === selectedCharacter?.id)) {
            setSelectedCharacter(initialCharacters[0]);
          }
        }
      } catch (error) {
        console.error('Search failed:', error);
        setCharacters([]);
      } finally {
        setIsLoading(false);
      }
    };

    performSearch();
  }, [debouncedSearchTerm, initialCharacters, selectedCharacter?.id]);

  const selectCharacter = useCallback((character: Character) => {
    setSelectedCharacter(character);
  }, []);

  const clearSelection = useCallback(() => {
    setSelectedCharacter(null);
  }, []);

  return {
    characters,
    selectedCharacter,
    isLoading,
    searchTerm,
    setSearchTerm,
    selectCharacter,
    clearSelection,
  };
}
