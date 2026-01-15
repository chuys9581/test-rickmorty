/**
 * CharacterList Component
 * Renders a grid of character cards
 * 
 * Single Responsibility: Only handles list rendering
 * Interface Segregation: Clean props interface for what the component needs
 */

import React, { forwardRef } from 'react';
import { Character } from '@/types';
import CharacterCard from '@/components/CharacterCard/CharacterCard';
import styles from './CharacterList.module.css';

interface CharacterListProps {
  /** Characters to display */
  characters: Character[];
  /** Currently selected character */
  selectedCharacter: Character | null;
  /** Whether data is loading */
  isLoading: boolean;
  /** Check if a character is favorite */
  isFavorite: (characterId: number) => boolean;
  /** Callback when a character is selected */
  onSelectCharacter: (character: Character) => void;
  /** Callback when favorite is toggled */
  onToggleFavorite: (character: Character) => void;
}

const CharacterList = forwardRef<HTMLDivElement, CharacterListProps>(
  (
    {
      characters,
      selectedCharacter,
      isLoading,
      isFavorite,
      onSelectCharacter,
      onToggleFavorite,
    },
    ref
  ) => {
    if (isLoading) {
      return (
        <div className={styles.listContainer}>
          <p className={styles.loadingMessage}>Buscando...</p>
        </div>
      );
    }

    if (characters.length === 0) {
      return (
        <div className={styles.listContainer}>
          <p className={styles.emptyMessage}>No se encontraron personajes.</p>
        </div>
      );
    }

    return (
      <div className={styles.listContainer} ref={ref}>
        {characters.map((character) => (
          <CharacterCard
            key={character.id}
            character={character}
            isSelected={selectedCharacter?.id === character.id}
            isFavorite={isFavorite(character.id)}
            onSelect={onSelectCharacter}
            onToggleFavorite={onToggleFavorite}
          />
        ))}
      </div>
    );
  }
);

CharacterList.displayName = 'CharacterList';

export default CharacterList;
