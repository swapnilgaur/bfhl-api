/**
 * Centralized error handling middleware
 * Sends consistent error response: is_success: false, official_email, error
 */

const { OFFICIAL_EMAIL } = require('../controllers/bfhl.controller');

function errorHandler(err, req, res, next) {
  const statusCode = err.statusCode || err.status || 400;
  const message = err.message || 'An error occurred';

  res.status(statusCode).json({
    is_success: false,
    official_email: OFFICIAL_EMAIL,
    error: message,
  });
}

module.exports = { errorHandler };
