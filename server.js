const express = require('express');
const app = express();
const db = require('./db');// Establishes connection to the database

app.use(express.json()); // Use built-in middleware for JSON parsing

app.get('/', function (_, res) {
  res.send('Welcome to the my hotel');
});

const personRoutes = require('./routes/personRoutes');
const menuItemRoutes = require('./routes/manuItemRoutes');


app.use('/person', personRoutes);
app.use('/menu', menuItemRoutes);

app.listen(3000, () => {
    console.log('Server is running on http://localhost:3000');
});