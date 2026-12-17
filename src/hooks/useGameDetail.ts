import { useState, useEffect } from 'react';
import type { GameDetail } from '../types/game';

export function useGameDetail(id: string | undefined) {
    const [gameDetail, setGameDetail] = useState<GameDetail | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (!id) {
            setGameDetail(null);
            setIsLoading(false);
            setError('No game ID provided');
            return;
        }

        setIsLoading(true);
        setError(null);

        fetch(`https://api.rawg.io/api/games/${id}?key=${import.meta.env.VITE_RAWG_API_KEY}`)
            .then((response) => {
                if (!response.ok) {
                    throw new Error(`Failed to fetch game details: ${response.statusText}`);
                }
                return response.json();
            })
            .then((data: GameDetail) => {
                setGameDetail(data);
            })
            .catch((error: Error) => {
                setError(error.message);
                setGameDetail(null);
            })
            .finally(() => {
                setIsLoading(false);
            });
    }, [id]);

    return { gameDetail, isLoading, error };
};