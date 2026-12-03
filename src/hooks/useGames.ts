import { useState, useEffect} from 'react';
import type { Game } from '../types/game';
import { getGames } from '../services/rawg';


export function useGames(searchQuery?: string) {
    const [games, setGames] = useState<Game[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const controller = new AbortController();
        const fetchGames = async () => {
            setIsLoading(true);
            setError(null);

            try {
                const gamesData = await getGames(controller.signal, searchQuery);
                setGames(gamesData.results);
            } catch (err) {
                if (err instanceof Error && err.name === 'AbortError') {
                    console.log('Fetch aborted');
                    return;
                }
                setError('Failed to fetch games');
            } finally {
                if (!controller.signal.aborted) {
                setIsLoading(false);
                }
            }
        };

        fetchGames();
        return () => {
            controller.abort();
        }
    }, [searchQuery]);

    return {games, isLoading, error};
}