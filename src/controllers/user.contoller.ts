import { type Request, type Response } from 'express';
import { changeDefaultDeliveryDetails } from '../validation/user.schemas';
import { prisma } from '../../prisma/prisma';

export const getProfile = async (
  req: Request,
  res: Response,
): Promise<void> => {
  if (req.user) {
    res.status(200).json(req.user);
  } else {
    res.status(401).json({ message: 'Unauthorized' });
  }
};

export const changeAccountDetails = async (req: Request, res: Response) => {
  const validation = changeDefaultDeliveryDetails.safeParse(req.body);

  if (!validation.success) {
    res.status(400).json({ errors: validation.error.issues });
  } else {
    try {
      const userId = (req as any).user.id;
      const { phone, address } = validation.data;

      const updatedUser = await prisma.user.update({
        where: { id: userId },
        data: { phone, address },
      });

      res.status(200).json(updatedUser);
    } catch (error) {
      res.status(500).json({ message: 'Internal server error' });
    }
  }
};
