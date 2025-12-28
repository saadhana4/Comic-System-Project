import React, { useState, useContext } from "react";
import { BookContext } from "../context/BookContext";

const AddBook = () => {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const { addBook } = useContext(BookContext);

  const handleSubmit = (e) => {
    e.preventDefault();
    addBook(title, author);
  };

  return (
    <div>
      <h2>Add New Book</h2>
      <input
        placeholder="Book Title"
        value={title}
        onChange={e => setTitle(e.target.value)}
        required
      />
      <input
        placeholder="Author"
        value={author}
        onChange={e => setAuthor(e.target.value)}
        required
      />
      <button onClick={handleSubmit}>Submit</button>
    </div>
  );
};

export default AddBook;