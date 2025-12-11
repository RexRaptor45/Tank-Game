require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');

const authRoutes = require('./routes/auth');
const scoreRoutes = require('./routes/scores');

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/scores', scoreRoutes);

const PORT = process.env.PORT || 4000;
connectDB(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/tankgame')
  .then(()=> app.listen(PORT, ()=> console.log(`Server listening ${PORT}`)))
  .catch(err => { console.error(err); process.exit(1); });
