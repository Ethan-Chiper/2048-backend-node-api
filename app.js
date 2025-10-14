const express = require('express');
const connectDB = require('./Config/Database');
const gameRoutes = require('./Routes/GameRoutes');
const cors = require('cors');
const app = express();

// Allow requests from your frontend
app.use(cors({
  origin: 'http://localhost:2414', // frontend URL
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  credentials: true
}));

connectDB();
app.use(express.json());
app.use('/api/game', gameRoutes);

const PORT = 2514;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
