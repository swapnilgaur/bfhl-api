BFHL REST API

Production-ready Node.js REST API developed for the Bajaj Finserv BFHL assessment. The application exposes two public endpoints: GET /health and POST /bfhl. It is built using Express.js with standard security and middleware practices, and integrates Google Gemini for AI-based responses.

======================================================================
PROJECT OVERVIEW
======================================================================

Endpoints:
1. GET /health
   - Health check endpoint
   - Confirms API availability and returns official email

2. POST /bfhl
   - Accepts a JSON request body containing exactly one supported key
   - Returns a computed result or a single-word AI response

Supported Keys and Behavior:

Key        | Input Type        | Output
-----------|------------------|----------------------------------
fibonacci | Integer           | Fibonacci series (array)
prime     | Integer Array     | Prime numbers filtered from array
lcm       | Integer Array     | Least Common Multiple (LCM)
hcf       | Integer Array     | Highest Common Factor (HCF)
AI        | String (question) | Single-word AI response (Gemini)

======================================================================
API DETAILS
======================================================================

1. GET /health

Purpose:
Used to verify that the API is running and publicly accessible.

Successful Response (HTTP 200):

{
  "is_success": true,
  "official_email": "swapnil1222.be23@chitkara.edu.in"
}

Example:
curl https://YOUR_DEPLOYED_API_URL/health

---------------------------------------------------------------------

2. POST /bfhl

Rules:
- Request body must be valid JSON
- Exactly one key must be present
- Allowed keys: fibonacci, prime, lcm, hcf, AI
- Invalid input or multiple keys result in HTTP 400

Successful Response (HTTP 200):

{
  "is_success": true,
  "official_email": "swapnil1222.be23@chitkara.edu.in",
  "data": "<result>"
}

Error Response (HTTP 4xx / 5xx):

{
  "is_success": false,
  "official_email": "swapnil1222.be23@chitkara.edu.in",
  "error": "Descriptive error message"
}

======================================================================
SAMPLE REQUESTS
======================================================================

Fibonacci:
Request:
{
  "fibonacci": 5
}

Response:
{
  "is_success": true,
  "official_email": "swapnil1222.be23@chitkara.edu.in",
  "data": [0, 1, 1, 2, 3]
}

Prime:
Request:
{
  "prime": [2, 3, 4, 5, 6, 7]
}

Response:
{
  "is_success": true,
  "official_email": "swapnil1222.be23@chitkara.edu.in",
  "data": [2, 3, 5, 7]
}

LCM:
Request:
{
  "lcm": [4, 6, 8]
}

Response:
{
  "is_success": true,
  "official_email": "swapnil1222.be23@chitkara.edu.in",
  "data": 24
}

HCF:
Request:
{
  "hcf": [12, 18, 24]
}

Response:
{
  "is_success": true,
  "official_email": "swapnil1222.be23@chitkara.edu.in",
  "data": 6
}

AI:
Request:
{
  "AI": "What is the capital of France?"
}

Response:
{
  "is_success": true,
  "official_email": "swapnil1222.be23@chitkara.edu.in",
  "data": "Paris"
}

======================================================================
ENVIRONMENT VARIABLES
======================================================================

Variable Name      | Required | Description
-------------------|----------|--------------------------------
PORT               | No       | Server port (default: 3000)
GEMINI_API_KEY     | Yes*     | Google Gemini API key

* Required only when using the AI key.

Setup Instructions:
1. Copy .env.example to .env
2. Add your Gemini API key

======================================================================
LOCAL DEVELOPMENT
======================================================================

Commands:
npm install
npm start

The server will run at:
http://localhost:3000

======================================================================
DEPLOYMENT OPTIONS
======================================================================

Vercel:
- Import GitHub repository
- Add GEMINI_API_KEY as an environment variable
- Deploy and obtain public URL

Railway:
- Deploy directly from GitHub
- Set GEMINI_API_KEY in Variables section
- Start command: npm start

Render:
- Create a Web Service
- Build command: npm install
- Start command: npm start
- Add GEMINI_API_KEY in Environment settings

======================================================================
PROJECT STRUCTURE
======================================================================

bfhl-api/
│
├── src/
│   ├── routes/
│   │   ├── bfhl.routes.js
│   │   └── health.routes.js
│   ├── controllers/
│   │   └── bfhl.controller.js
│   ├── services/
│   │   └── gemini.service.js
│   ├── utils/
│   │   └── math.utils.js
│   ├── middleware/
│   │   └── error.middleware.js
│   └── app.js
│
├── server.js
├── index.js
├── .env.example
├── package.json
└── README.txt

======================================================================
FINAL NOTE
======================================================================

Ensure that the official Chitkara University email is correctly configured in:
src/controllers/bfhl.controller.js

All API responses rely on this value for official verification.
