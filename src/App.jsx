import React, { useState, useEffect } from "react";
import SearchBar from "./components/SearchBar"
import MovieCard from "./components/MovieCard"

const API_URL = "http://www.omdbapi.com/?i=tt3896198&apikey=925af21a";

function App() {
  const [ movies, setMovies ] = useState([]);
  const [ loading, setLoading ] = useState(true);
  const [ searchTerm, setSearchTerm ] = useState("Avengers"); 

  const fetchMovies = async (title) => {
    setLoading(true);
    const res = await fetch(`${API_URL}&s=${title}`);
    const data = await res.json();
    setLoading(false);
    console.log(data);
    if(data.Search) setMovies(data.Search);
    else setMovies([]);
  };

  useEffect(() => {
    fetchMovies(searchTerm);
  }, [searchTerm]);

  return (
    <div className="min-h-screen bg-gray-100">
      <h1 className="text-4xl font-bold text-center text-blue-600 py-6">Movie List</h1>
      
      <SearchBar setSearchTerm = {setSearchTerm}/>

      { loading ? (
        <p className="text-center text-gray-600 mt-8">Loading movies...</p>
        ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 p-6">
          {movies.length > 0 ? (
            movies.map((movie) => (
              <MovieCard key={movie.imdbID} movie={movie}/>
              ))
            ) : (
            <h2 className="col-span-full text-center text-gray-500">No movies found</h2>
          )}
        </div>
        )
      }

      
      
    </div>
  );
};

export default App;