/// <reference types="jest" />

import { renderHook, act } from '@testing-library/react';
import React from 'react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import favoritesReducer from '@/store/favoritesSlice';
import { useFavorites } from '../useFavorites';
import { Character } from '@/types';

// Mock character for testing
const mockCharacter: Character = {
  id: 1,
  name: 'Rick Sanchez',
  status: 'Alive',
  species: 'Human',
  type: '',
  gender: 'Male',
  origin: { name: 'Earth (C-137)', url: '' },
  location: { name: 'Citadel of Ricks', url: '' },
  image: 'https://rickandmortyapi.com/api/character/avatar/1.jpeg',
  episode: [],
  url: '',
  created: '',
};

const mockCharacter2: Character = {
  id: 2,
  name: 'Morty Smith',
  status: 'Alive',
  species: 'Human',
  type: '',
  gender: 'Male',
  origin: { name: 'unknown', url: '' },
  location: { name: 'Citadel of Ricks', url: '' },
  image: 'https://rickandmortyapi.com/api/character/avatar/2.jpeg',
  episode: [],
  url: '',
  created: '',
};

// Create a wrapper with Redux store
const createWrapper = () => {
  const store = configureStore({
    reducer: {
      favorites: favoritesReducer,
    },
  });

  const Wrapper = ({ children }: { children: React.ReactNode }) => (
    <Provider store={store}>{children}</Provider>
  );

  return { Wrapper, store };
};

describe('useFavorites', () => {
  test('inicia con lista de favoritos vacía', () => {
    const { Wrapper } = createWrapper();
    const { result } = renderHook(() => useFavorites(), { wrapper: Wrapper });

    expect(result.current.favorites).toEqual([]);
    expect(result.current.favoritesCount).toBe(0);
  });

  test('isFavorite devuelve false para personajes no favoritos', () => {
    const { Wrapper } = createWrapper();
    const { result } = renderHook(() => useFavorites(), { wrapper: Wrapper });

    expect(result.current.isFavorite(1)).toBe(false);
  });

  test('addToFavorites agrega un personaje a favoritos', () => {
    const { Wrapper } = createWrapper();
    const { result } = renderHook(() => useFavorites(), { wrapper: Wrapper });

    act(() => {
      result.current.addToFavorites(mockCharacter);
    });

    expect(result.current.favorites).toHaveLength(1);
    expect(result.current.favorites[0].id).toBe(1);
    expect(result.current.isFavorite(1)).toBe(true);
  });

  test('removeFromFavorites elimina un personaje de favoritos', () => {
    const { Wrapper } = createWrapper();
    const { result } = renderHook(() => useFavorites(), { wrapper: Wrapper });

    act(() => {
      result.current.addToFavorites(mockCharacter);
    });

    expect(result.current.isFavorite(1)).toBe(true);

    act(() => {
      result.current.removeFromFavorites(1);
    });

    expect(result.current.isFavorite(1)).toBe(false);
    expect(result.current.favorites).toHaveLength(0);
  });

  test('toggleFavorite alterna el estado de favorito', () => {
    const { Wrapper } = createWrapper();
    const { result } = renderHook(() => useFavorites(), { wrapper: Wrapper });

    // Toggle ON
    act(() => {
      result.current.toggleFavorite(mockCharacter);
    });
    expect(result.current.isFavorite(1)).toBe(true);

    // Toggle OFF
    act(() => {
      result.current.toggleFavorite(mockCharacter);
    });
    expect(result.current.isFavorite(1)).toBe(false);
  });

  test('favoritesCount refleja el número correcto de favoritos', () => {
    const { Wrapper } = createWrapper();
    const { result } = renderHook(() => useFavorites(), { wrapper: Wrapper });

    expect(result.current.favoritesCount).toBe(0);

    act(() => {
      result.current.addToFavorites(mockCharacter);
    });
    expect(result.current.favoritesCount).toBe(1);

    act(() => {
      result.current.addToFavorites(mockCharacter2);
    });
    expect(result.current.favoritesCount).toBe(2);

    act(() => {
      result.current.removeFromFavorites(1);
    });
    expect(result.current.favoritesCount).toBe(1);
  });

  test('no agrega duplicados a favoritos', () => {
    const { Wrapper } = createWrapper();
    const { result } = renderHook(() => useFavorites(), { wrapper: Wrapper });

    act(() => {
      result.current.addToFavorites(mockCharacter);
      result.current.addToFavorites(mockCharacter);
    });

    expect(result.current.favorites).toHaveLength(1);
  });
});
