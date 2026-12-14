import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import App from "./src/App";
import "@testing-library/jest-dom/extend-expect";

test("adds a book to the list", () => {
  render(<App />);
  const titleInput = screen.getByPlaceholderText("Title");
  const authorInput = screen.getByPlaceholderText("Author");
  const addButton = screen.getByText(/Add Book/i);

  fireEvent.change(titleInput, { target: { value: "Harry Potter" } });
  fireEvent.change(authorInput, { target: { value: "J.K. Rowling" } });
  fireEvent.click(addButton);

  const bookElement = screen.getByText(/Harry Potter - J.K. Rowling/i);
  expect(bookElement).toBeInTheDocument();
});
