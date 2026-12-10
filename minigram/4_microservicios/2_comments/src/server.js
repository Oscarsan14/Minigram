import express from 'express';
import commentRouter from './routers/comments.router.js';
import cors from 'cors';

const app = express();
const port = 3000;

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(cors());

app.use('/api/comments', commentRouter);

app.listen(port, () => {
    console.log(`Example app listening on port http://localhost:${port}`);
});