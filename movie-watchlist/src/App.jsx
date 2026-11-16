import React, { useState } from "react";

// Individual Movie Item Component
function MovieItem({ movie, onDelete }) {
  const [rating, setRating] = useState(movie.rating || 1);
  const [comment, setComment] = useState(movie.comment || "");
  const [isEditingComment, setIsEditingComment] = useState(false);
  const [tempComment, setTempComment] = useState(movie.comment || "");

  const handleSaveComment = (e) => {
    e.preventDefault();
    setComment(tempComment);
    setIsEditingComment(false);
  };

  return (
    <div style={styles.card}>
      <h3 style={styles.movieTitle}>🎬 {movie.title}</h3>
      
      <div style={styles.ratingSection}>
        <label>Rating: </label>
        <select 
          value={rating} 
          onChange={(e) => setRating(Number(e.target.value))}
          style={styles.select}
        >
          <option value={1}>1 Star</option>
          <option value={2}>2 Stars</option>
          <option value={3}>3 Stars</option>
          <option value={4}>4 Stars</option>
          <option value={5}>5 Stars</option>
        </select>
        <span style={styles.stars}>{"⭐".repeat(rating)}</span>
      </div>

      <div style={styles.commentSection}>
        <p><strong>Review:</strong> {comment || "No review added yet."}</p>
        
        {isEditingComment ? (
          <form onSubmit={handleSaveComment} style={styles.inlineForm}>
            <input 
              type="text" 
              value={tempComment} 
              onChange={(e) => setTempComment(e.target.value)}
              placeholder="Write a comment review..."
              style={styles.input}
            />
            <button type="submit" style={styles.saveBtn}>Save</button>
          </form>
        ) : (
          <button 
            onClick={() => setIsEditingComment(true)} 
            style={styles.editBtn}
          >
            {comment ? "Edit Review" : "Add Review"}
          </button>
        )}
      </div>

      <button 
        onClick={() => onDelete(movie.id)} 
        style={styles.deleteBtn}
      >
        Delete Movie
      </button>
    </div>
  );
}

export default function App() {
  const [movies, setMovies] = useState([
    { id: 1, title: "Inception", rating: 5, comment: "Mind-bending masterpiece!" },
    { id: 2, title: "Interstellar", rating: 4, comment: "Great soundtrack and visuals." }
  ]);
  const [newTitle, setNewTitle] = useState("");

  const handleAddMovie = (e) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    const newMovie = {
      id: Date.now(),
      title: newTitle,
      rating: 3,
      comment: ""
    };

    setMovies([...movies, newMovie]);
    setNewTitle("");
  };

  const handleDeleteMovie = (id) => {
    setMovies(movies.filter((movie) => movie.id !== id));
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.mainTitle}>🍿 My Movies Watch List</h1>

      <form onSubmit={handleAddMovie} style={styles.addForm}>
        <input 
          type="text" 
          placeholder="Enter movie title..." 
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
          style={styles.input}
        />
        <button type="submit" style={styles.addBtn}>Add Movie</button>
      </form>

      <div style={styles.listContainer}>
        {movies.length === 0 ? (
          <p>Your watch list is empty. Add a movie above!</p>
        ) : (
          movies.map((movie) => (
            <MovieItem 
              key={movie.id} 
              movie={movie} 
              onDelete={handleDeleteMovie} 
            />
          ))
        )}
      </div>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: "600px",
    margin: "30px auto",
    fontFamily: "Arial, sans-serif",
    padding: "20px",
    backgroundColor: "#f9f9f9",
    borderRadius: "8px",
    boxShadow: "0 4px 8px rgba(0,0,0,0.1)"
  },
  mainTitle: {
    color: "#222327", // Darkened title so it's clearly readable on white
    fontSize: "24px",
    marginBottom: "20px"
  },
  movieTitle: {
    color: "#333"
  },
  addForm: {
    display: "flex",
    gap: "10px",
    marginBottom: "20px"
  },
  input: {
    flex: 1,
    padding: "10px",
    borderRadius: "4px",
    border: "1px solid #ccc",
    backgroundColor: "#ffffff", // Made input background clean and light
    color: "#000000"            // Ensure typed text is dark/visible
  },
  addBtn: {
    padding: "10px 15px",
    backgroundColor: "#007BFF",
    color: "#fff",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer"
  },
  card: {
    backgroundColor: "#fff",
    padding: "15px",
    borderRadius: "6px",
    marginBottom: "15px",
    border: "1px solid #e1e1e1"
  },
  ratingSection: {
    margin: "10px 0",
    display: "flex",
    alignItems: "center",
    gap: "10px"
  },
  select: {
    padding: "5px",
    borderRadius: "4px",
    backgroundColor: "#fff",
    color: "#000"
  },
  stars: {
    fontSize: "16px"
  },
  commentSection: {
    margin: "10px 0",
    fontSize: "14px",
    color: "#333"
  },
  inlineForm: {
    display: "flex",
    gap: "5px",
    marginTop: "5px"
  },
  editBtn: {
    padding: "5px 10px",
    backgroundColor: "#6c757d",
    color: "#fff",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
    fontSize: "12px"
  },
  saveBtn: {
    padding: "5px 10px",
    backgroundColor: "#28a745",
    color: "#fff",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
    fontSize: "12px"
  },
  deleteBtn: {
    padding: "6px 12px",
    backgroundColor: "#dc3545",
    color: "#fff",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
    fontSize: "12px",
    marginTop: "5px"
  }
};