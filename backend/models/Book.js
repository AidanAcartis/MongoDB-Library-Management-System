const mongoose = require('mongoose');

const bookSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
    },
    author: {
      type: String
    },
    publishedDate: {
      type: Date
    },
    description:  {
        type: String,
        required: true,
    },
    category:  {
        type: String,
        required: true,
    },
    available: {
        type: Boolean,
        required: true,
    },
    coverImage: {
        type: String
    },
    stock: {
      type: Number,
      required: true
    }
  }, {
    timestamps: true,
  });

module.exports = mongoose.model('Book', bookSchema);
