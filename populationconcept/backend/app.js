import express from 'express';
import cors from 'cors';
import connectDB from './config/db.js';
import authorRoutes from './routes/authors.js';
import bookRoutes from './routes/books.js';
import categoryRoutes from './routes/categories.js';

const app = express();

app.use(cors());
app.use(express.json());

connectDB();

app.use('/api/authors', authorRoutes);
app.use('/api/books', bookRoutes);
app.use('/api/categories', categoryRoutes);

const PORT=3020;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

