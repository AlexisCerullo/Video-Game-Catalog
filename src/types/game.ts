export interface RawgPaginatedResponse<T> {
    count: number;
    next: string | null;
    previous: string | null;
    results: T[];
}

export interface Genre {
    id: number;
    name: string;
    slug: string;   
}

export type GenresResponse = RawgPaginatedResponse<Genre>;

export interface Platform {
    id: number;
    name: string;
    slug: string;
}

export interface ParentPlatform {
    platform: Platform;
}

export type PlatformsResponse = RawgPaginatedResponse<Platform>;

export interface Game {
    id: number;
    slug: string;
    name: string;
    released: string | null;
    background_image: string | null;
    rating: number;
    metacritic: number | null;
    parent_platforms: ParentPlatform[];
    genres: Genre[];
}

export interface GameDetail extends Game {
    description: string;
    description_raw?: string | null;
    developers: { name: string }[] | null;
    publishers: { name: string }[] | null;
    website: string | null;
}

export type GamesResponse = RawgPaginatedResponse<Game>;