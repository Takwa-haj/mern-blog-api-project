const express = require('express');
const articleRoutes = require('./routes/articleRoutes');

const app = express();
const PORT = 3000;

app.use(express.json());

// Montage du routeur avec prefixe de ressource
app.use('/api/articles', articleRoutes);

// Route racine
app.get('/', (req, res) => {
  res.json({ message: "Hello, I am the blog API (SoC architecture)" });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
