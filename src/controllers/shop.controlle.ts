import { prisma } from '../../prisma/prisma';
import { type Request, type Response } from 'express';

export const getShops = async (req: Request, res: Response): Promise<void> => {
  const shops = await prisma.shop.findMany();

  try {
    res.status(200).json(shops);
  } catch (error) {
    res.status(500).json({ message: 'Internal server error' });
  }
};

export const getShopById = async (
  req: Request,
  res: Response,
): Promise<void> => {
  const { id } = req.params;
  const shop = await prisma.shop.findUnique({ where: { id: id as string } });
  try {
    res.status(200).json(shop);
  } catch (error) {
    res.status(500).json({ message: 'Internal server error' });
  }
};

export const getShopsFilteredByRating = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    // 1. Get the range from query params, e.g., /shops?range=4-5
    const { range } = req.query;

    if (!range || typeof range !== 'string') {
      res.status(400).json({ message: 'Range parameter is required' });
      return;
    }

    let min = 0;
    let max = 5;

    // 2. Parse the range string (e.g., "4.0-5.0")
    if (typeof range === 'string' && range.includes('-')) {
      const parts = range.split('-');
      if (parts.length !== 2) {
        res.status(400).json({ message: 'Invalid range format' });
        return;
      } else {
        min = parseFloat(parts[0] || '0.0');
        max = parseFloat(parts[1] || '5.0');
      }
    }

    // 3. Database Query with Range Filter
    const shops = await prisma.shop.findMany({
      where: {
        rating: {
          gte: min, // Greater than or equal to 4.0
          lte: max, // Less than or equal to 5.0
        },
        active: true,
      },
      orderBy: {
        rating: 'desc',
      },
    });

    res.status(200).json(shops);
  } catch (error) {
    console.error('Rating filter error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};
