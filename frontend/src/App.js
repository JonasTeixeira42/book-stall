import React, { useState } from "react";

const isBookDataValid = (title, author) => {
  if (!title.trim() || !author.trim()) {
    return false;
  }

  return true;
};

const App = () => {
  const [books, setBooks] = useState([]);
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [editingId, setEditingId] = useState(null);

  const bookExists = (title, author) => {
    return books.some(
      (book) =>
        book.title.toLowerCase() === title.toLowerCase() &&
        book.author.toLowerCase() === author.toLowerCase(),
    );
  };

  const resetForm = () => {
    setTitle("");
    setAuthor("");
    setEditingId(null);
  };

  const handleTitleChange = (e) => {
    setTitle(e.target.value);
  };

  const handleAuthorChange = (e) => {
    setAuthor(e.target.value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title.trim() || !author.trim()) return;

    if (editingId) {
      return handleUpdateBook();
    }

    handleAddBook();
  };

  const handleAddBook = () => {
    if (!isBookDataValid(title, author) || bookExists(title, author)) {
      return;
    }

    const id = crypto.randomUUID();
    const newBook = { id, title, author };

    setBooks([...books, newBook]);

    resetForm();
  };

  const handleEditBook = (id) => {
    const bookToEdit = books.find((book) => book.id === id);

    if (!bookToEdit) {
      return;
    }

    setTitle(bookToEdit.title);
    setAuthor(bookToEdit.author);
    setEditingId(id);
  };

  const handleUpdateBook = () => {
    if (!isBookDataValid(title, author) || bookExists(title, author)) {
      return;
    }

    const updatedBooks = books.map((book) => {
      if (book.id === editingId) {
        return { ...book, title, author };
      }

      return book;
    });

    setBooks(updatedBooks);
    resetForm();
  };

  const handleDeleteBook = (id) => {
    const updatedBooks = books.filter((book) => book.id !== id);

    setBooks(updatedBooks);
  };

  return (
    <div>
      <h1>Book Stall</h1>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Title"
          onChange={handleTitleChange}
          value={title}
        />
        <input
          type="text"
          placeholder="Author"
          onChange={handleAuthorChange}
          value={author}
        />
        <button type="submit">{editingId ? "Update Book" : "Add Book"}</button>
      </form>
      <ul>
        {books.map((book) => (
          <li key={book.id}>
            {book.title} - {book.author}
            <button
              data-testid="edit-button"
              onClick={() => handleEditBook(book.id)}
            >
              Edit
            </button>
            <button
              data-testid="delete-button"
              onClick={() => handleDeleteBook(book.id)}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default App;
