const express = require('express');
const app = express();
const path = require('path');

// CORS
app.use((req, res, next) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader('Access-Control-Allow-Methods', 'HEAD, GET, POST, PATCH, DELETE');
  res.header(
    "Access-Control-Allow-Headers",
    "Origin, X-Requested-With, Content-Type, Accept"
  );
  next();
});

// JSON
app.use(express.json());

// Rotas da API
const routes = require('./Routes/routes');
app.use('/api', routes);

// 🔥 FRONTEND
app.use(express.static(path.join(__dirname, 'public')));

// 🔥 Fallback
app.use((req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// MongoDB
const mongoose = require('mongoose');

mongoose.connect(process.env.MONGO_URI);

mongoose.Promise = global.Promise;

const db = mongoose.connection;

db.on('error', (error) => {
  console.log(error);
});

db.once('connected', () => {
  console.log('Database Connected');
});

// Servidor
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server Started at ${PORT}`);
});