import { useState, useEffect } from 'react';
import type { Platform, Genre } from '../types/game';
import { getPlatforms, getGenres } from '../services/rawg';

export function useFilters() {
    const [platforms, setPlatforms] = useState<Platform[]>([]);
    const [genres, setGenres] = useState<Genre[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const controller = new AbortController();
        const loadFilterOptions = async () => {
            setIsLoading(true);
            setError(null);
            try {
                const [platformData, genreData] = await Promise.all([
                    getPlatforms(controller.signal),
                    getGenres(controller.signal)
                ]);
                if (controller.signal.aborted) {
                    return;
                }
                setPlatforms(platformData);
                setGenres(genreData);
            } catch (err) {
                if (controller.signal.aborted || (err instanceof DOMException && err.name === 'AbortError')) {
                    return;
                }
                err instanceof Error ? setError(err.message) : setError('Failed to load filter options.');

            } finally {
                if (!controller.signal.aborted) {
                    setIsLoading(false);
                }
            }
        }

        loadFilterOptions();

        return () => {
            controller.abort();
        };
    }, []);

    return { platforms, genres, isLoading, error };
}