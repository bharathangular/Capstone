require('dotenv').config();  // ← must be first line before anything else
const app = require('./app');
const connectDB = require('./config/db');
const PORT = process.env.PORT || 3000;
connectDB();
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`); // ← THIS is the actual server instance
});