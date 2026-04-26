const express = require('express');
const app = express();
const mongoose = require('mongoose');
const cors = require('cors');

// CORS
app.use(cors());

// JSON
app.use(express.json());

// Rotas da API
const routes = require('./Routes/routes');
app.use('/api', routes);

// MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB conectado"))
  .catch(err => console.log(err));

// Servidor
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server Started at ${PORT}`);
});