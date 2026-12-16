import { GameGrid } from '../components/GameGrid';
import { Header } from '../components/Header';
import { SearchBar } from '../components/SearchBar';
import { GameFilters } from '../components/GameFilters';
import { useGames } from '../hooks/useGames';
import { useFilters } from '../hooks/useFilters';
import { useState } from 'react';

export function HomePage() {

    const [searchQuery, setSearchQuery] = useState('');
    const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>([]);
    const [selectedGenres, setSelectedGenres] = useState<string[]>([]);
    const { platforms, genres } = useFilters();
    const { games, isLoading, error } = useGames(searchQuery, selectedPlatforms, selectedGenres);

    const handleTogglePlatform = (platformId: string) => {
        setSelectedPlatforms((prevSelectedPlatforms) => {
            if (prevSelectedPlatforms.includes(platformId)) {
                return prevSelectedPlatforms.filter((id) => id !== platformId);
            } else {
                return [...prevSelectedPlatforms, platformId];
            }
        });
    }

    const handleToggleGenre = (genreId: string) => {
        setSelectedGenres((prevSelectedGenres) => {
            if (prevSelectedGenres.includes(genreId)) {
                return prevSelectedGenres.filter((id) => id !== genreId);
            } else {
                return [...prevSelectedGenres, genreId];
            }
        });
    }

    const handleClearFilters = () => {
        setSelectedPlatforms([]);
        setSelectedGenres([]);
    }

      return (
        <div className="bg-zinc-950 min-h-screen text-white p-6 md:p-10">
          <div className="max-w-6xl mx-auto">
            <Header />
            <SearchBar onSearch={setSearchQuery} />
            <GameFilters
              platforms={platforms}
              genres={genres}
              selectedPlatforms={selectedPlatforms}
              selectedGenres={selectedGenres}
              onTogglePlatform={handleTogglePlatform}
              onToggleGenre={handleToggleGenre}
              onClearFilters={handleClearFilters}
            />
            {isLoading ? (
              <p className="text-center text-zinc-400 mt-6">Loading games...</p>
            ) : error ? (
              <p className="text-center text-red-500 mt-6">{error}</p>
            ) : games.length === 0 && (searchQuery.trim().length > 0 || selectedPlatforms.length > 0 || selectedGenres.length > 0) ? (
              <p className="text-center text-zinc-400 mt-6">No games found.</p>
            ) : games.length > 0 ? (
              <GameGrid games={games} />
            ) : <p className="text-center text-zinc-400 mt-6"> No games in the catalog.</p>}
          </div>
        </div>
      )
}