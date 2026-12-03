import type { Platform, Genre } from '../types/game';

interface GameFiltersProps {
    selectedPlatforms: string[];
    selectedGenres: string[];
    platforms: Platform[];
    genres: Genre[];
    onTogglePlatform: (platformId: string) => void;
    onToggleGenre: (genreId: string) => void;
    onClearFilters: () => void;
}

export const GameFilters = ({ selectedPlatforms, selectedGenres, platforms, genres, onTogglePlatform, onToggleGenre, onClearFilters }: GameFiltersProps) => {
    return (
        <>
            <label className="block mb-2 font-semibold">Filters</label>
            <p>Platforms</p>
            <div className="flex flex-wrap gap-2">
                {platforms.map((platform) => {
                    const isSelected = selectedPlatforms.includes(String(platform.id));
                    return (
                        <button
                            key={String(platform.id)}
                            type="button"
                            className={`px-3 py-1 rounded-full text-sm transition-colors ${isSelected ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-800'}`}
                            aria-pressed={isSelected}
                            onClick={() => onTogglePlatform(String(platform.id))}
                        >
                            {platform.name}
                        </button>
                    );
                })}
            </div>
            <p>Genres</p>
            <div className="flex flex-wrap gap-2">
                {genres.map((genre) => {
                    const isSelected = selectedGenres.includes(String(genre.id));
                    return (
                        <button
                            key={String(genre.id)}
                            type="button"
                            className={`px-3 py-1 rounded-full text-sm transition-colors ${isSelected ? 'bg-emerald-600 text-white' : 'bg-gray-200 text-gray-800'}`}
                            aria-pressed={isSelected}
                            onClick={() => onToggleGenre(String(genre.id))}
                        >
                            {genre.name}
                        </button>
                    );
                })}
            </div>
            {selectedPlatforms.length > 0 || selectedGenres.length > 0 ? (
                <button type="button" onClick={onClearFilters} className="mt-3 inline-block bg-red-500 text-white px-2 py-1 rounded-full">
                    Clear Filters
                </button>
            ) : null}
        </>
    );
};