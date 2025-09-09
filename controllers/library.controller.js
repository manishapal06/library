const books = require('../models/library.model');

// Add a new book
const addBook = (req, res) => {
    const { title, author } = req.body;
    const newBook = {
        id: Date.now().toString(),
        title,
        author,
        status: "available",
        borrowerName: null,
        borrowDate: null,
        dueDate: null,
        returnDate: null,
        overdueFees: 0
    };
    books.push(newBook);
    res.status(201).json({ message: "Book added successfully", book: newBook });
};

// Borrow a book
const borrowBook = (req, res) => {
    const bookId = req.params.id;
    const { borrowerName } = req.body;
    const book = books.find(b => b.id === bookId);

    if (!book) {
        return res.status(404).json({ message: "Book not found" });
    }
    if (book.status !== "available") {
        return res.status(409).json({ message: "Book is not available for borrowing" });
    }

    book.status = "borrowed";
    book.borrowerName = borrowerName;
    book.borrowDate = new Date();
    book.dueDate = new Date(Date.now() + 14 * 24 * 60 * 60 * 1000); // 14 days
    res.status(200).json({ message: "Book borrowed successfully", book });
};

// Return a book
const returnBook = (req, res) => {
    const bookId = req.params.id;
    const book = books.find(b => b.id === bookId);

    if (!book) {
        return res.status(404).json({ message: "Book not found" });
    }
    if (book.status !== "borrowed") {
        return res.status(409).json({ message: "Book is not currently borrowed" });
    }

    const today = new Date();
    let overdueFees = 0;

    if (book.dueDate && today > new Date(book.dueDate)) {
        const diffTime = today - new Date(book.dueDate);
        const overdueDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        overdueFees = overdueDays * 10;
    }

    book.status = "available";
    book.returnDate = today;
    book.overdueFees = overdueFees;
    book.borrowerName = null;
    book.borrowDate = null;
    book.dueDate = null;

    res.status(200).json({ message: "Book returned", overdueFees });
};

// Get all books
const getBooks = (req, res) => {
    const { status, title } = req.query;
    let result = books;

    if (status) {
        result = result.filter(book => book.status.toLowerCase() === status.toLowerCase());
    }
    if (title) {
        result = result.filter(book => book.title.toLowerCase().includes(title.toLowerCase()));
    }

    res.status(200).json({ books: result });
};

// Delete a book
const deleteBook = (req, res) => {
    const bookId = req.params.id;
    const index = books.findIndex(b => b.id === bookId);

    if (index === -1) {
        return res.status(404).json({ message: "Book not found" });
    }
    if (books[index].status === "borrowed") {
        return res.status(409).json({ message: "Cannot delete a borrowed book" });
    }
    books.splice(index, 1);
    res.status(200).json({ message: "Book deleted successfully" });
};

module.exports = {
    addBook,
    borrowBook,
    returnBook,
    getBooks,
    deleteBook
};
