const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

const JWT_SECRET = process.env.JWT_SECRET || 'flexifit_super_secret_jwt_key_2026';

// Seed demo users in memory / fallback
const MOCK_USERS = [
  {
    id: 1,
    name: 'Rahul Sharma',
    email: 'client@flexifit.com',
    passwordHash: bcrypt.hashSync('client123', 8),
    role: 'Client',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
    subscriptionStatus: 'ACTIVE',
    plan: 'Pro',
    tokens: 8
  },
  {
    id: 2,
    name: 'Vikram Singh',
    email: 'trainer@flexifit.com',
    passwordHash: bcrypt.hashSync('trainer123', 8),
    role: 'Trainer',
    avatar: 'https://images.unsplash.com/photo-1567013127542-490d757e51fc?auto=format&fit=crop&w=150&q=80',
    specialty: 'Hypertrophy & Strength',
    kycStatus: 'APPROVED',
    rating: 4.9
  },
  {
    id: 3,
    name: 'Aarav Patel (Admin)',
    email: 'admin@flexifit.com',
    passwordHash: bcrypt.hashSync('admin123', 8),
    role: 'Admin',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80'
  }
];

// Auth Middleware: Verify Token
const verifyToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  if (!authHeader) {
    return res.status(401).json({ success: false, message: 'No auth token provided.' });
  }
  const token = authHeader.startsWith('Bearer ') ? authHeader.split(' ')[1] : authHeader;

  jwt.verify(token, JWT_SECRET, (err, decoded) => {
    if (err) {
      return res.status(403).json({ success: false, message: 'Failed to authenticate token.' });
    }
    req.userId = decoded.id;
    req.userRole = decoded.role;
    req.user = decoded;
    next();
  });
};

// Auth Middleware: Require Role
const requireRole = (allowedRoles) => {
  return (req, res, next) => {
    if (!req.userRole || !allowedRoles.includes(req.userRole)) {
      return res.status(403).json({
        success: false,
        message: `Forbidden: Access restricted to roles [${allowedRoles.join(', ')}]`
      });
    }
    next();
  };
};

// 1. POST /api/auth/login
router.post('/login', (req, res) => {
  const { email, password } = req.body;

  const user = MOCK_USERS.find((u) => u.email.toLowerCase() === (email || '').toLowerCase());
  if (!user) {
    return res.status(404).json({ success: false, message: 'User with this email not found.' });
  }

  const isValidPassword = bcrypt.compareSync(password || '', user.passwordHash);
  if (!isValidPassword) {
    return res.status(401).json({ success: false, message: 'Invalid credentials entered.' });
  }

  const token = jwt.sign(
    { id: user.id, name: user.name, email: user.email, role: user.role },
    JWT_SECRET,
    { expiresIn: '24h' }
  );

  const { passwordHash, ...userWithoutPassword } = user;
  res.status(200).json({
    success: true,
    message: 'Login successful',
    token,
    user: userWithoutPassword
  });
});

// 2. POST /api/auth/register
router.post('/register', (req, res) => {
  const { name, email, password, role } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ success: false, message: 'Name, email, and password are required.' });
  }

  const existingUser = MOCK_USERS.find((u) => u.email.toLowerCase() === email.toLowerCase());
  if (existingUser) {
    return res.status(400).json({ success: false, message: 'User with this email already exists.' });
  }

  const newUser = {
    id: MOCK_USERS.length + 1,
    name,
    email,
    passwordHash: bcrypt.hashSync(password, 8),
    role: role || 'Client',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80',
    subscriptionStatus: 'ACTIVE',
    plan: 'Pro',
    tokens: 5
  };

  MOCK_USERS.push(newUser);

  const token = jwt.sign(
    { id: newUser.id, name: newUser.name, email: newUser.email, role: newUser.role },
    JWT_SECRET,
    { expiresIn: '24h' }
  );

  const { passwordHash, ...userWithoutPassword } = newUser;
  res.status(201).json({
    success: true,
    message: 'Registration successful',
    token,
    user: userWithoutPassword
  });
});

// 3. GET /api/auth/me
router.get('/me', verifyToken, (req, res) => {
  const user = MOCK_USERS.find((u) => u.id === req.userId);
  if (!user) {
    return res.status(404).json({ success: false, message: 'User profile not found.' });
  }
  const { passwordHash, ...userWithoutPassword } = user;
  res.status(200).json({
    success: true,
    user: userWithoutPassword
  });
});

module.exports = {
  router,
  verifyToken,
  requireRole,
  MOCK_USERS
};
