const dns = require('dns');
dns.setServers(['8.8.8.8', '1.1.1.1']);

const express = require('express');
const mongoose = require('mongoose');
const courseRouter = require('./routes/courseRouter');

const app = express();
const PORT = 5000;
const MONGO_URI = 'mongodb+srv://amirabotros198_db_user:dTNdypAhDcPTb4PJ@cluster0.xxpvq75.mongodb.net/courseDB?retryWrites=true&w=majority';

// Built-in middleware to parse JSON request bodies
app.use(express.json());

// Mount the courses router
app.use('/courses', courseRouter);

app.get('/', (req, res) => res.send('Course Management API is running'));

// 404 fallback for unmatched routes
app.use((req, res) => {
  res.status(404).json({ message: 'Route not found' });
});

// Connect to MongoDB, then start the server
const startServer = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('Successful Connection to MongoDB');
    app.listen(PORT, () => {
      console.log(`Server is running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('Database connection failed:', error);
  }
};

startServer();