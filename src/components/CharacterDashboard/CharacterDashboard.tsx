/**
 * CharacterDashboard Component
 * Main dashboard orchestrating character list and detail views
 * 
 * Single Responsibility: Only orchestrates child components
 * Dependency Inversion: Uses ViewModels for all business logic
 * 
 * Reduced from 252 lines to ~100 lines through proper separation of concerns
 */

"use client";

import React, { useState, useRef, useCallback } from 'react';
import { Character } from '@/types';
import { useCharacters, useFavorites, useMobileNavigation, useIsMobile } from '@/viewmodels';
import { ArrowButton } from '@/components/ui';
import Image from 'next/image';
import CharacterDetail from '@/components/CharacterDetail/CharacterDetail';
import { CharacterList } from '@/components/CharacterList';
import { FavoritesPanel } from '@/components/FavoritesPanel';
import SearchBar from '@/components/SearchBar/SearchBar';
import styles from './CharacterDashboard.module.css';

interface CharacterDashboardProps {
  initialCharacters: Character[];
}

const SCROLL_AMOUNT = 200;

export default function CharacterDashboard({
  initialCharacters,
}: CharacterDashboardProps) {
  // ViewModels
  const {
    characters,
    selectedCharacter,
    isLoading,
    searchTerm,
    setSearchTerm,
    selectCharacter,
  } = useCharacters({ initialCharacters });

  const { favorites, isFavorite, toggleFavorite, removeFromFavorites } = useFavorites();
  const isMobile = useIsMobile();

  const {
    visibleCharacters,
    canNavigatePrev,
    canNavigateNext,
    navigatePrev,
    navigateNext,
  } = useMobileNavigation({
    characters,
    selectedCharacter,
    onSelectCharacter: selectCharacter,
  });

  // Mobile arrow navigation - navigate between filtered characters
  const currentCharacterIndex = selectedCharacter 
    ? characters.findIndex(c => c.id === selectedCharacter.id) 
    : -1;
  
  const canNavigatePrevCharacter = currentCharacterIndex > 0;
  const canNavigateNextCharacter = currentCharacterIndex < characters.length - 1;
  const shouldShowMobileArrows = characters.length > 1;

  const navigateToPrevCharacter = useCallback(() => {
    if (canNavigatePrevCharacter && characters[currentCharacterIndex - 1]) {
      selectCharacter(characters[currentCharacterIndex - 1]);
    }
  }, [canNavigatePrevCharacter, characters, currentCharacterIndex, selectCharacter]);

  const navigateToNextCharacter = useCallback(() => {
    if (canNavigateNextCharacter && characters[currentCharacterIndex + 1]) {
      selectCharacter(characters[currentCharacterIndex + 1]);
    }
  }, [canNavigateNextCharacter, characters, currentCharacterIndex, selectCharacter]);

  // Local UI state
  const [isFavsPanelOpen, setIsFavsPanelOpen] = useState(false);
  const gridRef = useRef<HTMLDivElement>(null);

  // Handlers
  const handleScroll = useCallback((direction: 'up' | 'down') => {
    if (gridRef.current) {
      const scrollAmount = direction === 'up' ? -SCROLL_AMOUNT : SCROLL_AMOUNT;
      gridRef.current.scrollBy({ top: scrollAmount, behavior: 'smooth' });
    }
  }, []);

  const handleToggleFavsPanel = useCallback(() => {
    setIsFavsPanelOpen((prev) => !prev);
  }, []);

  const handleSearchChange = useCallback((term: string) => {
    setSearchTerm(term);
    setIsFavsPanelOpen(false);
  }, [setSearchTerm]);

  // Mobile favorites limit: max 4 favorites
  const MOBILE_MAX_FAVORITES = 4;
  
  const handleToggleFavorite = useCallback((character: Character) => {
    const isCurrentlyFavorite = isFavorite(character.id);
    
    // If adding a new favorite on mobile, check limit
    if (!isCurrentlyFavorite && isMobile && favorites.length >= MOBILE_MAX_FAVORITES) {
      return; // Don't add more than 4 favorites on mobile
    }
    
    toggleFavorite(character);
  }, [isFavorite, isMobile, favorites.length, toggleFavorite]);

  // Determine which characters to show based on viewport
  const displayCharacters = isMobile ? visibleCharacters : characters;

  return (
    <div className="main-content-wrapper">
      {/* Detail Panel */}
      <div className={styles.detailPanel}>
        {selectedCharacter ? (
          <>
            <CharacterDetail character={selectedCharacter} />
            {isMobile && shouldShowMobileArrows && (
              <>
                <ArrowButton
                  direction="left"
                  onClick={navigateToPrevCharacter}
                  disabled={!canNavigatePrevCharacter}
                  ariaLabel="Anterior"
                  className={`${styles.mobileArrow} ${styles.mobileArrowLeft}`}
                  iconSize={22}
                />
                <ArrowButton
                  direction="right"
                  onClick={navigateToNextCharacter}
                  disabled={!canNavigateNextCharacter}
                  ariaLabel="Siguiente"
                  className={`${styles.mobileArrow} ${styles.mobileArrowRight}`}
                  iconSize={22}
                />
              </>
            )}
          </>
        ) : (
          <p>Selecciona un personaje para ver sus detalles.</p>
        )}
      </div>

      {/* List Panel */}
      <div className={styles.listPanel}>
        <SearchBar searchTerm={searchTerm} onSearchChange={handleSearchChange} />

        {!isMobile && (
          <ArrowButton
            direction="up"
            onClick={() => handleScroll('up')}
            ariaLabel="Scroll up"
            className={`${styles.scrollArrow} ${styles.arrowUp}`}
          />
        )}

        <CharacterList
          ref={gridRef}
          characters={displayCharacters}
          selectedCharacter={selectedCharacter}
          isLoading={isLoading}
          isFavorite={isFavorite}
          onSelectCharacter={selectCharacter}
          onToggleFavorite={handleToggleFavorite}
        />

        {!isMobile && (
          <ArrowButton
            direction="down"
            onClick={() => handleScroll('down')}
            ariaLabel="Scroll down"
            className={`${styles.scrollArrow} ${styles.arrowDown}`}
          />
        )}

        {/* FAVS Panel - at bottom of cards section */}
        <div className={styles.navigation}>
          <FavoritesPanel
            favorites={favorites}
            isOpen={isFavsPanelOpen}
            onToggle={handleToggleFavsPanel}
            onRemoveFavorite={isMobile ? removeFromFavorites : undefined}
          />
        </div>
      </div>

      {/* Rick and Morty image - only visible on mobile, behind everything */}
      <Image
        src="/images/rickmorti.png"
        alt="Rick and Morty"
        width={300}
        height={400}
        className={styles.rickMortyMobile}
      />
    </div>
  );
}
