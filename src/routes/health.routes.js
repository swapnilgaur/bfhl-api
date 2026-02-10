/**
 * GET /health - Health check endpoint
 */

const { OFFICIAL_EMAIL } = require('../controllers/bfhl.controller');

function getHealth(req, res) {
  res.status(200).json({
    is_success: true,
    official_email: OFFICIAL_EMAIL,
  });
}

module.exports = { getHealth };
