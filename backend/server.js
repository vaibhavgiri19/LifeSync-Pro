require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./src/config/db');
const path = require('path');

const app = express();
app.use(cors({ origin: process.env.FRONTEND_URL || 'http://localhost:5173' }));
app.use(express.json({ limit: '5mb' }));

connectDB();

app.use('/api/auth', require('./src/routes/auth'));
app.use('/api/notes', require('./src/routes/notes'));
app.use('/api/tasks', require('./src/routes/tasks'));
app.use('/api/habits', require('./src/routes/habits'));
app.use('/api/mindmap', require('./src/routes/mindmap'));

app.get('/', (req, res) => res.send('Smart Life Organizer API'));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`http://localhost: ${PORT}`));
