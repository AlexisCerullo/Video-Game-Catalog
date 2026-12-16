import { Link, useParams } from "react-router-dom";

export function GameDetailPage() {
    const { id } = useParams();

    return (
        <div className="bg-zinc-950 min-h-screen text-white p-6 md:p-10">
            <div className="max-w-6xl mx-auto">
                <Link to="/" className="text-blue-500 hover:underline mb-4 inline-block">
                    &larr; Back to Home
                </Link>
                <p>Game ID: {id}</p>
                {/* {imgUrl && <img src={imgUrl} alt="Game" className="mb-4" />} */}
                <h1 className="text-3xl font-bold mb-6">Game Title</h1>
                <p className="mb-4">Game description goes here. This is a placeholder for the game details.</p>
                <p className="mb-4">Release Date: YYYY-MM-DD</p>
                <p className="mb-4">Platforms: Platform1, Platform2</p>
            </div>
        </div>
    )
}