import React, { useEffect, useState } from "react";
import axios from "../axios";
import Modal from "./Modal";

function Row({ title, fetchUrl }) {
  const [movies, setMovies] = useState([]);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    async function fetchData() {
      const res = await axios.get(fetchUrl);
      setMovies(res.data.results || []);
    }
    fetchData();
  }, [fetchUrl]);

  return (
    <div className="row">
      <h2 className="row__title">{title}</h2>

      <div className="row__posters">
        {movies.map((movie) => (
          <img
            key={movie.id}
            className="row__poster"
            src={`https://image.tmdb.org/t/p/original${movie.poster_path}`}
            alt={movie.name || movie.title}
            onClick={() => setSelected(movie)}
          />
        ))}
      </div>

      {selected && (
        <Modal movie={selected} onClose={() => setSelected(null)} />
      )}
    </div>
  );
}

export default Row;