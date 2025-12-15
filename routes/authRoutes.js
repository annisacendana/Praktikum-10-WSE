const express = require('express');
const { login } = require('../controllers/authController');

const router = express.Router();

// POST /api/v1/auth/token
router.post('/token', login);

module.exports = router;
