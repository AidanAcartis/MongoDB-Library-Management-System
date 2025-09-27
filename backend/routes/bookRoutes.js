const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const {
  getBooks,
  getBook,
  createBook,
  updateBook,
  deleteBook,
  updateBookStatus,
  borrowBook,
} = require('../controllers/bookController');

// Setting multer
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'public/uploads/');
  },
  filename: function (req, file, cb) {
    const ext = path.extname(file.originalname);
    cb(null, Date.now() + ext);
  }
});
const upload = multer({ storage });

router.get('/', getBooks);
router.get('/:id', getBook);
router.post('/', upload.single('coverImage'), createBook); // Upload image
router.put('/:id', upload.single('coverImage'), updateBook);
router.delete('/:id', deleteBook);
router.patch("/:id/status", updateBookStatus);
router.patch("/:id/borrow", borrowBook);

module.exports = router;
