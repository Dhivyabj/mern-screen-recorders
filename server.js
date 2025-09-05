const express = require('express');
const cors = require('cors');
const recordingsRoute = require('./routes/recordings');

const app = express();
app.use(cors());
app.use(express.json());
app.use('/uploads', express.static('uploads')); // serve uploaded files
app.use('/api/recordings', recordingsRoute);

const PORT = 5001;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});