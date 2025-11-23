import { Request, Response } from 'express';
import { TransactionService } from '../services';

export class TransactionController {
  static async getTransactions(req: Request, res: Response): Promise<void> {
    try {
      const { user_id, month, limit } = req.query;
      const filters = {
        user_id: user_id ? parseInt(user_id as string) : undefined,
        month: month as string,
        limit: limit ? parseInt(limit as string) : undefined
      };
      
      console.log('Transaction filters:', filters);
      const transactions = await TransactionService.getTransactions(filters);
      console.log('Found transactions:', transactions.length);
      res.json(transactions);
    } catch (error) {
      console.error('Error getting transactions:', error);
      res.status(500).json({ error: '获取交易记录失败' });
    }
  }

  static async getTransaction(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const transaction = await TransactionService.getTransactionById(parseInt(id));
      if (!transaction) {
        res.status(404).json({ error: '交易记录不存在' });
        return;
      }
      res.json(transaction);
    } catch (error) {
      res.status(500).json({ error: '获取交易记录失败' });
    }
  }

  static async updateTransaction(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const transactionData = req.body;
      const transaction = await TransactionService.updateTransaction(parseInt(id), transactionData);
      if (!transaction) {
        res.status(404).json({ error: '交易记录不存在' });
        return;
      }
      res.json(transaction);
    } catch (error) {
      res.status(500).json({ error: '更新交易记录失败' });
    }
  }

  static async deleteTransaction(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      await TransactionService.deleteTransaction(parseInt(id));
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ error: '删除交易记录失败' });
    }
  }
}