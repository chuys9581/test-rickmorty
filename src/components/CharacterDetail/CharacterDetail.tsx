import React from 'react';
import { Character } from 'rickmortyapi/dist/interfaces';
import styles from './CharacterDetail.module.css';

interface CharacterDetailProps {
  character: Character;
}

const CharacterDetail: React.FC<CharacterDetailProps> = ({ character }) => {
  const statusMap = {
    Alive: { text: 'VIVO', cls: styles.statusAlive },
    Dead: { text: 'MUERTO', cls: styles.statusDead },
    unknown: { text: 'DESCONOCIDO', cls: styles.statusUnknown },
  } as const;

  const statusKey = (character.status as keyof typeof statusMap) || 'unknown';
  const { text, cls } = statusMap[statusKey] ?? statusMap.unknown;

  return (
    <div className={styles.detailContainer}>
      <img src={character.image} alt={character.name} className={styles.characterImage} />
      
      <div className={`${styles.liveBadge} ${cls}`} aria-live="polite">
        <span className={styles.liveDot} aria-hidden="true"></span>
        {text}
      </div>

      <div className={styles.infoOverlay}>
        <div className={styles.infoBox}>
          <div className={styles.nameAndSpecies}>
              <h2 className={styles.characterName}>{character.name}</h2>
              <p className={styles.characterSpecies}>{character.species}</p>
          </div>

          <div className={styles.statsGrid}>
            <div className={styles.infoItem}>
              <span className={styles.label}>Origin</span>
              <span className={styles.value}>{character.origin?.name || 'Unknown'}</span>
            </div>
            <div className={styles.infoItem}>
              <span className={styles.label}>Location</span>
              <span className={styles.value}>{character.location?.name || 'Unknown'}</span>
            </div>
            <div className={styles.infoItem}>
              <span className={styles.label}>Gender</span>
              <span className={styles.value}>{character.gender}</span>
            </div>
            <div className={styles.infoItem}>
              <span className={styles.label}>Episodes</span>
              <span className={styles.value}>{character.episode?.length || 0}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CharacterDetail;
