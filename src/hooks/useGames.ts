import { useState, useEffect } from 'react';
import type { Game } from '../types/game';
import { getGames } from '../services/rawg';


export function useGames(searchQuery?: string, selectedPlatforms?: string[], selectedGenres?: string[]) {
    const [games, setGames] = useState<Game[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const controller = new AbortController();
        const fetchGames = async () => {
            setIsLoading(true);
            setError(null);

            try {
                const gamesData = await getGames(controller.signal, searchQuery, selectedPlatforms, selectedGenres);
                if (controller.signal.aborted) return;
                setGames(gamesData.results);
            } catch (err) {
                if (controller.signal.aborted || (err instanceof DOMException && err.name === 'AbortError') || (err instanceof Error && err.name === 'AbortError')) return;
                setError('Failed to fetch games');
            } finally {
                if (!controller.signal.aborted) { setIsLoading(false); }
            }
        };

        fetchGames();
        return () => {
            controller.abort();
        }
    }, [searchQuery, selectedPlatforms, selectedGenres]);

    return { games, isLoading, error };
}