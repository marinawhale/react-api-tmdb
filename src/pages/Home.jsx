import { useState, useEffect } from "react"
import MovieCard from "../components/MovieCard";

import './MoviesGrid.css'

const moviesUrl = import.meta.env.VITE_API;
const apiKey = import.meta.env.VITE_API_KEY;

const Home = () => {
    const [topMovies, setTopMovies] = useState([])

    const getTopRatedMovies = async (url) => {
        const res = await fetch(url)
        const data = await res.json()

        setTopMovies(data.results)
    }

    useEffect(() => {
        const getTopRatedUrl = `${moviesUrl}/top_rated?api_key=${apiKey}`
        getTopRatedMovies(getTopRatedUrl)
    }, [])

    return (
        <div className="container">
            <h2 className="title">Melhores filmes:</h2>
            <div className="movies-container">
                {topMovies && topMovies.map((movie) =><MovieCard key={movie.id} movie={movie}/>)}
            </div>
        </div>
    )
}

export default Home