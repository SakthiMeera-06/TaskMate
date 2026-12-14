const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();
const taskRoutes = require('./routes/taskRoutes');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use('/api/tasks', taskRoutes);

// Test API
app.get('/', (req, res) => {
    res.send('Welcome to TaskMate API!');
});

// MongoDB connection
mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log('MongoDB Connected Successfully!');

        const PORT = process.env.PORT || 5000;

        app.listen(PORT, () => {
            console.log(`TaskMate server running on port ${PORT}`);
        });
    })
    .catch((error) => {
        console.error('MongoDB Connection Failed:', error.message);
    });