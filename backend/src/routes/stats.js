import express from 'express';
import prisma from '../prisma.js';
import auth from '../middleware/auth.js';

const router = express.Router();
router.use(auth);

router.get('/', async (req, res) => {
  const transactions = await prisma.transaction.findMany({
    where: { userId: req.user.userId },
    orderBy: { date: 'asc' }
  });

  const totals = transactions.reduce(
    (acc, tx) => {
      acc.amount += tx.amount;
      acc.tva += tx.tva;
      acc.urssaf += tx.urssaf;
      acc.incomeTax += tx.incomeTax;
      acc.net += tx.net;
      return acc;
    },
    { amount: 0, tva: 0, urssaf: 0, incomeTax: 0, net: 0 }
  );

  const monthlyMap = new Map();
  transactions.forEach((tx) => {
    const key = tx.date.toISOString().slice(0, 7);
    const prev = monthlyMap.get(key) ?? 0;
    monthlyMap.set(key, Math.round((prev + tx.amount) * 100) / 100);
  });

  const monthly = Array.from(monthlyMap.entries()).map(([month, revenue]) => ({ month, revenue }));

  res.json({ totals, monthly, count: transactions.length });
});

export default router;
