/**
 * FavoritesPanel Component
 * Displays a list of favorite characters with toggle button
 * 
 * Single Responsibility: Only handles favorites display
 * Extracted from CharacterDashboard for better component organization
 */

import React from 'react';
import { Character } from '@/types';
import styles from './FavoritesPanel.module.css';

interface FavoritesPanelProps {
  /** List of favorite characters */
  favorites: Character[];
  /** Whether the panel is open */
  isOpen: boolean;
  /** Callback to toggle panel open/close */
  onToggle: () => void;
  /** Callback to remove a favorite */
  onRemoveFavorite?: (characterId: number) => void;
}

/**
 * Extracts the first name from a full character name
 */
const getFirstName = (name: string): string => {
  return name.split(' ')[0].toUpperCase();
};

const FavoritesPanel: React.FC<FavoritesPanelProps> = ({
  favorites,
  isOpen,
  onToggle,
  onRemoveFavorite,
}) => {
  return (
    <div className={styles.container}>
      <button
        className={styles.favsButton}
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-controls="favorites-panel"
      >
        FAVS
      </button>

      <div
        id="favorites-panel"
        className={`${styles.favoritesPanel} ${isOpen ? styles.open : ''}`}
        role="region"
        aria-label="Favorite characters"
      >
        {favorites.length > 0 ? (
          <ul className={styles.favsList}>
            {favorites.map((fav) => (
              <li key={fav.id}>
                <span>{getFirstName(fav.name)}</span>
                {onRemoveFavorite && (
                  <button 
                    className={styles.deleteButton}
                    onClick={() => onRemoveFavorite(fav.id)}
                    aria-label={`Remove ${fav.name} from favorites`}
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <polyline points="3 6 5 6 21 6"></polyline>
                      <path d="m19 6-.867 12.142A2 2 0 0 1 16.138 20H7.862a2 2 0 0 1-1.995-1.858L5 6"></path>
                      <path d="M10 11v6"></path>
                      <path d="M14 11v6"></path>
                      <path d="m15 6-.5-2h-5L9 6"></path>
                    </svg>
                  </button>
                )}
              </li>
            ))}
          </ul>
        ) : (
          <p className={styles.emptyMessage}>NO FAVORITES YET</p>
        )}
      </div>
    </div>
  );
};

export default FavoritesPanel;
