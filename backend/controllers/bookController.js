const Book = require('../models/Book');

// GET all books (lecture sur SECONDARY)
const getBooks = async (req, res) => {
  try {
    const books = await Book.find().read('secondary').exec(); // <--- lecture sur secondaire
    res.json(books);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET single book (lecture sur SECONDARY)
const getBook = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id).read('secondary').exec(); // <--- lecture secondaire
    if (!book) return res.status(404).json({ message: 'Book not found' });
    res.json(book);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// POST create book (reste sur PRIMARY)
const createBook = async (req, res) => {
  try {
    const newBook = new Book(req.body);
    await newBook.save(); // <--- écriture, reste sur PRIMARY
    res.status(201).json(newBook);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// PUT update book (PRIMARY)
const updateBook = async (req, res) => {
  try {
    const updatedBook = await Book.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updatedBook);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// DELETE book (PRIMARY)
const deleteBook = async (req, res) => {
  try {
    await Book.findByIdAndDelete(req.params.id);
    res.json({ message: 'Book deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { getBooks, getBook, createBook, updateBook, deleteBook };
