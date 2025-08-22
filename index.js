const express = require('express');
const { createCanvas } = require('canvas');

const app = express();
const PORT = process.env.PORT || 3000;

app.get('/:size', (req, res) => {
    const size = req.params.size;
    const match = size.match(/^(\d+)x(\d+)$/);

    if (!match)
    {
        return res.status(400).send('Size must be in the format WIDTHxHEIGHT, e.g., 300x200');
    }

    const width = parseInt(match[1], 10);
    const height = parseInt(match[2], 10);

    const canvas = createCanvas(width, height);
    const ctx = canvas.getContext('2d');

    ctx.fillStyle = '#CCCCCC';
    ctx.fillRect(0, 0, width, height);

    ctx.fillStyle = "#555555";
    ctx.font = `${Math.floor(width / 10)}px sans-serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(`${width} x ${height}`, width / 2, height / 2);

    res.setHeader("Content-Type", "image/png");
    canvas.pngStream().pipe(res);
});

app.listen(PORT, () => {
  console.log(`✅ Placeholder API running at http://localhost:${PORT}`);
});