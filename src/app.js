/**
 * Express app: helmet, cors, JSON body parser, routes, error middleware
 */

require('dotenv').config();
const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const healthRoutes = require('./routes/health.routes');
const bfhlRoutes = require('./routes/bfhl.routes');
const { errorHandler } = require('./middleware/error.middleware');

const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json());

app.get('/health', healthRoutes.getHealth);
app.use('/bfhl', bfhlRoutes);

app.use(errorHandler);

module.exports = app;
