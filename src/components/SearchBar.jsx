import React, { useState } from "react";

const SearchBar = ({ setSearchTerm }) => {
	const [ input, setInput ] = useState("");

	const handleSearch = (e) => {
		e.preventDefault();
		setSearchTerm(input.trim() || "Avengers");
	}

	return (
		<form 
			className="flex justify-center items-center gap-3 my-4"
			onSubmit={handleSearch}
		>
			<input 
				type="text" 
				placeholder="Search movies...." 
				className="border border-gray-300 rounded-lg px-4 py-2 w-64 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
				onChange={(e) => setInput(e.target.value) }
				value={input} 
			/>
			<button
				type="submit"
				className="bg-blue-500 hover:bg-blue-600 text-white px-5 py-2 rounded-lg font-medium transition"
			>
				Search
			</button>
		</form>
	);
}

export default SearchBar;