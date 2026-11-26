import './App.css'
import { GameGrid } from './components/GameGrid';
import { Header } from './components/Header';
import { SearchBar } from './components/SearchBar';
import { mockGames } from './data/game';
import { useState } from 'react';

function App() {

  const [searchQuery, setSearchQuery] = useState('');
  const filteredGames = mockGames.results.filter((game) =>
    game.name.toLowerCase().trim().includes(searchQuery.toLowerCase().trim())
  );



  return (
    <div className="bg-zinc-950 min-h-screen text-white p-6 md:p-10">
      <div className="max-w-6xl mx-auto">
        <Header />
        <SearchBar onSearch={setSearchQuery} />
        {filteredGames.length === 0 ? (
          <p className="text-center text-zinc-400 mt-6">No games found.</p>
        ) : (
          <GameGrid games={filteredGames} />
        )}
      </div>
    </div>
  )
}

export default App
