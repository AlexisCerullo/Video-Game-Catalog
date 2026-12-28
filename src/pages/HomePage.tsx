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
            <SearchBar onSearch={setSearchQuery} className="flex-1 sm:flex-row" />
            <button aria-expanded={isFiltersOpen} className={isFiltersOpen ? "bg-zinc-800 border border-zinc-600 rounded-xl px-4 py-2.5 inline-flex items-center justify-center gap-2 shrink-0 cursor-pointer" : "bg-zinc-900 border border-zinc-800 rounded-xl px-4 py-2.5 hover:border-zinc-700 hover:bg-zinc-800/70 inline-flex items-center justify-center gap-2 shrink-0 cursor-pointer"} type="button" onClick={() => setIsFiltersOpen(prev => !prev)}>
              Filters{activeFiltersCount > 0 ? <span className="bg-emerald-500/20 ml-2 text-emerald-300 text-xs font-medium px-2 py-0.5 rounded-full">: {activeFiltersCount}</span> : null}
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
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
            {Array.from({ length: 6 }).map((_, index) => (
              <div
                key={index}
                className="bg-zinc-900 rounded-xl overflow-hidden border border-zinc-800 animate-pulse"
              >
                <div className="w-full h-48 bg-zinc-800" />
                <div className="p-4 space-y-3">
                  <div className="h-5 w-3/4 rounded bg-zinc-800" />
                  <div className="h-4 w-1/2 rounded bg-zinc-800/80" />
                  <div className="h-6 w-24 rounded-md bg-zinc-800/70" />
                  <div className="flex flex-wrap gap-2 pt-1">
                    <div className="h-5 w-14 rounded-md bg-zinc-800" />
                    <div className="h-5 w-16 rounded-md bg-zinc-800" />
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <div className="h-5 w-12 rounded-md bg-zinc-800" />
                    <div className="h-5 w-14 rounded-md bg-zinc-800" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : error ? (
          <div className="mt-6 bg-zinc-900/70 border border-red-900/60 rounded-2xl p-6 md:p-8 text-center space-y-4">
            <div className="space-y-1.5">
              <h2 className="text-lg font-semibold text-red-300">
                No se pudo cargar el catálogo
              </h2>
              <p className="text-sm text-zinc-300">{error}</p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="bg-zinc-800 hover:bg-zinc-700 text-zinc-100 text-sm font-medium px-4 py-2 rounded-lg border border-zinc-700 transition-colors cursor-pointer"
              >
                Reintentar
              </button>
              {activeFiltersCount > 0 && (
                <button
                  type="button"
                  onClick={handleClearFilters}
                  className="text-sm text-zinc-300 hover:text-white px-4 py-2 rounded-lg border border-zinc-800 transition-colors cursor-pointer"
                >
                  Limpiar filtros
                </button>
              )}
            </div>
          </div>
        ) : games.length === 0 && hasActiveCriteria ? (
          <div className="mt-6 bg-zinc-900/70 border border-zinc-800 rounded-2xl p-6 md:p-8 text-center space-y-4">
            <div className="space-y-1.5">
              <h2 className="text-lg font-semibold text-zinc-100">
                No se encontraron juegos
              </h2>
              <p className="text-sm text-zinc-400">
                Probá con otro término de búsqueda o ajustá las plataformas y géneros seleccionados.
              </p>
            </div>
            {activeFiltersCount > 0 && (
              <button
                type="button"
                onClick={handleClearFilters}
                className="bg-zinc-800 hover:bg-zinc-700 text-zinc-100 text-sm font-medium px-4 py-2 rounded-lg border border-zinc-700 transition-colors cursor-pointer"
              >
                Limpiar filtros ({activeFiltersCount})
              </button>
            )}
          </div>
        ) : games.length > 0 ? (
          <GameGrid games={games} />
        ) : <div className="mt-6 bg-zinc-900/70 border border-red-900/60 rounded-2xl p-6 md:p-8 text-center space-y-4">
          <p className="text-center text-zinc-400 mt-6"> No games in the catalog.</p>
        </div>}
      </div>
    </div>
  )
}