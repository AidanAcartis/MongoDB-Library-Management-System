const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const bookRoutes = require('./routes/bookRoutes');
const authRoutes = require('./routes/authRoutes');   
const userRoutes = require('./routes/userRoutes');
require('dotenv').config();
const path = require('path');

connectDB();

const app = express();
app.use(cors());
app.use(express.json());

// SERVIR LES IMAGES UPLOADÉES
// Quand le front demande http://localhost:5000/uploads/nom.png
app.use('/uploads', express.static(path.join(__dirname, 'public/uploads')));

// Routes API
app.use('/api/books', bookRoutes);
app.use('/api/auth', authRoutes);   
app.use('/api/users', userRoutes); 

module.exports = app;
