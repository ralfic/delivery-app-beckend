import type { ProductCategory } from '../../generated/prisma/enums';
import { prisma } from '../../prisma/prisma';
import { type Request, type Response } from 'express';

export const getProducts = async (
  req: Request,
  res: Response,
): Promise<void> => {
  const products = await prisma.product.findMany();

  try {
    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({ message: 'Internal server error' });
  }
};

export const getProductById = async (
  req: Request,
  res: Response,
): Promise<void> => {
  const { id } = req.params;
  const product = await prisma.product.findUnique({
    where: { id: id as string },
  });
  try {
    res.status(200).json(product);
  } catch (error) {
    res.status(500).json({ message: 'Internal server error' });
  }
};

export const getProductsByShopId = async (
  req: Request,
  res: Response,
): Promise<void> => {
  const { id } = req.params;
  const products = await prisma.product.findMany({
    where: { shopId: id as string },
  });
  try {
    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({ message: 'Internal server error' });
  }
};

export const getFilteredProducts = async (
  req: Request,
  res: Response,
): Promise<void> => {
  const { category, storId, sort } = req.params;
  const products = await prisma.product.findMany({
    where: {
      category: category ? (category as ProductCategory) : undefined,
    },
    orderBy: {
      price:
        sort === 'price_asc'
          ? 'asc'
          : sort === 'price_desc'
            ? 'desc'
            : undefined,
      name: sort === 'name_asc' ? 'asc' : undefined,
    },
  });
  try {
    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({ message: 'Internal server error' });
  }
};
