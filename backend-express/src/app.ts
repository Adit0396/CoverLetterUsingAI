import express from 'express';
import dotenv from 'dotenv';
import generateRouter from './routes/generate';
import cors from 'cors';

dotenv.config();

const app = express();

app.use(express.json());

app.use(cors({
  origin: [
    'http://localhost:5173',
    'http://localhost:3000',
    'https://coverletterusingai.onrender.com'
  ],
  methods: ['GET', 'POST'],
  credentials: true
}));

app.get('/health', (_, res) => {
  res.status(200).send('OK');
});

// ✅ Allow your frontend and local dev
app.use(cors({
  origin: [
    'http://localhost:5173',                // Vite dev server
    'http://localhost:3000',                // if using CRA dev server
    'https://coverletterusingai-frontend.onrender.com' // deployed frontend
  ],
  methods: ['GET', 'POST'],
  credentials: true // keep if using cookies/auth
}));

// Health check endpoint
app.get('/health', (_, res) => {
  res.status(200).send('OK');
});

// API route
app.use('/generate', generateRouter);

export default app;
