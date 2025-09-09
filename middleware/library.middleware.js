const books = require('../models/library.model');

// Validate required fields
const validateBookData = (req, res, next) => {
    const { title, author } = req.body;
    if (!title || !author) {
        return res.status(400).json({ message: "Incomplete Data" });
    }
    next();
};

// Borrowing limit middleware
const checkBorrowingLimit = (req, res, next) => {
    const { borrowerName } = req.body;
    const borrowedBooks = books.filter(book => book.borrowerName === borrowerName && book.status === "borrowed");
    if (borrowedBooks.length >= 3) {
        return res.status(409).json({ message: "Borrowing limit exceeded! You can borrow maximum 3 books." });
    }
    next();
};

module.exports = {
    validateBookData,
    checkBorrowingLimit
};
