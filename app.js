const express = require('express');
const bodyParser = require('body-parser');
const libraryRoutes = require('./routes/library.routes');

const app = express();
app.use(bodyParser.json());

app.use('/library', libraryRoutes);

app.use((req, res) => {
    res.status(404).json({ message: "Route not found" });
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
