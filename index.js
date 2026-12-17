const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use('/images', express.static(path.join(__dirname, 'public', 'images')));

app.get('/', (req, res) => {
  res.send(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Docker Hub JS Starter</title>
  <style>
    body { font-family: system-ui, sans-serif; max-width: 840px; margin: 2rem auto; padding: 0 1rem; line-height: 1.5; }
    .gallery { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 1rem; margin-top: 1.5rem; }
    img { width: 100%; height: auto; border-radius: 8px; border: 1px solid #ddd; }
  </style>
</head>
<body>
  <h1>Docker Hub JavaScript Starter</h1>
  <p>Serving static images from <code>/images</code> inside a container.</p>
  <div class="gallery">
    <div>
      <img src="/images/sample-1.png" alt="Sample 1" />
      <p><code>/images/sample-1.png</code></p>
    </div>
    <div>
      <img src="/images/sample-2.png" alt="Sample 2" />
      <p><code>/images/sample-2.png</code></p>
    </div>
  </div>
</body>
</html>`);
});

app.get('/health', (req, res) => {
  res.json({ status: 'ok', images: ['/images/sample-1.png', '/images/sample-2.png'] });
});

app.listen(PORT, () => {
  console.log(\`Server running on http://localhost:\${PORT}\`);
});
