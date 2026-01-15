/// <reference types="jest" />

import { fetchCharacters, fetchCharacterById, fetchCharactersByIds } from '../character.repository';
import { getCharacters, getCharacter } from 'rickmortyapi';

// Mock rickmortyapi
jest.mock('rickmortyapi', () => ({
  getCharacters: jest.fn(),
  getCharacter: jest.fn(),
}));

const mockGetCharacters = getCharacters as jest.MockedFunction<typeof getCharacters>;
const mockGetCharacter = getCharacter as jest.MockedFunction<typeof getCharacter>;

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

const mockCharacter2 = {
  id: 2,
  name: 'Morty Smith',
  status: 'Alive' as const,
  species: 'Human',
  type: '',
  gender: 'Male' as const,
  origin: { name: 'unknown', url: '' },
  location: { name: 'Citadel of Ricks', url: '' },
  image: 'https://rickandmortyapi.com/api/character/avatar/2.jpeg',
  episode: [],
  url: '',
  created: '',
};

describe('character.repository', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('fetchCharacters', () => {
    test('returns characters on successful API response', async () => {
      mockGetCharacters.mockResolvedValue({
        status: 200,
        statusMessage: 'OK',
        data: {
          info: { count: 2, pages: 1, next: null, prev: null },
          results: [mockCharacter, mockCharacter2],
        },
      });

      const result = await fetchCharacters();

      expect(result.characters).toHaveLength(2);
      expect(result.characters[0].name).toBe('Rick Sanchez');
      expect(result.info).not.toBeNull();
    });

    test('returns empty array on failed API response', async () => {
      mockGetCharacters.mockResolvedValue({
        status: 404,
        statusMessage: 'Not Found',
        data: { info: undefined, results: undefined },
      });

      const result = await fetchCharacters();

      expect(result.characters).toEqual([]);
      expect(result.info).toBeNull();
    });

    test('passes search params to API', async () => {
      mockGetCharacters.mockResolvedValue({
        status: 200,
        statusMessage: 'OK',
        data: {
          info: { count: 1, pages: 1, next: null, prev: null },
          results: [mockCharacter],
        },
      });

      await fetchCharacters({ name: 'Rick' });

      expect(mockGetCharacters).toHaveBeenCalledWith({ name: 'Rick' });
    });
  });

  describe('fetchCharacterById', () => {
    test('returns character on successful API response', async () => {
      mockGetCharacter.mockResolvedValue({
        status: 200,
        statusMessage: 'OK',
        data: mockCharacter,
      });

      const result = await fetchCharacterById(1);

      expect(result).not.toBeNull();
      expect(result?.name).toBe('Rick Sanchez');
    });

    test('returns null on failed API response', async () => {
      mockGetCharacter.mockResolvedValue({
        status: 404,
        statusMessage: 'Not Found',
        data: {} as never,
      });

      const result = await fetchCharacterById(999);

      expect(result).toBeNull();
    });
  });

  describe('fetchCharactersByIds', () => {
    test('returns empty array for empty ids', async () => {
      const result = await fetchCharactersByIds([]);

      expect(result).toEqual([]);
      expect(mockGetCharacter).not.toHaveBeenCalled();
    });

    test('returns array of characters for multiple ids', async () => {
      mockGetCharacter.mockResolvedValue({
        status: 200,
        statusMessage: 'OK',
        data: [mockCharacter, mockCharacter2] as never,
      });

      const result = await fetchCharactersByIds([1, 2]);

      expect(result).toHaveLength(2);
    });

    test('returns single character wrapped in array for one id', async () => {
      mockGetCharacter.mockResolvedValue({
        status: 200,
        statusMessage: 'OK',
        data: mockCharacter as never,
      });

      const result = await fetchCharactersByIds([1]);

      expect(result).toHaveLength(1);
      expect(result[0].name).toBe('Rick Sanchez');
    });
  });
});
