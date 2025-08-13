import express from 'express';
import cors from 'cors';
import connectDB from './config/db.js';
import cronJobsRouter from './routes/cronJobs.js';
import { startScheduler } from './services/cronService.js';
import { initSocket } from './services/socket.js';

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Database
connectDB();

// Routes
app.use('/api/jobs', cronJobsRouter);

// Start server
const server = app.listen(3000, () => {
  console.log('Server running on http://localhost:3000');
  startScheduler();
});

// Socket.IO
initSocket(server);