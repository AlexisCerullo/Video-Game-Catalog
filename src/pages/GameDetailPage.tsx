import { Link, useParams } from "react-router-dom";
import { useGameDetail } from "../hooks/useGameDetail";

export function GameDetailPage() {
    const { id } = useParams();
    const { gameDetail, isLoading, error } = useGameDetail(id);

    if (isLoading) {
        return <div className="bg-zinc-950 min-h-screen text-white p-6 md:p-10">Loading...</div>;
    }

    if (error) {
        return <div className="bg-zinc-950 min-h-screen text-white p-6 md:p-10">Error: {error}</div>;
    }

    if (!gameDetail) {
        return <div className="bg-zinc-950 min-h-screen text-white p-6 md:p-10">No game details available.</div>;
    }

    return (
        <div className="bg-zinc-950 min-h-screen text-white p-6 md:p-10">
            <div className="max-w-6xl mx-auto">
                <Link to="/" className="text-blue-500 hover:underline mb-4 inline-block">
                    &larr; Back to Home
                </Link>
                {gameDetail.background_image && <img src={gameDetail.background_image} alt="Game" className="mb-4" />}
                <h1 className="text-3xl font-bold mb-6">{gameDetail.name}</h1>
                {gameDetail.genres && gameDetail.genres.length > 0 && (
                    <div className="mb-4">
                        <strong>Genres:</strong> {gameDetail.genres.map((genre) => genre.name).join(', ')}
                    </div>
                )}
                {gameDetail.rating !== null && (
                    <div className="mb-4">
                        <strong>Rating:</strong> {gameDetail.rating}
                    </div>
                )}
                <p className="mb-4">{gameDetail.description_raw || "Description not available"}</p>
                <div className="mb-4">
                    <strong>Release Date: </strong>{gameDetail.released || "Release date unknown"}
                </div>
                <div className="mb-4">
                    <strong>Platforms:</strong> {gameDetail.parent_platforms?.map((parent_platforms) => parent_platforms.platform.name).join(', ')}
                </div>
                {gameDetail.developers && gameDetail.developers.length > 0 && (
                    <div className="mb-4">
                        <strong>Developers:</strong> {gameDetail.developers.map((developer) => developer.name).join(', ')}
                    </div>
                )}
                {gameDetail.publishers && gameDetail.publishers.length > 0 && (
                    <div className="mb-4">
                        <strong>Publishers:</strong> {gameDetail.publishers.map((publisher) => publisher.name).join(', ')}
                    </div>
                )}
                {gameDetail.website && (
                    <div className="mb-4">
                        <strong>Website:</strong> <a href={gameDetail.website} target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">{gameDetail.website}</a>
                    </div>
                )}
            </div>
        </div>
    )
}