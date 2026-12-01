import type { GamesResponse } from '../types/game';

export async function getGames(signal?: AbortSignal): Promise<GamesResponse> {
    
    const key = import.meta.env.VITE_RAWG_API_KEY;

    const page_size = 20;
    
    if (!key) {
        throw new Error('ERROR: API KEY NOT FOUND.');
    }

    await new Promise((resolve) => setTimeout(resolve, 1000));
    
    const response = await fetch(`https://api.rawg.io/api/games?key=${key}&page_size=${page_size}`, { signal });

    if (response.ok) {
        try {
            const data: GamesResponse = await response.json();
            return data;
        } catch (error) {
            throw new Error('ERROR: Failed to parse JSON response.');
        }
    } else {
        throw new Error(`ERROR: ${response.status} ${response.statusText}`);
    }

}  