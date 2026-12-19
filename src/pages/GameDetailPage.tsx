import { Link, useParams } from "react-router-dom";
import { useGameDetail } from "../hooks/useGameDetail";

export function GameDetailPage() {
    const { id } = useParams();
    const { gameDetail, isLoading, error } = useGameDetail(id);

    if (isLoading) {
        return (<div className="bg-zinc-950 min-h-screen text-white p-6 md:p-10">
            <div className=" max-w-6xl mx-auto animate-pulse">
                <div className="h-9 w-36 bg-zinc-800/80 rounded-lg mb-6"></div>
                <div className="h-64 md:h-96 bg-zinc-800/80 rounded-2xl mb-8"></div>
                <div className="h-9 w-2/3 bg-zinc-800/80 rounded-lg mb-4"></div>
                <div className="flex gap-2 mb-8">
                    <span className="h-6 w-20 bg-zinc-800/80 rounded-full"></span>
                    <span className="h-6 w-20 bg-zinc-800/80 rounded-full"></span>
                    <span className="h-6 w-20 bg-zinc-800/80 rounded-full"></span>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
                    <div className="lg:col-span-2 space-y-3">
                        <div className="h-5 bg-zinc-800/80 rounded w-24 mb-2"></div>
                        <div className="h-4 bg-zinc-800/80 rounded w-full"></div>
                        <div className="h-4 bg-zinc-800/80 rounded w-11/12"></div>
                        <div className="h-4 bg-zinc-800/80 rounded w-5/6"></div>
                        <div className="h-4 bg-zinc-800/80 rounded w-3/4"></div>
                    </div>
                    <div className="bg-zinc-900/70 border border-zinc-800 rounded-2xl p-6 space-y-4">
                        <div className="h-4 bg-zinc-800/80 rounded w-3/4"></div>
                        <div className="h-4 bg-zinc-800/80 rounded w-2/3"></div>
                        <div className="h-4 bg-zinc-800/80 rounded w-4/5"></div>
                        <div className="h-4 bg-zinc-800/80 rounded w-1/2"></div>
                    </div>
                </div>
            </div>
        </div>)
    }

    if (error) {
        return (<div className="bg-zinc-950 min-h-screen text-white p-6 md:p-10">
            <div className="max-w-xl mx-auto mt-12 md:mt-20">
                <div className="bg-zinc-900/70 border border-red-900/60 rounded-2xl p-6 space-y-4">
                    <p className="text-sm text-red-300 leading-relaxed">Error: {error}</p>
                    <Link to="/" className="inline-flex items-center gap-2 text-zinc-200 hover:text-white border border-zinc-700 bg-zinc-800/80 px-4 py-2 rounded-lg text-sm font-medium">
                        &larr; Back to Home
                    </Link>
                </div>
            </div>
        </div>)
    }

    if (!gameDetail) {
        return (<div className="bg-zinc-950 min-h-screen text-white p-6 md:p-10">
            <div className="max-w-xl mx-auto mt-12 md:mt-20">
                <div className="bg-zinc-900/70 border border-zinc-800 rounded-2xl p-6 space-y-4">
                    <p className="text-sm text-zinc-100 leading-relaxed">No game details available.</p>
                    <Link to="/" className="inline-flex items-center gap-2 text-zinc-200 hover:text-white border border-zinc-700 bg-zinc-800/80 px-4 py-2 rounded-lg text-sm font-medium">
                        &larr; Back to Home
                    </Link>
                </div>
            </div>
        </div>)
    }

    return (
        <div className="bg-zinc-950 min-h-screen text-white p-6 md:p-10">
            <div className="max-w-6xl mx-auto">
                <Link to="/" className="inline-flex items-center gap-2 text-zinc-300 hover:text-white border border-zinc-800 bg-zinc-900/60 px-3 py-1.5 rounded-lg mb-6">
                    &larr; Back to Home
                </Link>
                {gameDetail.background_image && (
                    <div className="rounded-2xl overflow-hidden border border-zinc-800 mb-8">
                        <img src={gameDetail.background_image} alt={gameDetail.name} className="w-full h-64 md:h-96 object-cover" />
                    </div>
                )}
                <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">{gameDetail.name}</h1>
                {gameDetail.genres && gameDetail.genres.length > 0 && (
                    <div className="mb-4 flex flex-wrap gap-2 items-center">
                        <strong>Genres:</strong> {gameDetail.genres.map((genre) => <span key={genre.id} className="bg-zinc-800/90 text-zinc-200 text-xs font-medium px-3 py-1 rounded-full border border-zinc-700">{genre.name}</span>)}
                    </div>
                )}

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
                    <div className="lg:col-span-2">
                        {gameDetail.rating !== null && (
                            <div className="mb-4">
                                <strong>Rating:</strong> {gameDetail.rating}
                            </div>
                        )}
                        <strong className="block mb-2">About:</strong>
                        <p className="mb-4 text-zinc-300 leading-relaxed whitespace-pre-line">{gameDetail.description_raw || "Description not available"}</p>
                    </div>
                    <div className="bg-zinc-900/70 border border-zinc-800 rounded-2xl p-6 space-y-4">
                        <div>
                            <strong>Release Date: </strong>{gameDetail.released || "Release date unknown"}
                        </div>
                        <div>
                            <strong>Platforms:</strong> {gameDetail.parent_platforms?.map((parent_platforms) => parent_platforms.platform.name).join(', ')}
                        </div>
                        {gameDetail.developers && gameDetail.developers.length > 0 && (
                            <div>
                                <strong>Developers:</strong> {gameDetail.developers.map((developer) => developer.name).join(', ')}
                            </div>
                        )}
                        {gameDetail.publishers && gameDetail.publishers.length > 0 && (
                            <div>
                                <strong>Publishers:</strong> {gameDetail.publishers.map((publisher) => publisher.name).join(', ')}
                            </div>
                        )}
                        {gameDetail.website && (
                            <div>
                                <strong>Website:</strong> <a href={gameDetail.website} target="_blank" rel="noopener noreferrer" className="text-sky-400 hover:text-sky-300 underline underline-offset-4 break-all">{gameDetail.website}</a>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    )
}