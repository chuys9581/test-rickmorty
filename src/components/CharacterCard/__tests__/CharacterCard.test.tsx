/// <reference types="jest" />

import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import CharacterCard from '../CharacterCard';
import { Character } from '@/types';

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

describe('CharacterCard', () => {
  const defaultProps = {
    character: mockCharacter,
    isSelected: false,
    isFavorite: false,
    onSelect: jest.fn(),
    onToggleFavorite: jest.fn(),
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('renders character first name in uppercase', () => {
    render(<CharacterCard {...defaultProps} />);

    expect(screen.getByText('RICK')).toBeInTheDocument();
  });

  test('renders character image with correct alt text', () => {
    render(<CharacterCard {...defaultProps} />);

    const image = screen.getByAltText('Rick Sanchez');
    expect(image).toBeInTheDocument();
    // next/image transforms the src, so we check it contains the original URL
    expect(image.getAttribute('src')).toContain(encodeURIComponent(mockCharacter.image));
  });

  test('calls onSelect when card is clicked', () => {
    const { container } = render(<CharacterCard {...defaultProps} />);

    // Get the card div directly (not the button inside)
    const card = container.querySelector('[role="button"][aria-pressed]');
    fireEvent.click(card!);

    expect(defaultProps.onSelect).toHaveBeenCalledWith(mockCharacter);
  });

  test('calls onSelect when Enter key is pressed', () => {
    const { container } = render(<CharacterCard {...defaultProps} />);

    const card = container.querySelector('[role="button"][aria-pressed]');
    fireEvent.keyDown(card!, { key: 'Enter' });

    expect(defaultProps.onSelect).toHaveBeenCalledWith(mockCharacter);
  });

  test('calls onSelect when Space key is pressed', () => {
    const { container } = render(<CharacterCard {...defaultProps} />);

    const card = container.querySelector('[role="button"][aria-pressed]');
    fireEvent.keyDown(card!, { key: ' ' });

    expect(defaultProps.onSelect).toHaveBeenCalledWith(mockCharacter);
  });

  test('calls onToggleFavorite when like button is clicked', () => {
    render(<CharacterCard {...defaultProps} />);

    const likeButton = screen.getByRole('button', { name: /add rick sanchez to favorites/i });
    fireEvent.click(likeButton);

    expect(defaultProps.onToggleFavorite).toHaveBeenCalledWith(mockCharacter);
    expect(defaultProps.onSelect).not.toHaveBeenCalled();
  });

  test('applies selected class when isSelected is true', () => {
    const { container } = render(<CharacterCard {...defaultProps} isSelected={true} />);

    const card = container.querySelector('[role="button"][aria-pressed]');
    expect(card).toHaveAttribute('aria-pressed', 'true');
  });

  test('has correct aria-label based on favorite state', () => {
    const { rerender } = render(<CharacterCard {...defaultProps} isFavorite={false} />);

    expect(screen.getByRole('button', { name: /add rick sanchez to favorites/i })).toBeInTheDocument();

    rerender(<CharacterCard {...defaultProps} isFavorite={true} />);

    expect(screen.getByRole('button', { name: /remove rick sanchez from favorites/i })).toBeInTheDocument();
  });

  test('renders Like button text', () => {
    render(<CharacterCard {...defaultProps} />);

    expect(screen.getByText('Like')).toBeInTheDocument();
  });
});
