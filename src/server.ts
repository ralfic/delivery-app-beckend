import 'dotenv/config';
import cors from 'cors';
import express, { type Request, type Response } from 'express';
import { prisma } from '../prisma/prisma';
import router from './routes';
import passport from './strategies/local.strategy';
import session from 'express-session';

const PORT = process.env.PORT || 3434;
const app = express();

app.use(express.json());
app.use(
  session({
    secret: process.env.SESSION_SECRET || 'secret',
    resave: false,
    saveUninitialized: false,
  }),
);

app.use(passport.initialize());
app.use(passport.session());
app.use(
  cors({
    credentials: true,
    origin: [process.env.ORIGIN_PRODUCTION_URL || 'http://localhost:5173'],
    optionsSuccessStatus: 200,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
  }),
);

app.get('/', (req: Request, res: Response) => {
  res.send('API is running... 🚀');
});

app.use(router);

app.listen(PORT, async () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);

  try {
    await prisma.$connect();
    console.log('📦 Database connected successfully');
  } catch (e) {
    console.error('❌ Database connection error:', e);
  }
});

process.on('SIGINT', async () => {
  await prisma.$disconnect();
  process.exit(0);
});
