const User = require('../models/User');
const generateToken = require('../utils/generateToken');

async function login(req, res) {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({
      message: 'Username dan password wajib diisi'
    });
  }

  const user = await User.findOne({ username });

  if (user && (await user.matchPassword(password))) {
    return res.status(200).json({
      access_token: generateToken(user),
      token_type: 'Bearer',
      role: user.role
    });
  }

  return res.status(401).json({
    message: 'Username atau password salah'
  });
}

module.exports = { login };
