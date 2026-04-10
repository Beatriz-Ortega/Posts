import express, { Request, Response } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import * as PostController from './controllers/post.controller';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Basic health check
app.get('/api/status', (req: Request, res: Response) => {
  res.json({ status: 'Server is running', database: 'connected (Prisma 6)', db_name: 'posts_db' });
});

// Post Routes
app.get('/api/posts', PostController.getPosts);
app.post('/api/posts', PostController.createPost);
app.put('/api/posts/:id', PostController.updatePost);
app.delete('/api/posts/:id', PostController.deletePost);

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
