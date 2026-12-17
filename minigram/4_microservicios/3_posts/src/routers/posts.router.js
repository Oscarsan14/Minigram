// Logica para implementar la creacion de posts
import { Router } from 'express';
import { upload } from '../middlewares/upload.js';
import { createPost, deletePost, getFeed } from '../services/posts.service.js';

const postsRouter = Router();

postsRouter.post('/create-post', upload.single('image'), createPost);

postsRouter.get('/feed', getFeed);

postsRouter.delete('/delete-post/:id', deletePost)

export default postsRouter