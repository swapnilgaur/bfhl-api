/**
 * POST /bfhl route
 */

const express = require('express');
const { postBfhl } = require('../controllers/bfhl.controller');

const router = express.Router();
router.post('/', postBfhl);

module.exports = router;
