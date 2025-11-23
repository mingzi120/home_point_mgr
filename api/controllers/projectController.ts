import { Request, Response } from 'express';
import { ProjectService } from '../services';

export class ProjectController {
  static async getProjects(req: Request, res: Response): Promise<void> {
    try {
      const { type } = req.query;
      const filters = {
        type: type as 'earn' | 'spend' | undefined
      };
      
      const projects = await ProjectService.getAllProjects(filters);
      res.json(projects);
    } catch (error) {
      res.status(500).json({ error: '获取项目列表失败' });
    }
  }

  static async getProject(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const project = await ProjectService.getProjectById(parseInt(id));
      if (!project) {
        res.status(404).json({ error: '项目不存在' });
        return;
      }
      res.json(project);
    } catch (error) {
      res.status(500).json({ error: '获取项目信息失败' });
    }
  }

  static async createProject(req: Request, res: Response): Promise<void> {
    try {
      const projectData = req.body;
      const project = await ProjectService.createProject(projectData);
      res.status(201).json(project);
    } catch (error) {
      res.status(500).json({ error: '创建项目失败' });
    }
  }

  static async updateProject(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const projectData = req.body;
      const project = await ProjectService.updateProject(parseInt(id), projectData);
      if (!project) {
        res.status(404).json({ error: '项目不存在' });
        return;
      }
      res.json(project);
    } catch (error) {
      res.status(500).json({ error: '更新项目失败' });
    }
  }

  static async deleteProject(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      await ProjectService.deleteProject(parseInt(id));
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ error: '删除项目失败' });
    }
  }
}