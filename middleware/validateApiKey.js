const ApiKey = require('../models/ApiKey');

async function validateApiKey(req, res, next) {
  try {
    const apiKey = req.headers['x-api-key'];

    if (!apiKey) {
      return res.status(401).json({
        message: 'API Key tidak ditemukan'
      });
    }

    const validKey = await ApiKey.findOne({
      key: apiKey,
      status: 'active'
    });

    if (!validKey) {
      return res.status(401).json({
        message: 'API Key tidak valid'
      });
    }

    req.apiKey = validKey; // opsional (logging)
    next();
  } catch (err) {
    res.status(500).json({
      message: 'Error validasi API Key'
    });
  }
}

module.exports = validateApiKey;
