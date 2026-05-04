import React, { useEffect, useState } from "react";
import axios from "../axios";
import requests from "../api";

function Banner() {
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    async function fetchData() {
      const res = await axios.get(requests.fetchNetflixOriginals);
      const random = res.data.results[Math.floor(Math.random() * res.data.results.length)];
      setMovie(random);
    }

    fetchData();
  }, []);

  return (
    <header
      className="banner"
      style={{
        backgroundImage: movie
          ? `url("https://image.tmdb.org/t/p/original${movie.backdrop_path}")`
          : "",
      }}
    >
      <div>
        <h1 className="banner__title">{movie?.title || movie?.name}</h1>
        <p className="banner__description">
          {movie?.overview || "No description available"}
        </p>
      </div>
    </header>
  );
}

export default Banner;