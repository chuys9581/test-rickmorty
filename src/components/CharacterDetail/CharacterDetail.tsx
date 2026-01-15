/**
 * CharacterDetail Component
 * Displays detailed information about a character
 * 
 * Single Responsibility: Only handles character detail display
 * Uses UI components for atomic elements
 * Performance: Memoized to prevent unnecessary re-renders
 */

import React, { memo } from 'react';
import Image from 'next/image';
import { Character } from '@/types';
import { StatusBadge } from '@/components/ui';
import styles from './CharacterDetail.module.css';

interface CharacterDetailProps {
  /** Character to display */
  character: Character;
}

type CharacterStatus = 'Alive' | 'Dead' | 'unknown';

/**
 * Safely maps API status to component status type
 */
const getStatusType = (status: string): CharacterStatus => {
  if (status === 'Alive' || status === 'Dead') {
    return status;
  }
  return 'unknown';
};

const CharacterDetail: React.FC<CharacterDetailProps> = ({ character }) => {
  const statusType = getStatusType(character.status);

  return (
    <div className={styles.detailContainer}>
      <Image
        src={character.image}
        alt={character.name}
        width={300}
        height={300}
        className={styles.characterImage}
        priority
      />

      <StatusBadge
        status={statusType}
        className={styles.liveBadge}
      />

      <div className={styles.infoOverlay}>
        <div className={styles.infoBox}>
          <div className={styles.nameAndSpecies}>
            <h2 className={styles.characterName}>{character.name}</h2>
            <p className={styles.characterSpecies}>{character.species}</p>
          </div>

          <div className={styles.statsGrid}>
            <InfoItem label="Origin" value={character.origin?.name ?? 'Unknown'} />
            <InfoItem label="Location" value={character.location?.name ?? 'Unknown'} />
            <InfoItem label="Gender" value={character.gender} />
            <InfoItem label="Episodes" value={String(character.episode?.length ?? 0)} />
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * InfoItem Component
 * Displays a label-value pair in the stats grid
 */
interface InfoItemProps {
  label: string;
  value: string;
}

const InfoItem: React.FC<InfoItemProps> = ({ label, value }) => (
  <div className={styles.infoItem}>
    <span className={styles.label}>{label}</span>
    <span className={styles.value}>{value}</span>
  </div>
);

export default memo(CharacterDetail);
