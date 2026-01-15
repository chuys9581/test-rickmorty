/// <reference types="jest" />

import {
  searchCharacters,
  getInitialCharacters,
  searchCharactersByName,
  getCharacterById,
  CharacterServiceError,
} from '../character.service';
import { fetchCharacters, fetchCharacterById } from '@/repositories';

// Mock repository
jest.mock('@/repositories', () => ({
  fetchCharacters: jest.fn(),
  fetchCharacterById: jest.fn(),
}));

const mockFetchCharacters = fetchCharacters as jest.MockedFunction<typeof fetchCharacters>;
const mockFetchCharacterById = fetchCharacterById as jest.MockedFunction<typeof fetchCharacterById>;

// Mock character data
const mockCharacter = {
  id: 1,
  name: 'Rick Sanchez',
  status: 'Alive' as const,
  species: 'Human',
  type: '',
  gender: 'Male' as const,
  origin: { name: 'Earth (C-137)', url: '' },
  location: { name: 'Citadel of Ricks', url: '' },
  image: 'https://rickandmortyapi.com/api/character/avatar/1.jpeg',
  episode: [],
  url: '',
  created: '',
};

describe('character.service', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('searchCharacters', () => {
    test('returns search results from repository', async () => {
      mockFetchCharacters.mockResolvedValue({
        characters: [mockCharacter],
        info: { count: 1, pages: 1, next: null, prev: null },
      });

      const result = await searchCharacters({ name: 'Rick' });

      expect(result.characters).toHaveLength(1);
      expect(mockFetchCharacters).toHaveBeenCalledWith({ name: 'Rick' });
    });

    test('throws CharacterServiceError on repository failure', async () => {
      mockFetchCharacters.mockRejectedValue(new Error('Network error'));

      await expect(searchCharacters({ name: 'Rick' })).rejects.toThrow(CharacterServiceError);
    });
  });

  describe('getInitialCharacters', () => {
    test('returns characters from empty search', async () => {
      mockFetchCharacters.mockResolvedValue({
        characters: [mockCharacter],
        info: null,
      });

      const result = await getInitialCharacters();

      expect(result).toHaveLength(1);
      expect(mockFetchCharacters).toHaveBeenCalledWith({});
    });

    test('returns empty array on error', async () => {
      mockFetchCharacters.mockRejectedValue(new Error('Network error'));

      const result = await getInitialCharacters();

      expect(result).toEqual([]);
    });
  });

  describe('searchCharactersByName', () => {
    test('returns initial characters for empty name', async () => {
      mockFetchCharacters.mockResolvedValue({
        characters: [mockCharacter],
        info: null,
      });

      const result = await searchCharactersByName('');

      expect(result).toHaveLength(1);
    });

    test('returns initial characters for whitespace name', async () => {
      mockFetchCharacters.mockResolvedValue({
        characters: [mockCharacter],
        info: null,
      });

      const result = await searchCharactersByName('   ');

      expect(result).toHaveLength(1);
    });

    test('searches by name when provided', async () => {
      mockFetchCharacters.mockResolvedValue({
        characters: [mockCharacter],
        info: null,
      });

      await searchCharactersByName('Rick');

      expect(mockFetchCharacters).toHaveBeenCalledWith({ name: 'Rick' });
    });

    test('returns empty array on search error', async () => {
      mockFetchCharacters.mockRejectedValue(new Error('Network error'));

      const result = await searchCharactersByName('Rick');

      expect(result).toEqual([]);
    });
  });

  describe('getCharacterById', () => {
    test('returns character from repository', async () => {
      mockFetchCharacterById.mockResolvedValue(mockCharacter);

      const result = await getCharacterById(1);

      expect(result).not.toBeNull();
      expect(result?.name).toBe('Rick Sanchez');
    });

    test('returns null on error', async () => {
      mockFetchCharacterById.mockRejectedValue(new Error('Network error'));

      const result = await getCharacterById(1);

      expect(result).toBeNull();
    });
  });

  describe('CharacterServiceError', () => {
    test('creates error with message and original error', () => {
      const originalError = new Error('Original');
      const error = new CharacterServiceError('Service failed', originalError);

      expect(error.message).toBe('Service failed');
      expect(error.originalError).toBe(originalError);
      expect(error.name).toBe('CharacterServiceError');
    });
  });
});
