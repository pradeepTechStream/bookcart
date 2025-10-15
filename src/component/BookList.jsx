import React, { useEffect, useState } from "react";
import BookPreview from "./BookPreview";
//import PreviewTab from "./PreviewTab";

const PreviewTab = (book) => {
  // Open a new tab and write book details in it
  const previewWindow = window.open("", "_blank", "width=600,height=400");
  previewWindow.document.write(`
    <html>
      <head><title>Book Preview</title></head>
      <body>
        <h2>Book Details</h2>
        <p><strong>Title:</strong> ${book.title}</p>
        <p><strong>Author:</strong> ${book.author}</p>
        <p><strong>ISBN:</strong> ${book.isbn}</p>
        <p><strong>Price:</strong> ${book.price}</p>
        <p><strong>Published Date:</strong> ${book.publishedDate}</p>
      </body>
    </html>
  `);
  previewWindow.document.close(); // finish writing
};



function BookList({books,page, totalPages, setPage,onDelete }) {
  const [selectedBook, setSelectedBook] = useState(null);
  
  const [selectedBooks, setSelectedBooks] = useState([]); // ✅ track selected rows
  
  const handleDelete = async (id) => {
    if (window.confirm("Delete this book?")) {
      await onDelete(id);
    }
  };

  const handleSelectAll = () => {
    if (selectedBooks.length === books.length) {
      setSelectedBooks([]); // unselect all
    } else {
      setSelectedBooks(books.map((b) => b.id)); // select all
    }
  };

  const handleCheckboxChange = (bookId) => {
    setSelectedBooks((prev) =>
      prev.includes(bookId)
        ? prev.filter((id) => id !== bookId)
        : [...prev, bookId]
    );
  };



  return (
    <div>
      <h4>Books</h4>
      <table className="table table-striped">
        <thead className="table-dark">
          <tr>
            <th>
              <input
                type="checkbox"
                checked={selectedBooks.length === books.length && books.length > 0}
                onChange={handleSelectAll}
              />
            </th>
            <th>ID</th>
            <th>Title</th>
            <th>Author</th>
            <th>ISBN</th>
            <th>Price</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {books.map((b) => (
            <tr key={b.id}>
              <td>
              <input
                  type="checkbox"
                  checked={selectedBooks.includes(b.id)}
                  onChange={() => handleCheckboxChange(b.id)}
                />

              </td>
              <td>{b.id}</td>
              <td>{b.title}</td>
              <td>{b.author}</td>
              <td>{b.isbn}</td>
              <td>{b.price}</td>
              <td>
                <button
                  className="btn btn-info btn-sm me-2"
                  onClick={() =>{
                    //setSelectedBook(b);
                    PreviewTab(b);
                  } }
                >
                  Preview
                </button>
                <button
                  className="btn btn-danger btn-sm"
                  onClick={() =>
                    {
                      handleDelete(b.id);
                      
                    } }
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Pagination Controls */}
      <div className="d-flex justify-content-between">
        <button
          className="btn btn-secondary"
          onClick={() => setPage(page - 1)}
          disabled={page === 0}
        >
          Previous
        </button>
        <span>Page {page + 1} of {totalPages}</span>
        <button
          className="btn btn-secondary"
          onClick={() => setPage(page + 1)}
          disabled={page + 1 === totalPages}
        >
          Next
        </button>
      </div>
      {selectedBook && (
        <BookPreview book={selectedBook} onClose={() => setSelectedBook(null)} />
      )}
    </div>
  );
}

export default BookList;
