import { getCharacters } from 'rickmortyapi';
import CharacterDashboard from '@/components/CharacterDashboard/CharacterDashboard';
import Image from 'next/image';

export default async function HomePage() {
  const charactersResponse = await getCharacters();
  if (charactersResponse.status !== 200 || !charactersResponse.data.results) {
    return <main><p>Failed to load characters.</p></main>;
  }
  const initialCharacters = charactersResponse.data.results;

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

      <CharacterDashboard initialCharacters={initialCharacters} />
    </main>
  );
}
