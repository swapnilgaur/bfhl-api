/**
 * Google Gemini API integration - returns single-word answer via Axios
 */

const axios = require('axios');

const GEMINI_BASE = 'https://generativelanguage.googleapis.com/v1beta';
const MODEL = 'gemini-1.5-flash';

/**
 * Get single-word AI response from Gemini for a question
 * @param {string} question - Non-empty string question
 * @param {string} apiKey - GEMINI_API_KEY
 * @returns {Promise<string>} - Single word, punctuation and extra spaces removed
 */
async function getSingleWordResponse(question, apiKey) {
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY is not configured');
  }

  const url = `${GEMINI_BASE}/models/${MODEL}:generateContent?key=${apiKey}`;
  const payload = {
    contents: [
      {
        parts: [
          {
            text: `Answer the following question with exactly ONE word only. No punctuation, no explanation. Just a single word.\n\nQuestion: ${question}`,
          },
        ],
      },
    ],
    generationConfig: {
      maxOutputTokens: 32,
      temperature: 0.2,
    },
  };

  let data;
  try {
    const response = await axios.post(url, payload, {
      headers: { 'Content-Type': 'application/json' },
      timeout: 15000,
    });
    data = response.data;
  } catch (axiosErr) {
    const msg = axiosErr.response?.data?.error?.message || axiosErr.message || 'Gemini API request failed';
    throw new Error(msg);
  }

  const text =
    data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim() || '';
  // Single word: remove punctuation, collapse spaces, take first word
  const singleWord = text
    .replace(/[^\w\s]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .split(/\s/)[0] || '';

  return singleWord || 'Unknown';
}

module.exports = { getSingleWordResponse };
