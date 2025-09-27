const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const bookRoutes = require('./routes/bookRoutes');
const authRoutes = require('./routes/authRoutes');   
const userRoutes = require('./routes/userRoutes');
const loanRoutes = require('./routes/loanRoutes');
const notifRoutes = require('./routes/notifRoutes');
const notificationRoutes = require('./routes/notificationRoutes');
require('dotenv').config();
const path = require('path');

connectDB();

const app = express();
app.use(cors());
app.use(express.json());

// SERVE UPLOADED IMAGES
// When the frontend requests http://localhost:5000/uploads/nom.png
app.use('/uploads', express.static(path.join(__dirname, 'public/uploads')));

// Routes API
app.use('/api/books', bookRoutes);
app.use('/api/auth', authRoutes);   
app.use('/api/users', userRoutes); 
app.use('/api/loans', loanRoutes);
app.use('/api/notifs', notifRoutes);
app.use('/api/notifications', notificationRoutes);

module.exports = app;
