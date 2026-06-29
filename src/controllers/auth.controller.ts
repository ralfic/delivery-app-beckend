import { prisma } from '../../prisma/prisma';
import { hashPassword } from '../utils/utils';
import { registerSchema } from '../validation/auth.schemas';
import { type Request, type Response } from 'express';

export const register = async (req: Request, res: Response): Promise<void> => {
  const validation = registerSchema.safeParse(req.body);
  if (!validation.success) {
    res.status(400).json({ errors: validation.error.issues });
  } else {
    try {
      const { email, password, fullName, phone } = validation.data;
      const hashedPassword = await hashPassword(password);

      const user = await prisma.user.create({
        data: {
          email: email,
          password: hashedPassword,
          fullName: fullName,
          phone: phone,
        },
      });
      if (!user) {
        throw new Error('Something went wrong');
      }

      res.status(201).json(user);
    } catch (error) {
      res.status(500).json({ message: 'Internal server error' });
    }
  }
};

export const login = async (req: Request, res: Response): Promise<void> => {
  if (req?.user) {
    res.status(200).json(req.user);
  } else {
    res.status(401).json({ message: 'Unauthorized' });
  }
};

export const logout = async (req: Request, res: Response): Promise<void> => {
  req.logout((err) => {
    if (err) {
      res.status(500).json({ message: 'Internal server error' });
    } else {
      res.status(200).json({ message: 'Logout successful' });
    }
  });
};
