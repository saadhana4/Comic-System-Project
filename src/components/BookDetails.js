import React, { useContext } from "react";
import { useParams, Link } from "react-router-dom";
import { BookContext } from "../context/BookContext";

const BookDetails = () => {
  const { id } = useParams();
  const { books } = useContext(BookContext);

  const book = books.find(b => b.id === Number(id));
  if (!book) return null;

  return (
    <div>
      <h2>{book.title}</h2>
      <p>Author: {book.author}</p>
      <p>Availability: {book.availability}</p>
      <Link to={`/update/${book.id}`}>Update Availability</Link>
    </div>
  );
};

export default BookDetails;