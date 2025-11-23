import { Request, Response } from 'express';
import { AdminService } from '../services';

export class AdminController {
  static async login(req: Request, res: Response): Promise<void> {
    try {
      const { password } = req.body;
      
      if (!password) {
        res.status(400).json({ error: '密码不能为空' });
        return;
      }

      const result = await AdminService.login(password);
      res.json(result);
    } catch (error: any) {
      res.status(401).json({ error: error.message });
    }
  }
}