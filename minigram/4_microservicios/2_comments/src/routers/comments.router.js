import { Router } from 'express';
import { listComments, createComment, deleteComment } from '../services/comments.services.js';

const commentsRouter = Router();

// Devuelve todos los comentarios
commentsRouter.get('/list/:postId', listComments);

// Crear un comentario
commentsRouter.post('/create/:postId', createComment)

// Eliminar un comentario
commentsRouter.delete('/delete/:commentId', deleteComment);

// Al final exportamos el router
export default commentsRouter;