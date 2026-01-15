import { fetchCharacters } from '@/repositories';
import { LazyCharacterDashboard } from '@/components/CharacterDashboard';
import Image from 'next/image';

export default async function HomePage() {
  const result = await fetchCharacters();
  if (result.characters.length === 0) {
    return <main><p>Failed to load characters.</p></main>;
  }
  const initialCharacters = result.characters;

  return (
    <main>
      <Image
        src="/images/logo.png"
        alt="Rick and Morty Logo"
        width={260}
        height={84}
        priority
        className="pageLogo"
      />

      <div className="ground-gradient" aria-hidden="true" />

      <LazyCharacterDashboard initialCharacters={initialCharacters} />
    </main>
  );
}
