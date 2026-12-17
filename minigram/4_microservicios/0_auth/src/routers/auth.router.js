import { Router } from 'express';
import { login, logout, register } from '../services/auth.service.js';
import jwt from 'jsonwebtoken';

const authRouter = Router();

// Login
authRouter.get('/login', (req, res) => {
  res.render('auth/login', { error: null });
});

authRouter.post('/login', login);

// Logout
authRouter.get('/logout', logout);

// Register
authRouter.get('/register', (req, res) => {
  res.render('auth/register', { error: null });
});

authRouter.post('/register', register);

const secretKey = 'patata';

// Validar token
authRouter.get('/validate', (req, res) => {
  const authHeader = req.headers.authorization;
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    console.log('No token provided');
    return res.status(401).json({ message: 'No token provided' });
  }

  jwt.verify(token, secretKey, (err, data) => {
    if (err) {
      console.log('Invalid token');
      return res.status(401).json({ message: 'Invalid token' });
    }

    console.log('Valid token for user: ', data.username);
    res.setHeader('x-user-name', data.username);
    res.sendStatus(200);
  });
});

export default authRouter;