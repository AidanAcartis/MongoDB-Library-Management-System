const Book = require('../models/Book');

// GET all books
const getBooks = async (req, res) => {
  try {
    const books = await Book.find().read('secondary').exec(); // secondary
    res.json(books);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET single book
const getBook = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id).read('secondary').exec();
    if (!book) return res.status(404).json({ message: 'Book not found' });
    res.json(book);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// POST create book (PRIMARY)
const createBook = async (req, res) => {
  try {
    const bookData = { ...req.body };
    if (req.file) {
      bookData.coverImage = `/uploads/${req.file.filename}`; // Accessed path by front
    }
    const newBook = new Book(bookData);
    await newBook.save();
    res.status(201).json(newBook);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// PUT update book
const updateBook = async (req, res) => {
  try {
    const bookData = { ...req.body };
    if (req.file) {
      bookData.coverImage = `/uploads/${req.file.filename}`;
    }
    const updatedBook = await Book.findByIdAndUpdate(req.params.id, bookData, { new: true });
    res.json(updatedBook);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// DELETE book
const deleteBook = async (req, res) => {
  try {
    await Book.findByIdAndDelete(req.params.id);
    res.json({ message: 'Book deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// PATCH update book availability only
const updateBookStatus = async (req, res) => {
  try {
    const { available } = req.body;
    if (typeof available !== "boolean") {
      return res.status(400).json({ message: "Available must be a boolean" });
    }

    const updatedBook = await Book.findByIdAndUpdate(
      req.params.id,
      { available },
      { new: true }
    );

    if (!updatedBook) {
      return res.status(404).json({ message: "Book not found" });
    }

    res.json(updatedBook);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// PATCH reduce stock when a book is borrowed
const borrowBook = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);

    if (!book) {
      return res.status(404).json({ message: "Book not found" });
    }

    if (book.stock <= 0) {
      return res.status(400).json({ message: "No stock available" });
    }

    // Reduce stock
    book.stock -= 1;

    // If stock return to 0, availability turn to false
    if (book.stock === 0) {
      book.available = false;
    }

    await book.save();
    res.json(book);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};



module.exports = { getBooks, getBook, createBook, updateBook, deleteBook, updateBookStatus, borrowBook };
