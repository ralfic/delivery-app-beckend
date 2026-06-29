import { Router } from 'express';
import {
  getProfile,
  changeAccountDetails,
} from '../controllers/user.contoller';

const router = Router();

router.get('/profile', getProfile);

router.patch('/profile', changeAccountDetails);

export default router;
