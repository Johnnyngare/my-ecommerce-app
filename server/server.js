// Load environment variables from a .env file
require('dotenv').config();

const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose'); // <--- Make sure this line is here!

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(express.json());
app.use(cors());

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('MongoDB Connected successfully!'))
    .catch(err => console.error('MongoDB connection error:', err));

// Basic route to check if the server is running
app.get('/', (req, res) => {
    res.send('API is running...');
});

app.use('/api/products', require('./routes/productRoutes'));
// Start the server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});