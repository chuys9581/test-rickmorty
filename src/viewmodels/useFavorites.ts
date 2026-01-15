/**
 * useFavorites Hook (ViewModel)
 * Manages favorite characters state and operations
 * 
 * Single Responsibility: Only handles favorites logic
 * Dependency Inversion: Components depend on this abstraction, not Redux directly
 */

import { useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState, AppDispatch } from '@/store/store';
import { addFavorite, removeFavorite } from '@/store/favoritesSlice';
import { Character } from '@/types';

export interface UseFavoritesReturn {
  /** List of all favorite characters */
  favorites: Character[];
  /** Check if a character is in favorites */
  isFavorite: (characterId: number) => boolean;
  /** Toggle favorite status for a character */
  toggleFavorite: (character: Character) => void;
  /** Add a character to favorites */
  addToFavorites: (character: Character) => void;
  /** Remove a character from favorites */
  removeFromFavorites: (characterId: number) => void;
  /** Count of favorites */
  favoritesCount: number;
}

/**
 * Hook for managing favorite characters
 * Abstracts Redux implementation from components
 */
export function useFavorites(): UseFavoritesReturn {
  const dispatch = useDispatch<AppDispatch>();
  const favorites = useSelector((state: RootState) => state.favorites.items);

  const isFavorite = useCallback(
    (characterId: number): boolean => {
      return favorites.some((fav) => fav.id === characterId);
    },
    [favorites]
  );

  const addToFavorites = useCallback(
    (character: Character): void => {
      dispatch(addFavorite(character));
    },
    [dispatch]
  );

  const removeFromFavorites = useCallback(
    (characterId: number): void => {
      dispatch(removeFavorite({ id: characterId }));
    },
    [dispatch]
  );

  const toggleFavorite = useCallback(
    (character: Character): void => {
      if (isFavorite(character.id)) {
        removeFromFavorites(character.id);
      } else {
        addToFavorites(character);
      }
    },
    [isFavorite, addToFavorites, removeFromFavorites]
  );

  return {
    favorites,
    isFavorite,
    toggleFavorite,
    addToFavorites,
    removeFromFavorites,
    favoritesCount: favorites.length,
  };
}
