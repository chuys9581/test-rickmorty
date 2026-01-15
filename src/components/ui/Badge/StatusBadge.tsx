/**
 * StatusBadge Component
 * Displays character status with colored indicator
 */

import React from 'react';
import styles from './Badge.module.css';

type Status = 'Alive' | 'Dead' | 'unknown';

interface StatusBadgeProps {
  /** Character status */
  status: Status;
  /** Additional CSS class */
  className?: string;
}

const STATUS_CONFIG: Record<Status, { text: string; styleClass: string }> = {
  Alive: { text: 'VIVO', styleClass: styles.alive },
  Dead: { text: 'MUERTO', styleClass: styles.dead },
  unknown: { text: 'DESCONOCIDO', styleClass: styles.unknown },
};

const StatusBadge: React.FC<StatusBadgeProps> = ({ status, className }) => {
  const config = STATUS_CONFIG[status] ?? STATUS_CONFIG.unknown;

  return (
    <div
      className={`${styles.badge} ${config.styleClass} ${className ?? ''}`}
      aria-live="polite"
    >
      <span className={styles.dot} aria-hidden="true" />
      {config.text}
    </div>
  );
};

export default StatusBadge;
