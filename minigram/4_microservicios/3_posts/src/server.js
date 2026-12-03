import express from 'express';
import postsRouter from './routers/posts.router.js';
import cors from 'cors';

const app = express();
const port = 3000;

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(cors());

app.use('/uploads', express.static('uploads')); // Para poder ver imagenes
app.use('/posts', postsRouter);

app.listen(port, () => {
    console.log(`Example app listening on port http://localhost:${port}`);
});