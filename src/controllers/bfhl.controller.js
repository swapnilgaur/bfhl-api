/**
 * POST /bfhl controller: validate body (exactly one allowed key), compute result
 */

const mathUtils = require('../utils/math.utils');
const { getSingleWordResponse } = require('../services/gemini.service');

const OFFICIAL_EMAIL = 'swapnil1222.be23@chitkara.edu.in';

const ALLOWED_KEYS = ['fibonacci', 'prime', 'lcm', 'hcf', 'AI'];

/**
 * Validate request body: exactly one key, and it must be allowed
 */
function validateBody(body) {
  if (!body || typeof body !== 'object') {
    throw new Error('Request body must be a JSON object');
  }
  const keys = Object.keys(body);
  if (keys.length === 0) {
    throw new Error('Request body must contain exactly one key');
  }
  if (keys.length > 1) {
    throw new Error('Request body must contain exactly one key');
  }
  const key = keys[0];
  if (!ALLOWED_KEYS.includes(key)) {
    throw new Error(`Invalid key. Allowed keys: ${ALLOWED_KEYS.join(', ')}`);
  }
  return key;
}

/**
 * Validate value for each key and return computed result
 */
function validateAndCompute(key, value) {
  switch (key) {
    case 'fibonacci': {
      if (typeof value !== 'number' || !Number.isInteger(value) || value < 1) {
        throw new Error('fibonacci must be a positive integer');
      }
      return mathUtils.fibonacci(value);
    }
    case 'prime': {
      if (!Array.isArray(value) || value.length === 0) {
        throw new Error('prime must be a non-empty array of integers');
      }
      const invalid = value.some((x) => typeof x !== 'number' || !Number.isInteger(x));
      if (invalid) {
        throw new Error('prime array must contain only integers');
      }
      return mathUtils.primesFromArray(value);
    }
    case 'lcm': {
      if (!Array.isArray(value) || value.length === 0) {
        throw new Error('lcm must be a non-empty array of integers');
      }
      const invalidLcm = value.some((x) => typeof x !== 'number' || !Number.isInteger(x));
      if (invalidLcm) {
        throw new Error('lcm array must contain only integers');
      }
      return mathUtils.lcm(value);
    }
    case 'hcf': {
      if (!Array.isArray(value) || value.length === 0) {
        throw new Error('hcf must be a non-empty array of integers');
      }
      const invalidHcf = value.some((x) => typeof x !== 'number' || !Number.isInteger(x));
      if (invalidHcf) {
        throw new Error('hcf array must contain only integers');
      }
      return mathUtils.hcf(value);
    }
    case 'AI': {
      if (typeof value !== 'string' || value.trim() === '') {
        throw new Error('AI must be a non-empty string');
      }
      // Async: handled in handler
      return value.trim();
    }
    default:
      throw new Error('Invalid key');
  }
}

/**
 * POST /bfhl handler
 */
async function postBfhl(req, res, next) {
  try {
    const key = validateBody(req.body);
    const value = req.body[key];

    if (key === 'AI') {
      const apiKey = process.env.GEMINI_API_KEY;
      const singleWord = await getSingleWordResponse(value, apiKey);
      return res.status(200).json({
        is_success: true,
        official_email: OFFICIAL_EMAIL,
        data: singleWord,
      });
    }

    const data = validateAndCompute(key, value);
    return res.status(200).json({
      is_success: true,
      official_email: OFFICIAL_EMAIL,
      data,
    });
  } catch (err) {
    next(err);
  }
}

module.exports = { postBfhl, OFFICIAL_EMAIL };
