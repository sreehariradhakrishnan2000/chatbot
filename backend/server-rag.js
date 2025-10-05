const express = require('express');
const axios = require('axios');
const cors = require('cors');
const fs = require('fs');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

let knowledge = [];

// Load knowledge on start
if (fs.existsSync('knowledge.json')) {
  knowledge = JSON.parse(fs.readFileSync('knowledge.json'));
}

const headers = {
  'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`,
  'Content-Type': 'application/json',
};

async function getEmbedding(text) {
  const response = await axios.post('https://api.openai.com/v1/embeddings', {
    model: 'text-embedding-ada-002',
    input: text,
  }, { headers });
  return response.data.data[0].embedding;
}

function cosineSimilarity(a, b) {
  let dot = 0, normA = 0, normB = 0;
  for (let i = 0; i < a.length; i++) {
    dot += a[i] * b[i];
    normA += a[i] * a[i];
    normB += b[i] * b[i];
  }
  return dot / (Math.sqrt(normA) * Math.sqrt(normB));
}

app.post('/api/ingest', async (req, res) => {
  const { text } = req.body;
  try {
    const embedding = await getEmbedding(text);
    knowledge.push({ text, embedding });
    fs.writeFileSync('knowledge.json', JSON.stringify(knowledge));
    res.json({ message: 'Knowledge ingested successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error ingesting knowledge' });
  }
});

app.post('/api/ask', async (req, res) => {
  const { question } = req.body;
  try {
    const qEmb = await getEmbedding(question);
    let best = null;
    let maxSim = -1;
    for (let item of knowledge) {
      const sim = cosineSimilarity(qEmb, item.embedding);
      if (sim > maxSim) {
        maxSim = sim;
        best = item;
      }
    }
    const context = best ? best.text : 'No relevant knowledge found.';
    const response = await axios.post('https://api.openai.com/v1/chat/completions', {
      model: process.env.MODEL,
      messages: [
        { role: 'system', content: `Use this context to answer: ${context}` },
        { role: 'user', content: question }
      ],
    }, { headers });
    res.json({ reply: response.data.choices[0].message.content });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error processing question' });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`RAG Server running on port ${PORT}`));
