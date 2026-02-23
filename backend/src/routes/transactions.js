import express from 'express';
import { stringify } from 'csv-stringify/sync';
import prisma from '../prisma.js';
import auth from '../middleware/auth.js';
import { computeAll } from '../services/calculator.js';

const router = express.Router();

router.use(auth);

router.get('/', async (req, res) => {
  const transactions = await prisma.transaction.findMany({
    where: { userId: req.user.userId },
    orderBy: { date: 'desc' }
  });

  res.json({ transactions });
});

router.post('/', async (req, res) => {
  const { amount, description } = req.body;

  if (!amount || Number(amount) <= 0 || !description) {
    return res.status(400).json({ error: 'amount > 0 and description required' });
  }

  const parsedAmount = Number(amount);
  const computed = computeAll(parsedAmount);

  const transaction = await prisma.transaction.create({
    data: {
      amount: parsedAmount,
      description,
      userId: req.user.userId,
      ...computed
    }
  });

  return res.status(201).json({ transaction });
});

router.get('/export.csv', async (req, res) => {
  const transactions = await prisma.transaction.findMany({
    where: { userId: req.user.userId },
    orderBy: { date: 'desc' }
  });

  const csv = stringify(transactions, {
    header: true,
    columns: ['id', 'date', 'description', 'amount', 'tva', 'urssaf', 'incomeTax', 'net']
  });

  res.setHeader('Content-Type', 'text/csv');
  res.setHeader('Content-Disposition', 'attachment; filename="transactions.csv"');
  res.send(csv);
});

export default router;
