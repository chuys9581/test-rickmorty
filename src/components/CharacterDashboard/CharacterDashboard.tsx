"use client";

import { useState, useEffect, useRef } from "react";
import { getCharacters } from "rickmortyapi";
import { Character } from "rickmortyapi/dist/interfaces";
import styles from "./CharacterDashboard.module.css";
import { useSelector } from "react-redux";
import { RootState } from "@/store/store";
import CharacterDetail from "../CharacterDetail/CharacterDetail";
import CharacterCard from "../CharacterCard/CharacterCard";
import SearchBar from "../SearchBar/SearchBar";

interface CharacterDashboardProps {
  initialCharacters: Character[];
}

export default function CharacterDashboard({
  initialCharacters,
}: CharacterDashboardProps) {
  const [characters, setCharacters] = useState<Character[]>(initialCharacters);
  const [selectedCharacter, setSelectedCharacter] = useState<Character | null>(
    null
  );
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [isFavsPanelOpen, setIsFavsPanelOpen] = useState(false);
  const gridRef = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState(false);
  const [mobileStartIndex, setMobileStartIndex] = useState(0);
  const favoriteCharacters = useSelector(
    (state: RootState) => state.favorites.items
  );

  useEffect(() => {
    if (initialCharacters.length > 0 && !selectedCharacter) {
      setSelectedCharacter(initialCharacters[0]);
    }
  }, [initialCharacters, selectedCharacter]);

  useEffect(() => {
    const handler = setTimeout(async () => {
      setIsFavsPanelOpen(false);

      if (searchTerm) {
        setLoading(true);
        const response = await getCharacters({ name: searchTerm });
        if (response.status === 200 && response.data.results) {
          setCharacters(response.data.results);
        } else {
          setCharacters([]);
        }
        setLoading(false);
      } else {
        setCharacters(initialCharacters);
      }
      setMobileStartIndex(0);
    }, 500);

    return () => clearTimeout(handler);
  }, [searchTerm, initialCharacters]);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 768px)");
    const set = () => setIsMobile(mq.matches);
    set();
    mq.addEventListener
      ? mq.addEventListener("change", set)
      : mq.addListener(set);
    return () =>
      mq.removeEventListener
        ? mq.removeEventListener("change", set)
        : mq.removeListener(set);
  }, []);

  useEffect(() => {
    if (!isMobile || !selectedCharacter) return;
    const idx = characters.findIndex((c) => c.id === selectedCharacter.id);
    if (idx === -1) return;

    const maxStart = Math.max(0, characters.length - 2);
    if (idx < mobileStartIndex) {
      setMobileStartIndex(idx);
    } else if (idx > mobileStartIndex + 1) {
      setMobileStartIndex(Math.min(idx - 1, maxStart));
    }
  }, [isMobile, selectedCharacter, characters, mobileStartIndex]);

  const handleScroll = (direction: "up" | "down") => {
    if (gridRef.current) {
      const scrollAmount = direction === "up" ? -200 : 200;
      gridRef.current.scrollBy({ top: scrollAmount, behavior: "smooth" });
    }
  };

  const maxMobileStart = Math.max(0, characters.length - 2);

  const handleMobileNav = (dir: "prev" | "next") => {
    setMobileStartIndex((prev) => {
      const maxMobileStart = Math.max(0, characters.length - 2);
      const next =
        dir === "next"
          ? Math.min(prev + 1, maxMobileStart)
          : Math.max(prev - 1, 0);

      const newVisible = characters.slice(next, next + 2);

      setSelectedCharacter(newVisible[0] ?? null);

      return next;
    });
  };

  const visibleCharacters = isMobile
    ? characters.slice(mobileStartIndex, mobileStartIndex + 2)
    : characters;

  return (
    <div className="main-content-wrapper">
      <div className={styles.detailPanel}>
        {selectedCharacter ? (
          <>
            <CharacterDetail character={selectedCharacter} />
            {isMobile && (
              <>
                <button
                  aria-label="Anterior"
                  className={`${styles.mobileArrow} ${styles.mobileArrowLeft}`}
                  onClick={() => handleMobileNav("prev")}
                  disabled={mobileStartIndex <= 0}
                >
                  <svg viewBox="0 0 24 24" width="22" height="22">
                    <polyline
                      points="14 6 8 12 14 18"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>

                <button
                  aria-label="Siguiente"
                  className={`${styles.mobileArrow} ${styles.mobileArrowRight}`}
                  onClick={() => handleMobileNav("next")}
                  disabled={mobileStartIndex >= maxMobileStart}
                >
                  <svg viewBox="0 0 24 24" width="22" height="22">
                    <polyline
                      points="10 6 16 12 10 18"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
              </>
            )}
          </>
        ) : (
          <p>Selecciona un personaje para ver sus detalles.</p>
        )}
      </div>
      <div className={styles.listPanel}>
        <SearchBar searchTerm={searchTerm} onSearchChange={setSearchTerm} />
        {!isMobile && (
          <button
            className={`${styles.scrollArrow} ${styles.arrowUp}`}
            onClick={() => handleScroll("up")}
            aria-label="Scroll up"
          >
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
              <polyline
                points="6 15 12 9 18 15"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        )}

        <div className={styles.characterGrid} ref={gridRef}>
          {loading ? (
            <p>Buscando...</p>
          ) : visibleCharacters.length > 0 ? (
            visibleCharacters.map((char) => (
              <CharacterCard
                key={char.id}
                character={char}
                onSelect={setSelectedCharacter}
                isSelected={selectedCharacter?.id === char.id}
              />
            ))
          ) : (
            <p>No se encontraron personajes.</p>
          )}
        </div>

        {!isMobile && (
          <button
            className={`${styles.scrollArrow} ${styles.arrowDown}`}
            onClick={() => handleScroll("down")}
            aria-label="Scroll down"
          >
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
              <polyline
                points="6 9 12 15 18 9"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        )}

        <div className={styles.navigation}>
          <button
            className={styles.favsButton}
            onClick={() => setIsFavsPanelOpen(!isFavsPanelOpen)}
          >
            FAVS
          </button>

          <div
            className={`${styles.favoritesPanel} ${
              isFavsPanelOpen ? styles.open : ""
            }`}
          >
            <ul className={styles.favsList}>
              {favoriteCharacters.length > 0 ? (
                favoriteCharacters.map((fav) => (
                  <li key={fav.id}>{fav.name.split(" ")[0].toUpperCase()}</li>
                ))
              ) : (
                <li>NO FAVORITES YET</li>
              )}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
