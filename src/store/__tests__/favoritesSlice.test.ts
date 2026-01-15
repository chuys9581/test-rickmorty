/// <reference types="jest" />

import favoritesReducer, { addFavorite, removeFavorite } from '../favoritesSlice';
import { Character } from 'rickmortyapi/dist/interfaces';

// Mock character data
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

describe('favoritesSlice', () => {
  const initialState = { items: [] };

  describe('reducer', () => {
    test('returns initial state', () => {
      const result = favoritesReducer(undefined, { type: 'unknown' });
      expect(result).toEqual(initialState);
    });
  });

  describe('addFavorite', () => {
    test('adds a character to favorites', () => {
      const result = favoritesReducer(initialState, addFavorite(mockCharacter));

      expect(result.items).toHaveLength(1);
      expect(result.items[0].id).toBe(1);
    });

    test('does not add duplicate characters', () => {
      const stateWithOne = { items: [mockCharacter] };
      const result = favoritesReducer(stateWithOne, addFavorite(mockCharacter));

      expect(result.items).toHaveLength(1);
    });

    test('adds multiple different characters', () => {
      let state = favoritesReducer(initialState, addFavorite(mockCharacter));
      state = favoritesReducer(state, addFavorite(mockCharacter2));

      expect(state.items).toHaveLength(2);
    });
  });

  describe('removeFavorite', () => {
    test('removes a character from favorites', () => {
      const stateWithOne = { items: [mockCharacter] };
      const result = favoritesReducer(stateWithOne, removeFavorite({ id: 1 }));

      expect(result.items).toHaveLength(0);
    });

    test('does nothing when character not in favorites', () => {
      const stateWithOne = { items: [mockCharacter] };
      const result = favoritesReducer(stateWithOne, removeFavorite({ id: 999 }));

      expect(result.items).toHaveLength(1);
    });

    test('removes only the specified character', () => {
      const stateWithTwo = { items: [mockCharacter, mockCharacter2] };
      const result = favoritesReducer(stateWithTwo, removeFavorite({ id: 1 }));

      expect(result.items).toHaveLength(1);
      expect(result.items[0].id).toBe(2);
    });
  });
});
