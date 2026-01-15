/**
 * SearchIcon Component
 * SVG search icon for search bar
 */

import React from 'react';

interface SearchIconProps {
  /** Size in pixels */
  size?: number;
  /** Additional CSS class */
  className?: string;
}

const SearchIcon: React.FC<SearchIconProps> = ({ size = 24, className }) => {
  return (
    <svg
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="11" cy="11" r="8" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
  );
};

export default SearchIcon;
