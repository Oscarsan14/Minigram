import bcrypt from 'bcrypt';
import db from '../database/database.js';
import jwt from 'jsonwebtoken';

// Register
// Register
export const register = async (req, res) => {
  const { username, email, password } = req.body;

  if (!username || !email || !password) {
    return res.status(400).json({
      error: 'Todos los campos son obligatorios'
    });
  }

  // Comprobar si el usuario existe
  const userExist = await db.query(
    'SELECT * FROM users WHERE username = $1 OR email = $2',
    [username, email]
  );

  if (userExist.rows.length > 0) {
    return res.status(400).json({
      error: 'El usuario o el correo ya están registrados'
    });
  }

  // Encriptar contraseña
  const hashedPassword = await bcrypt.hash(password, 10);

  // Guardar usuario
  await db.query(
    'INSERT INTO users (username, email, password) VALUES ($1, $2, $3)',
    [username, email, hashedPassword]
  );

  return res.status(201).json({
    message: 'Registro exitoso'
  });
};

// Login
export const login = async (req, res) => {
  const { username, password } = req.body;

  const userExist = await db.query(
    'SELECT * FROM users WHERE username = $1',
    [username]
  ).then((res) => res.rows[0]);

  if (!userExist) {
    return res.status(401).json({
      error: 'Usuario o contraseña incorrectos'
    });
  }

  const esCorrecto = bcrypt.compareSync(
    password,
    userExist.password
  );

  if (esCorrecto) {
    const token = jwt.sign(
      { id: userExist.id, username: userExist.username },
      'patata',
      { expiresIn: '1h' }
    );

    return res.json({ token });
  } else {
    return res.status(401).json({
      error: 'Usuario o contraseña incorrectos'
    });
  }
};

// Logout
export const logout = (req, res) => {
  res.clearCookie('username')
  res.redirect('/')
}