import React, { useContext, useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { BookContext } from "../context/BookContext";

const UpdateAvailability = () => {
  const { id } = useParams();
  const { books, updateAvailability } = useContext(BookContext);

  const book = books.find(b => b.id === Number(id));
  const [status, setStatus] = useState("Available");

  useEffect(() => {
    if (book) {
      setStatus(book.availability);
    }
  }, [book]);

  if (!book) return null;

  const handleUpdate = () => {
    updateAvailability(book.id, status);
  };

  return (
    <div>
      <h2>Change Book Status</h2>
      <h3>{book.title}</h3>
      <select
        value={status}
        onChange={(e) => setStatus(e.target.value)}
      >
        <option value="Available">Available</option>
        <option value="Checked Out">Checked Out</option>
      </select>
      <button onClick={handleUpdate}>Update Availability</button>
      <p>Availability: {status}</p>
      <Link to={`/book/${book.id}`}>Back to Book</Link>
    </div>
  );
};

export default UpdateAvailability;