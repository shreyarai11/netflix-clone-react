
        import React, { useEffect, useState } from "react";
import axios from "../axios";
import YouTube from "react-youtube";

function Modal({ movie, onClose }) {
  const [trailerKey, setTrailerKey] = useState("");

  useEffect(() => {
    async function fetchTrailer() {
      try {
        const type = movie?.name ? "tv" : "movie";

        const res = await axios.get(
          `/${type}/${movie.id}/videos?api_key=8b4191b330bd40fc5cfb62bf249b8a36`
        );

        const trailer = res.data.results.find(
          (vid) => vid.site === "YouTube" && vid.type === "Trailer"
        );

        setTrailerKey(trailer?.key || "");
      } catch (err) {
        console.log("Trailer not found");
        setTrailerKey("");
      }
    }

    fetchTrailer();
  }, [movie]);

  return (
    <div className="modal__overlay" onClick={onClose}>
      <div className="modal__content" onClick={(e) => e.stopPropagation()}>

        <h2>{movie?.title || movie?.name}</h2>

        {trailerKey ? (
          <YouTube
            videoId={trailerKey}
            opts={{
              width: "100%",
              height: "390",
              playerVars: { autoplay: 1, mute: 1 },
            }}
          />
        ) : (
          <img
            className="modal__img"
            src={`https://image.tmdb.org/t/p/original${movie?.backdrop_path}`}
            alt=""
          />
        )}

        <p>
          {movie?.overview && movie.overview.length > 0
            ? movie.overview
            : "No description available for this title."}
        </p>

        <button className="modal__btn" onClick={onClose}>
          Close
        </button>
      </div>
    </div>
  );
}

export default Modal;