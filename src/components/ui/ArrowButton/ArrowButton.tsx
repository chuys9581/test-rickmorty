/**
 * ArrowButton Component
 * Reusable navigation button with arrow icon
 */

import React from 'react';
import { ChevronIcon } from '../Icons';
import styles from './ArrowButton.module.css';

type Direction = 'up' | 'down' | 'left' | 'right';

interface ArrowButtonProps {
  /** Arrow direction */
  direction: Direction;
  /** Click handler */
  onClick: () => void;
  /** Disabled state */
  disabled?: boolean;
  /** Aria label for accessibility */
  ariaLabel: string;
  /** Additional CSS class */
  className?: string;
  /** Icon size in pixels */
  iconSize?: number;
}

const ArrowButton: React.FC<ArrowButtonProps> = ({
  direction,
  onClick,
  disabled = false,
  ariaLabel,
  className,
  iconSize = 20,
}) => {
  return (
    <button
      className={`${styles.arrowButton} ${className ?? ''}`}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
    >
      <ChevronIcon direction={direction} size={iconSize} />
    </button>
  );
};

export default ArrowButton;
