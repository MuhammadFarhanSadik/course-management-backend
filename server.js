const express = require('express');
const dotenv = require('dotenv');
const cookieParser = require('cookie-parser');
const connectDB = require('./config/db');
const authRoutes = require('./routes/authRoutes');
const courseRoutes = require('./routes/courseRoutes');

// Load env vars
dotenv.config();

// Connect to Database
connectDB();

const app = express();

// Body parsers middleware
app.use(express.json());
app.use(cookieParser()); // Necessary for parsing cookies containing the JWT

// Mount routers
app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/courses', courseRoutes);

// Fallback Route handler 
app.use((req, res) => {
    res.status(404).json({ success: false, message: "Route endpoint down or completely missing." });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running in mode on port ${PORT}`);
});