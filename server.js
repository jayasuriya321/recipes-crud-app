// server.js
require('dotenv').config();
const express = require('express');
const morgan = require('morgan');
const connectDB = require('./config/db');
const errorHandler = require('./middlewares/errorHandler');
const recipeRoutes = require('./routes/recipeRoutes');

const app = express();
app.use(express.json());
app.use(morgan('dev'));

// Connect DB
connectDB(process.env.MONGODB_URI);

// Routes
app.use('/api/recipes', recipeRoutes);

// Healthcheck
app.get('/', (req, res) => res.send('Recipes API running'));

// Error handler (must be last)
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
