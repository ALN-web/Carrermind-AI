import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import Groq from 'groq-sdk';

dotenv.config({ path: './backend/.env' });

const app = express();
const port = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Initialize Groq client
const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

// Routes
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Backend server is running' });
});

// Groq chat completion endpoint
app.post('/api/chat/groq', async (req, res) => {
  try {
    const { messages, model = 'llama-3.1-8b-instant' } = req.body;
    
    if (!messages) {
      return res.status(400).json({ error: 'Messages are required' });
    }

    const completion = await groq.chat.completions.create({
      messages,
      model,
    });

    res.json(completion.choices[0]?.message || {});
  } catch (error) {
    console.error('Groq API Error:', error);
    res.status(500).json({ error: 'Failed to communicate with Groq API' });
  }
});

// Hindsight API endpoint (assuming it's a standard REST endpoint, 
// using generic fetch since there isn't a specific SDK standard for it mentioned)
app.post('/api/chat/hindsight', async (req, res) => {
  try {
    const { prompt, endpoint = 'generate' } = req.body; // Defaulting to some generic structure
    const hindsightUrl = `https://api.hindsight.ai/v1/${endpoint}`; // This is a placeholder standard URL, might need adjustment

    const response = await fetch(hindsightUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.HINDSIGHT_API_KEY}`,
      },
      body: JSON.stringify({ prompt }),
    });

    if (!response.ok) {
      throw new Error(`Hindsight API Error: ${response.status} ${response.statusText}`);
    }

    const data = await response.json();
    res.json(data);
  } catch (error) {
    console.error('Hindsight API Error:', error);
    res.status(500).json({ error: 'Failed to communicate with Hindsight API' });
  }
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
