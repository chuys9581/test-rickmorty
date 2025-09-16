import React from 'react';
import { Character } from 'rickmortyapi/dist/interfaces';
import styles from './CharacterCard.module.css';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/store/store';
import { addFavorite, removeFavorite } from '@/store/favoritesSlice';

interface CharacterCardProps {
  character: Character;
  onSelect: (character: Character) => void;
  isSelected: boolean;
}

const CharacterCard: React.FC<CharacterCardProps> = ({ character, onSelect, isSelected }) => {
  const dispatch = useDispatch();
  
  const isFavorite = useSelector((state: RootState) => 
    state.favorites.items.some(fav => fav.id === character.id)
  );

  const handleLikeClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isFavorite) {
      dispatch(removeFavorite({ id: character.id }));
    } else {
      dispatch(addFavorite(character));
    }
  };

  return (
    <div 
      className={`${styles.card} ${isSelected ? styles.selected : ''}`} 
      onClick={() => onSelect(character)}
    >
      <span className={styles.characterName}>
        {character.name.split(' ')[0].toUpperCase()}
      </span>

      <img src={character.image} alt={character.name} className={styles.characterImage} />
      
      <button 
        className={`${styles.likeButton} ${isFavorite ? styles.liked : ''}`} 
        onClick={handleLikeClick}
      >
        <svg
          className={styles.heartIcon}
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
        </svg>
        Like
      </button>
    </div>
  );
};

export default CharacterCard;
