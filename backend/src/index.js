import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import authRoutes from './routes/auth.js';
import transactionRoutes from './routes/transactions.js';
import statsRoutes from './routes/stats.js';

const app = express();
const port = process.env.PORT || 4000;

app.use(
  cors({
    origin: process.env.FRONTEND_URL || '*'
  })
);
app.use(express.json());
app.use(morgan('dev'));

app.get('/health', (_req, res) => res.json({ status: 'ok' }));
app.use('/auth', authRoutes);
app.use('/transactions', transactionRoutes);
app.use('/stats', statsRoutes);

app.listen(port, () => {
  console.log(`ProviziO backend running on http://localhost:${port}`);
});
