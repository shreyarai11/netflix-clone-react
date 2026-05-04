import React, { useState } from "react";
import { ref, push } from "firebase/database";
import { db } from "../firebase";

function AdminPanel() {
  const [title, setTitle] = useState("");
  const [image, setImage] = useState("");

  const addMovie = () => {
    const movieRef = ref(db, "movies");

    push(movieRef, {
      title,
      image,
    });

    alert("Movie Added!");
    setTitle("");
    setImage("");
  };

  return (
    <div style={{ padding: "20px", color: "white" }}>
      <h1>Admin Panel</h1>

      <input
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <br /><br />

      <input
        placeholder="Image URL"
        value={image}
        onChange={(e) => setImage(e.target.value)}
      />

      <br /><br />

      <button onClick={addMovie}>Add Movie</button>
    </div>
  );
}

export default AdminPanel;