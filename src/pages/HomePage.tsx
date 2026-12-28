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
  const [isFiltersOpen, setIsFiltersOpen] = useState(false);

  const activeFiltersCount = selectedPlatforms.length + selectedGenres.length;
  const hasActiveCriteria = (searchQuery.trim().length > 0 || activeFiltersCount > 0);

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
      <div className="max-w-6xl mx-auto space-y-6">
        <Header />
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center">
            <SearchBar onSearch={setSearchQuery} className="flex-1"/>
            <button aria-expanded={isFiltersOpen} className={isFiltersOpen ? "bg-zinc-800 border border-zinc-600 rounded-xl px-4 py-2.5" : "bg-zinc-900 border border-zinc-800 rounded-xl px-4 py-2.5 hover:border-zinc-700 hover:bg-zinc-800/70 "} type="button" onClick={ () => setIsFiltersOpen(prev => !prev)}>
              Filters{activeFiltersCount > 0 ? <span className="text-emerald-300 text-xs font-medium px-2 py-0.5 rounded-full">: {activeFiltersCount}</span> : null}
            </button>
          </div>
          {isFiltersOpen ? (
            <div className="bg-zinc-900/70 border border-zinc-800 rounded-2xl p-4 md:p-5">
              <GameFilters
                platforms={platforms}
                genres={genres}
                selectedPlatforms={selectedPlatforms}
                selectedGenres={selectedGenres}
                onTogglePlatform={handleTogglePlatform}
                onToggleGenre={handleToggleGenre}
                onClearFilters={handleClearFilters}
              />
            </div>) : null}
        </div>
        {isLoading ? (
          <p className="text-center text-zinc-400 mt-6">Loading games...</p>
        ) : error ? (
          <p className="text-center text-red-500 mt-6">{error}</p>
        ) : games.length === 0 && hasActiveCriteria ? (
          <p className="text-center text-zinc-400 mt-6">No games found.</p>
        ) : games.length > 0 ? (
          <GameGrid games={games} />
        ) : <p className="text-center text-zinc-400 mt-6"> No games in the catalog.</p>}
      </div>
    </div>
  )
}