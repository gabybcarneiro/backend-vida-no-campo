require('dotenv').config();
const express = require('express');
const sequelize = require('./src/config/database');
const animalRoutes = require('./src/routes/animalRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.use('/animals', animalRoutes);

// Database Sync & Server Start
sequelize.sync()
  .then(() => {
    console.log('Database connected and synchronized');
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error('Error connecting to the database:', err);
  });
