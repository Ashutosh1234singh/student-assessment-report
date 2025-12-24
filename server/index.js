import express from 'express';
import cors from 'cors';
import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

app.get('/api/scores', (req, res) => {
  try {
    const dataPath = join(__dirname, '../data/scores.json');
    const data = readFileSync(dataPath, 'utf8');
    const scores = JSON.parse(data);
    res.json(scores);
  } catch (error) {
    res.status(500).json({ error: 'Failed to read scores data' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
