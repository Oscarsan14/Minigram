import express from 'express';
import authRouter from './routers/auth.router.js';
import cors from 'cors';

const app = express();
const port = 3000;

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(cors());

app.use('/api/auth', authRouter);

app.listen(port, () => {
    console.log(`Example app listening on port http://localhost:${port}`);
});