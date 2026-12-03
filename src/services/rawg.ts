import type { GamesResponse, Platform, PlatformsResponse, Genre, GenresResponse } from '../types/game';



async function fetchRawg<T>(url: string, urlParams?: URLSearchParams, signal?: AbortSignal): Promise<T> {

    const key = import.meta.env.VITE_RAWG_API_KEY;

    if (!key) {
        throw new Error('ERROR: API KEY NOT FOUND.');
    }

    const queryParams = new URLSearchParams(urlParams);
        queryParams.set('key', key);


    const response = await fetch(`https://api.rawg.io/api/${url}?${queryParams.toString()}`, { signal });

    if (response.ok) {
        try {
            const data: T = await response.json();
            return data;
        } catch (error) {
            throw new Error('ERROR: Failed to parse JSON response.');
        }
    } else {
        throw new Error(`ERROR: ${response.status} ${response.statusText}`);
    }

}

export async function getGames(signal?: AbortSignal, search?: string, selectedPlatforms?: string[], selectedGenres?: string[]): Promise<GamesResponse> {

    const page_size = 20;

    const urlParams = new URLSearchParams();
    urlParams.append('page_size', page_size.toString());

    const trimmedSearch = search?.trim();
    if (trimmedSearch && trimmedSearch.length > 0) {
        urlParams.append('search', trimmedSearch);
    }

    if (selectedPlatforms && selectedPlatforms.length > 0) {
        urlParams.append('platforms', selectedPlatforms.join(','));
    }

    if (selectedGenres && selectedGenres.length > 0) {
        urlParams.append('genres', selectedGenres.join(','));
    }

    return fetchRawg<GamesResponse>('games', urlParams, signal);


}

export async function getPlatforms(signal?: AbortSignal): Promise<Platform[]> {

    const data = await fetchRawg<PlatformsResponse>('platforms', undefined, signal);
    return data.results;
}

export async function getGenres(signal?: AbortSignal): Promise<Genre[]> {

    const data = await fetchRawg<GenresResponse>('genres', undefined, signal);
    return data.results;
}