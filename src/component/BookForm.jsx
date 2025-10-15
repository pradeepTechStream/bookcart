import React, { useState } from "react";
import { addBook,getBooks,deleteBook } from "./api";
import Toast from "./Toast";
import BookList from "./BookList";
import { useEffect } from "react";
import BookDropdown from "./BookDropdown";


function BookForm() {
  const username = localStorage.getItem("username"); // ✅ get username


  const [errors, setErrors] = useState({});
  const [toast, setToast] = useState(null);
  
  const [books, setBooks] = useState([]);
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);

  const [selectedTitle,setSelectedTitle] = useState("");
  const size = 5;

  useEffect(() => {
    loadBooks();
  },[page]);

  const loadBooks = async () => {
    const res=await getBooks(page,size);
    setBooks(res.data.content);
    setTotalPages(books.totalPages);
  };

  const handleDelete = async (id) => {
    console.log(id);
    await deleteBook(id);
      loadBooks();
  };



  const [book, setBook] = useState({
    title: "",
    author: "",
    isbn: "",
    price: "",
    publishedDate: "",
  });

  const handleChange = (e) => {
    setBook({ ...book, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({}); // clear old errors
    console.log(localStorage.getItem('token'));
    try{
        await addBook(book);
        setToast({ message: "Book added successfully!", type: "success" });
        loadBooks();
    }catch(error){
      if (error.response && error.response.status === 400) {
        // Validation errors from backend
        setErrors(error.response.data);
        console.log(error.response.data);
        setToast({ message: "Book not added", type: "Fail" });
      } else {
        setToast({ message: "❌ Something went wrong. Please try again.", type: "Fail." });
        
      }
        
    }
    setBook({ title: "", author: "", isbn: "", price: "", publishedDate: "" });
    
  };


    // ✅ Filter books based on selected title
    const filteredBooks = selectedTitle
    ? books.filter((b) => b.title === selectedTitle)
    : books;


  return (
    <div className="container mt-4">
      <h2 className="mb-4 text-center">📚 Book Management App</h2>

      <div>
          <span className="me-3 text-success fw-bold">
            Welcome, {username || "User"} 👋
          </span>
          <button
            className="btn btn-outline-danger btn-sm"
            onClick={() => {
              localStorage.removeItem("token");
              localStorage.removeItem("username");
              window.location.href = "/";
            }}
          >
            Logout
          </button>
        </div>

     
      <h4>Add Book</h4>
      <form onSubmit={handleSubmit}>
        <div className="mb-2">
          <input
            name="title"
            placeholder="Title"
            className="form-control"
            value={book.title}
            onChange={handleChange}
            required
          />
          {errors.title && <p style={{ color: "red" }}>{errors.title}</p>}
        </div>
        <div className="mb-2">
          <input
            name="author"
            placeholder="Author"
            className="form-control"
            value={book.author}
            onChange={handleChange}
            required
          />
          {errors.author && <p style={{ color: "red" }}>{errors.author}</p>}
        </div>
        <div className="mb-2">
          <input
            name="isbn"
            placeholder="ISBN"
            className="form-control"
            value={book.isbn}
            onChange={handleChange}
            required
          />
          {errors.isbn && <p style={{ color: "red" }}>{errors.isbn}</p>}

        </div>
        <div className="mb-2">
          <input
            name="price"
            type="number"
            placeholder="Price"
            className="form-control"
            value={book.price}
            onChange={handleChange}
            required
          />
          {errors.price && <p style={{ color: "red" }}>{errors.price}</p>}
        </div>
        <div className="mb-2">
          <input
            name="publishedDate"
            type="date"
            className="form-control"
            value={book.publishedDate}
            onChange={handleChange}
          />
        </div>
        <button className="btn btn-primary mt-2" type="submit">
          Add Book
        </button>
      </form>
      {toast && (<Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
          duration={3000}
        />)}

        <br/>

      {/* Dropdown Component */}
      <BookDropdown
        books={books}
        selectedTitle={selectedTitle}
        onSelectTitle={setSelectedTitle}
      />
        <BookList books={filteredBooks} page={page} totalPages={totalPages} setPage={setPage} onDelete={handleDelete}/>
    </div>
  );
}

export default BookForm;
