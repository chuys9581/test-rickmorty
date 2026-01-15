/**
 * CharacterCard Component
 * Displays a character card with image, name, and like button
 * 
 * Dependency Inversion: Receives favorite state and toggle function as props
 * Single Responsibility: Only handles card display and interactions
 * Performance: Memoized to prevent unnecessary re-renders
 */

import React, { memo } from 'react';
import Image from 'next/image';
import { Character } from '@/types';
import { HeartIcon } from '@/components/ui';
import styles from './CharacterCard.module.css';

interface CharacterCardProps {
  /** Character data to display */
  character: Character;
  /** Whether the card is selected */
  isSelected: boolean;
  /** Whether the character is in favorites */
  isFavorite: boolean;
  /** Callback when card is clicked */
  onSelect: (character: Character) => void;
  /** Callback when favorite button is clicked */
  onToggleFavorite: (character: Character) => void;
}

/**
 * Extracts the first name from a full character name
 */
const getFirstName = (name: string): string => {
  return name.split(' ')[0].toUpperCase();
};

const CharacterCard: React.FC<CharacterCardProps> = ({
  character,
  isSelected,
  isFavorite,
  onSelect,
  onToggleFavorite,
}) => {
  const handleLikeClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onToggleFavorite(character);
  };

  const handleCardClick = () => {
    onSelect(character);
  };

  return (
    <div
      className={`${styles.card} ${isSelected ? styles.selected : ''}`}
      onClick={handleCardClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleCardClick();
        }
      }}
      aria-pressed={isSelected}
    >
      <span className={styles.characterName}>
        {getFirstName(character.name)}
      </span>

      <Image
        src={character.image}
        alt={character.name}
        width={300}
        height={300}
        className={styles.characterImage}
        loading="lazy"
      />

      <button
        className={`${styles.likeButton} ${isFavorite ? styles.liked : ''}`}
        onClick={handleLikeClick}
        aria-label={isFavorite ? `Remove ${character.name} from favorites` : `Add ${character.name} to favorites`}
      >
        <HeartIcon size={14} className={styles.heartIcon} />
        Like
      </button>
    </div>
  );
};

export default memo(CharacterCard);
