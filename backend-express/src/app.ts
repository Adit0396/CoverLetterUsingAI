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

app.use('/generate', generateRouter);

export default app;
