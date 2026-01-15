/**
 * ChevronIcon Component
 * SVG chevron icon for navigation arrows
 */

import React from 'react';

type Direction = 'up' | 'down' | 'left' | 'right';

interface ChevronIconProps {
  /** Direction the chevron points */
  direction: Direction;
  /** Size in pixels */
  size?: number;
  /** Additional CSS class */
  className?: string;
}

const ROTATION_MAP: Record<Direction, string> = {
  up: '0 0 24 24',
  down: '0 0 24 24',
  left: '0 0 24 24',
  right: '0 0 24 24',
};

const POINTS_MAP: Record<Direction, string> = {
  up: '6 15 12 9 18 15',
  down: '6 9 12 15 18 9',
  left: '14 6 8 12 14 18',
  right: '10 6 16 12 10 18',
};

const ChevronIcon: React.FC<ChevronIconProps> = ({
  direction,
  size = 20,
  className,
}) => {
  return (
    <svg
      className={className}
      viewBox={ROTATION_MAP[direction]}
      width={size}
      height={size}
      aria-hidden="true"
    >
      <polyline
        points={POINTS_MAP[direction]}
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export default ChevronIcon;
