import { Router } from 'express';
import { UserController } from '../controllers/userController';

const router = Router();

router.get('/', UserController.getUsers);
router.get('/:id', UserController.getUser);
router.put('/:id', UserController.updateUser);
router.post('/:id/score', UserController.operateScore);
router.post('/:id/money', UserController.operateMoney);

export default router;