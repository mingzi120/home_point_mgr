import { Request, Response } from 'express';
import { UserService } from '../services';
import { ScoreOperation } from '../types';

export class UserController {
  static async getUsers(req: Request, res: Response): Promise<void> {
    try {
      const users = await UserService.getAllUsers();
      res.json(users);
    } catch (error) {
      res.status(500).json({ error: '获取用户列表失败' });
    }
  }

  static async getUser(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const user = await UserService.getUserById(parseInt(id));
      if (!user) {
        res.status(404).json({ error: '用户不存在' });
        return;
      }
      res.json(user);
    } catch (error) {
      res.status(500).json({ error: '获取用户信息失败' });
    }
  }

  static async updateUser(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const userData = req.body;
      const user = await UserService.updateUser(parseInt(id), userData);
      if (!user) {
        res.status(404).json({ error: '用户不存在' });
        return;
      }
      res.json(user);
    } catch (error) {
      res.status(500).json({ error: '更新用户信息失败' });
    }
  }

  static async operateScore(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const operation: ScoreOperation = req.body;
      
      const user = await UserService.operateScore(parseInt(id), operation);
      res.json(user);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }

  static async operateMoney(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const operation: ScoreOperation = req.body;
      
      const user = await UserService.operateMoney(parseInt(id), operation);
      res.json(user);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }
}