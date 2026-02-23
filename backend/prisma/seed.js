import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';
import { computeAll } from '../src/services/calculator.js';

const prisma = new PrismaClient();

async function main() {
  const passwordHash = await bcrypt.hash('demo1234', 10);

  const user = await prisma.user.upsert({
    where: { email: 'demo@provizio.app' },
    update: {},
    create: {
      name: 'Demo User',
      email: 'demo@provizio.app',
      passwordHash
    }
  });

  const data = [1200, 850, 2400, 1350, 1750].map((amount, i) => {
    const c = computeAll(amount);
    const d = new Date();
    d.setDate(d.getDate() - i * 7);

    return {
      amount,
      description: `Client payment #${i + 1}`,
      date: d,
      userId: user.id,
      ...c
    };
  });

  await prisma.transaction.createMany({ data, skipDuplicates: true });

  console.log('Seed complete. Login: demo@provizio.app / demo1234');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
