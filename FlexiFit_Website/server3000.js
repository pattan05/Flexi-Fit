const express = require('express');
const path = require('path');
const app = express();

// Serve static HTML/CSS/JS files from root directory
app.use(express.static(__dirname));

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`🌐 Static Web Server active on http://localhost:${PORT}`);
});
