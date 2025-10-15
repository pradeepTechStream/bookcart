import React from "react";
function BookPreview({ book, onClose }) {
  return (
    <div className="card mt-3 p-3">
      <h5>Book Preview</h5>
      <p>
        <b>Title:</b> {book.title}
      </p>
      <p>
        <b>Author:</b> {book.author}
      </p>
      <p>
        <b>ISBN:</b> {book.isbn}
      </p>
      <p>
        <b>Price:</b> {book.price}
      </p>
      <p>
        <b>Published Date:</b> {book.publishedDate}
      </p>
      <button className="btn btn-secondary" onClick={onClose}>
        Close
      </button>
    </div>
  );
}

export default BookPreview;
