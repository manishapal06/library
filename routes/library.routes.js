const express = require('express');
const router = express.Router();
const libraryController = require('../controllers/library.controller');
const { validateBookData, checkBorrowingLimit } = require('../middleware/library.middleware');

// Add a new book
router.post('/books', validateBookData, libraryController.addBook);

// Get all books
router.get('/books', libraryController.getBooks);

// Borrow a book
router.patch('/borrow/:id', checkBorrowingLimit, libraryController.borrowBook);

// Return a book
router.patch('/return/:id', libraryController.returnBook);

// Delete a book
router.delete('/books/:id', libraryController.deleteBook);

module.exports = router;
