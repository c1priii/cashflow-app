const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json()); // This allows the server to parse JSON data send by the frontend

// Basic Route
app.get('/', (req, res) => {
    res.send('Cashflow Server is running!');
});

// Start Server
app.listen(PORT, () => {
    console.log('Server is running on port ${PORT}');
});
