import React, { createContext, useState } from "react";

export const BookContext = createContext();

export const BookProvider = ({ children }) => {
  const [books, setBooks] = useState([
    { id: 1, title: "Comic One", author: "Author One", availability: "Available" },
    { id: 2, title: "Comic Two", author: "Author Two", availability: "Available" }
  ]);

  const addBook = (title, author) => {
    setBooks([
      ...books,
      {
        id: Date.now(),
        title,
        author,
        availability: "Available"
      }
    ]);
  };

  const updateAvailability = (id, status) => {
    setBooks(
      books.map((book) =>
        book.id === id ? { ...book, availability: status } : book
      )
    );
  };

  return (
    <BookContext.Provider
      value={{ books, addBook, updateAvailability }}
    >
      {children}
    </BookContext.Provider>
  );
};