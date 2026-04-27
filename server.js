const express = require('express');
const app = express();

// Middleware to parse form data from POST requests
app.use(express.urlencoded({ extended: true }));

// Set EJS as the view engine
app.set('view engine', 'ejs');

// GET / — render the survey form
app.get('/', (req, res) => {
  res.render('index');
});

// POST /result — handle form submission and display results
app.post('/result', (req, res) => {
  const formData = {
    name:     req.body.name,
    location: req.body.location,
    language: req.body.language,
    comment:  req.body.comment
  };
  res.render('result', { formData });
});

// Start the server
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
