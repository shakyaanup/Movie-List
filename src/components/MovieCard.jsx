import React from "react";

const MovieCard = ({ movie }) => {
	return (
		<div className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-lg transition transform hover:scale-105">
			<img
				src={movie.Poster !== "N/A" ? movie.Poster : "https://placehold.co/400"}
				alt={movie.Title}
				className="w-full h-80 object-cover"
			/>
			<div className="p-4">
				<h2 className="text-lg font-semibold text-gray-800 truncate">{movie.Title}</h2>
				<p className="text-gray-500 mt-1">{movie.Year}</p>
			</div>
			
		</div>
	);
}

export default MovieCard;

