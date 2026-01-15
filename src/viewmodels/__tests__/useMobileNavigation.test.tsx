/// <reference types="jest" />

import { renderHook, act, waitFor } from '@testing-library/react';
import { useMobileNavigation } from '../useMobileNavigation';
import { Character } from '@/types';

// Mock characters for testing
const createMockCharacter = (id: number, name: string): Character => ({
  id,
  name,
  status: 'Alive',
  species: 'Human',
  type: '',
  gender: 'Male',
  origin: { name: 'Earth', url: '' },
  location: { name: 'Earth', url: '' },
  image: `https://rickandmortyapi.com/api/character/avatar/${id}.jpeg`,
  episode: [],
  url: '',
  created: '',
});

const mockCharacters: Character[] = [
  createMockCharacter(1, 'Rick Sanchez'),
  createMockCharacter(2, 'Morty Smith'),
  createMockCharacter(3, 'Summer Smith'),
  createMockCharacter(4, 'Beth Smith'),
  createMockCharacter(5, 'Jerry Smith'),
];

describe('useMobileNavigation', () => {
  const mockOnSelectCharacter = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('initializes with correct visible characters', () => {
    const { result } = renderHook(() =>
      useMobileNavigation({
        characters: mockCharacters,
        selectedCharacter: mockCharacters[0],
        onSelectCharacter: mockOnSelectCharacter,
        visibleCount: 2,
      })
    );

    expect(result.current.startIndex).toBe(0);
    expect(result.current.visibleCharacters).toHaveLength(2);
    expect(result.current.visibleCharacters[0].id).toBe(1);
    expect(result.current.visibleCharacters[1].id).toBe(2);
  });

  test('canNavigatePrev is false at start', () => {
    const { result } = renderHook(() =>
      useMobileNavigation({
        characters: mockCharacters,
        selectedCharacter: mockCharacters[0],
        onSelectCharacter: mockOnSelectCharacter,
      })
    );

    expect(result.current.canNavigatePrev).toBe(false);
  });

  test('canNavigateNext is true when more items exist', () => {
    const { result } = renderHook(() =>
      useMobileNavigation({
        characters: mockCharacters,
        selectedCharacter: mockCharacters[0],
        onSelectCharacter: mockOnSelectCharacter,
        visibleCount: 2,
      })
    );

    expect(result.current.canNavigateNext).toBe(true);
  });

  test('navigateNext calls onSelectCharacter with next character', async () => {
    const { result } = renderHook(() =>
      useMobileNavigation({
        characters: mockCharacters,
        selectedCharacter: mockCharacters[0],
        onSelectCharacter: mockOnSelectCharacter,
        visibleCount: 2,
      })
    );

    act(() => {
      result.current.navigateNext();
    });

    await waitFor(() => {
      expect(mockOnSelectCharacter).toHaveBeenCalledWith(mockCharacters[1]);
    });
  });

  test('navigatePrev calls onSelectCharacter', async () => {
    // Start at position 2 by selecting a character later in the list
    const { result } = renderHook(() =>
      useMobileNavigation({
        characters: mockCharacters,
        selectedCharacter: mockCharacters[3], // Start with Beth selected
        onSelectCharacter: mockOnSelectCharacter,
        visibleCount: 2,
      })
    );

    // Navigate backward
    act(() => {
      result.current.navigatePrev();
    });

    await waitFor(() => {
      expect(mockOnSelectCharacter).toHaveBeenCalled();
    });
  });

  test('handles empty character list', () => {
    const { result } = renderHook(() =>
      useMobileNavigation({
        characters: [],
        selectedCharacter: null,
        onSelectCharacter: mockOnSelectCharacter,
      })
    );

    expect(result.current.visibleCharacters).toEqual([]);
    expect(result.current.canNavigatePrev).toBe(false);
    expect(result.current.canNavigateNext).toBe(false);
  });

  test('custom visibleCount works correctly', () => {
    const { result } = renderHook(() =>
      useMobileNavigation({
        characters: mockCharacters,
        selectedCharacter: mockCharacters[0],
        onSelectCharacter: mockOnSelectCharacter,
        visibleCount: 3,
      })
    );

    expect(result.current.visibleCharacters).toHaveLength(3);
    expect(result.current.visibleCharacters[0].id).toBe(1);
    expect(result.current.visibleCharacters[1].id).toBe(2);
    expect(result.current.visibleCharacters[2].id).toBe(3);
  });

  test('resetNavigation is a function', () => {
    const { result } = renderHook(() =>
      useMobileNavigation({
        characters: mockCharacters,
        selectedCharacter: mockCharacters[0],
        onSelectCharacter: mockOnSelectCharacter,
        visibleCount: 2,
      })
    );

    expect(typeof result.current.resetNavigation).toBe('function');
  });
});
