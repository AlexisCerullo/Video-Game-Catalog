import './App.css'
import { GameGrid } from './components/GameGrid';
import { Header } from './components/Header';
import { SearchBar } from './components/SearchBar';
import { useGames } from './hooks/useGames';
import { useState } from 'react';

function App() {

  const [searchQuery, setSearchQuery] = useState('');
  const { games, isLoading, error } = useGames();
  const query = searchQuery.toLowerCase().trim();
  const filteredGames = games.filter((game) =>
    game.name.toLowerCase().trim().includes(query)
  );

  return (
    <div className="bg-zinc-950 min-h-screen text-white p-6 md:p-10">
      <div className="max-w-6xl mx-auto">
        <Header />
        <SearchBar onSearch={setSearchQuery} />
        {isLoading ? (
          <p className="text-center text-zinc-400 mt-6">Loading games...</p>
        ) : error ? (
          <p className="text-center text-red-500 mt-6">{error}</p>
        ) : games.length === 0 ? (
          <p className="text-center text-zinc-400 mt-6">No games in the catalog.</p>
        ) : filteredGames.length === 0 ? (
          <p className="text-center text-zinc-400 mt-6">No games found.</p>
        ) : (
          <GameGrid games={filteredGames} />
        )}
      </div>
    </div>
  )
}

export default App
