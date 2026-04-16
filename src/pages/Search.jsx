import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import MovieCard from "../components/MovieCard";

const searchURL = import.meta.env.VITE_SEARCH;
const apiKey = import.meta.env.VITE_API_KEY;

import "./MoviesGrid.css";

const Search = () => {
  const normalizedSearchURL = searchURL.replace(/\/$/, "");
  const [searchParams] = useSearchParams();

  const [movies, setMovies] = useState([]);
  const query = searchParams.get("q");

  const getSearchedMovies = async (url) => {
    try {
      const res = await fetch(url);
      const data = await res.json();

      if (!res.ok) {
        console.error('TMDB search error:', data);
        setMovies([]);
        return;
      }

      setMovies(data.results || []);
    } catch (error) {
      console.error('Search request failed:', error);
      setMovies([]);
    }
  };

  useEffect(() => {
    if (!query) return;

    const searchWithQueryURL = `${normalizedSearchURL}?api_key=${apiKey}&query=${query}`;
    getSearchedMovies(searchWithQueryURL);
  }, [query]);

  return (
    <div className="container">
      <h2 className="title">
        Resultados para: <span className="query-text">{query}</span>
      </h2>
      <div className="movies-container">
        {Array.isArray(movies) && movies.length > 0 &&
          movies.map((movie) => <MovieCard key={movie.id} movie={movie} />)}
      </div>
    </div>
  );
};

export default Search;