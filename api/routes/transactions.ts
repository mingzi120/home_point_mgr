import { Router } from 'express';
import { TransactionController } from '../controllers/transactionController';

const router = Router();

router.get('/', TransactionController.getTransactions);
router.get('/:id', TransactionController.getTransaction);
router.put('/:id', TransactionController.updateTransaction);
router.delete('/:id', TransactionController.deleteTransaction);

export default router;