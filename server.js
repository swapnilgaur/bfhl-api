/**
 * Server entry: listen on process.env.PORT for Vercel/Railway/Render compatibility
 */

const app = require('./src/app');

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
