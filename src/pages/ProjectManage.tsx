import React, { useState, useEffect } from 'react';
import { Project } from '@/types';
import { projectApi } from '@/api';
import { toast } from 'sonner';
import { Plus, Edit3, Trash2, Save, X, ToggleLeft, ToggleRight } from 'lucide-react';
import { AdminNav } from '@/components/AdminNav';

export const ProjectManage: React.FC = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newProject, setNewProject] = useState({
    name: '',
    type: 'earn' as 'earn' | 'spend',
    default_amount: 10,
    description: '',
    is_active: true
  });

  useEffect(() => {
    loadProjects();
  }, []);

  const loadProjects = async () => {
    try {
      const data = await projectApi.getProjects();
      setProjects(data);
    } catch (error) {
      toast.error('加载项目失败');
    } finally {
      setLoading(false);
    }
  };

  const handleAddProject = async () => {
    if (!newProject.name.trim()) {
      toast.error('请输入项目名称');
      return;
    }

    try {
      await projectApi.createProject(newProject);
      toast.success('项目添加成功');
      setShowAddForm(false);
      setNewProject({
        name: '',
        type: 'earn',
        default_amount: 10,
        description: '',
        is_active: true
      });
      loadProjects();
    } catch (error) {
      toast.error('添加项目失败');
    }
  };

  const handleEditProject = (project: Project) => {
    setEditingProject({ ...project });
  };

  const handleSaveEdit = async () => {
    if (!editingProject || !editingProject.name.trim()) {
      toast.error('请输入项目名称');
      return;
    }

    try {
      await projectApi.updateProject(editingProject.id, {
        name: editingProject.name,
        type: editingProject.type,
        default_amount: editingProject.default_amount,
        description: editingProject.description,
        is_active: editingProject.is_active
      });
      toast.success('项目更新成功');
      setEditingProject(null);
      loadProjects();
    } catch (error) {
      toast.error('更新项目失败');
    }
  };

  const handleDeleteProject = async (projectId: number) => {
    if (!confirm('确定要删除这个项目吗？')) return;

    try {
      await projectApi.deleteProject(projectId);
      toast.success('项目删除成功');
      loadProjects();
    } catch (error) {
      toast.error('删除项目失败');
    }
  };

  const toggleProjectStatus = async (project: Project) => {
    try {
      await projectApi.updateProject(project.id, { is_active: !project.is_active });
      toast.success(project.is_active ? '项目已禁用' : '项目已启用');
      loadProjects();
    } catch (error) {
      toast.error('更新项目状态失败');
    }
  };

  const earnProjects = projects.filter(p => p.type === 'earn');
  const spendProjects = projects.filter(p => p.type === 'spend');

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-orange-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">⚙️</div>
          <div className="text-xl font-bold text-gray-700">加载中...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-orange-50">
      <AdminNav />
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="bg-white rounded-3xl shadow-xl p-6 border-4 border-purple-200">
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-3xl font-bold text-gray-800 flex items-center">
              <div className="text-4xl mr-3">⚙️</div>
              积分项目管理
            </h1>
            <button
              onClick={() => setShowAddForm(true)}
              className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white px-4 py-2 rounded-xl shadow-lg transform hover:scale-105 transition-all duration-200 flex items-center space-x-2"
            >
              <Plus size={20} />
              <span>添加项目</span>
            </button>
          </div>

          {/* 添加项目表单 */}
          {showAddForm && (
            <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-2xl p-6 border-2 border-green-200 mb-6">
              <h3 className="text-xl font-bold text-green-800 mb-4">添加新项目</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">项目名称</label>
                  <input
                    type="text"
                    value={newProject.name}
                    onChange={(e) => setNewProject({...newProject, name: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    placeholder="请输入项目名称"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">项目类型</label>
                  <select
                    value={newProject.type}
                    onChange={(e) => setNewProject({...newProject, type: e.target.value as 'earn' | 'spend'})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  >
                    <option value="earn">获得积分</option>
                    <option value="spend">花费积分</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">默认积分</label>
                  <input
                    type="number"
                    min="1"
                    value={newProject.default_amount}
                    onChange={(e) => setNewProject({...newProject, default_amount: parseInt(e.target.value) || 1})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">描述</label>
                  <input
                    type="text"
                    value={newProject.description}
                    onChange={(e) => setNewProject({...newProject, description: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    placeholder="请输入项目描述"
                  />
                </div>
              </div>
              <div className="flex space-x-4 mt-4">
                <button
                  onClick={() => setShowAddForm(false)}
                  className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  取消
                </button>
                <button
                  onClick={handleAddProject}
                  className="px-4 py-2 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-lg hover:from-green-600 hover:to-green-700 transition-all duration-200"
                >
                  添加
                </button>
              </div>
            </div>
          )}

          {/* 获得积分项目 */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-green-800 mb-4 flex items-center">
              <div className="text-3xl mr-2">➕</div>
              获得积分项目
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {earnProjects.map(project => (
                <div key={project.id} className="bg-gradient-to-br from-green-50 to-green-100 rounded-2xl p-4 border-2 border-green-200">
                  {editingProject?.id === project.id ? (
                    <div className="space-y-3">
                      <input
                        type="text"
                        value={editingProject.name}
                        onChange={(e) => setEditingProject({...editingProject, name: e.target.value})}
                        className="w-full px-2 py-1 border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-green-500"
                      />
                      <input
                        type="number"
                        min="1"
                        value={editingProject.default_amount}
                        onChange={(e) => setEditingProject({...editingProject, default_amount: parseInt(e.target.value) || 1})}
                        className="w-full px-2 py-1 border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-green-500"
                      />
                      <input
                        type="text"
                        value={editingProject.description || ''}
                        onChange={(e) => setEditingProject({...editingProject, description: e.target.value})}
                        className="w-full px-2 py-1 border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-green-500"
                      />
                      <div className="flex space-x-2">
                        <button
                          onClick={handleSaveEdit}
                          className="p-1 bg-green-500 hover:bg-green-600 text-white rounded transition-colors"
                          title="保存"
                        >
                          <Save size={14} />
                        </button>
                        <button
                          onClick={() => setEditingProject(null)}
                          className="p-1 bg-gray-500 hover:bg-gray-600 text-white rounded transition-colors"
                          title="取消"
                        >
                          <X size={14} />
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="font-bold text-green-800">{project.name}</h3>
                        <div className="flex items-center space-x-1">
                          <button
                            onClick={() => toggleProjectStatus(project)}
                            className={`p-1 rounded transition-colors ${
                              project.is_active 
                                ? 'bg-green-500 hover:bg-green-600 text-white' 
                                : 'bg-gray-400 hover:bg-gray-500 text-white'
                            }`}
                            title={project.is_active ? '禁用' : '启用'}
                          >
                            {project.is_active ? <ToggleRight size={14} /> : <ToggleLeft size={14} />}
                          </button>
                          <button
                            onClick={() => handleEditProject(project)}
                            className="p-1 bg-blue-500 hover:bg-blue-600 text-white rounded transition-colors"
                            title="编辑"
                          >
                            <Edit3 size={14} />
                          </button>
                          <button
                            onClick={() => handleDeleteProject(project.id)}
                            className="p-1 bg-red-500 hover:bg-red-600 text-white rounded transition-colors"
                            title="删除"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </div>
                      <div className="text-2xl font-bold text-green-600 mb-1">+{project.default_amount}分</div>
                      <div className="text-sm text-green-600 mb-2">{project.description}</div>
                      <div className={`text-xs px-2 py-1 rounded-full inline-block ${
                        project.is_active 
                          ? 'bg-green-200 text-green-800' 
                          : 'bg-gray-200 text-gray-600'
                      }`}>
                        {project.is_active ? '启用' : '禁用'}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* 花费积分项目 */}
          <div>
            <h2 className="text-2xl font-bold text-red-800 mb-4 flex items-center">
              <div className="text-3xl mr-2">➖</div>
              花费积分项目
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {spendProjects.map(project => (
                <div key={project.id} className="bg-gradient-to-br from-red-50 to-red-100 rounded-2xl p-4 border-2 border-red-200">
                  {editingProject?.id === project.id ? (
                    <div className="space-y-3">
                      <input
                        type="text"
                        value={editingProject.name}
                        onChange={(e) => setEditingProject({...editingProject, name: e.target.value})}
                        className="w-full px-2 py-1 border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-red-500"
                      />
                      <input
                        type="number"
                        min="1"
                        value={editingProject.default_amount}
                        onChange={(e) => setEditingProject({...editingProject, default_amount: parseInt(e.target.value) || 1})}
                        className="w-full px-2 py-1 border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-red-500"
                      />
                      <input
                        type="text"
                        value={editingProject.description || ''}
                        onChange={(e) => setEditingProject({...editingProject, description: e.target.value})}
                        className="w-full px-2 py-1 border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-red-500"
                      />
                      <div className="flex space-x-2">
                        <button
                          onClick={handleSaveEdit}
                          className="p-1 bg-red-500 hover:bg-red-600 text-white rounded transition-colors"
                          title="保存"
                        >
                          <Save size={14} />
                        </button>
                        <button
                          onClick={() => setEditingProject(null)}
                          className="p-1 bg-gray-500 hover:bg-gray-600 text-white rounded transition-colors"
                          title="取消"
                        >
                          <X size={14} />
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="font-bold text-red-800">{project.name}</h3>
                        <div className="flex items-center space-x-1">
                          <button
                            onClick={() => toggleProjectStatus(project)}
                            className={`p-1 rounded transition-colors ${
                              project.is_active 
                                ? 'bg-red-500 hover:bg-red-600 text-white' 
                                : 'bg-gray-400 hover:bg-gray-500 text-white'
                            }`}
                            title={project.is_active ? '禁用' : '启用'}
                          >
                            {project.is_active ? <ToggleRight size={14} /> : <ToggleLeft size={14} />}
                          </button>
                          <button
                            onClick={() => handleEditProject(project)}
                            className="p-1 bg-blue-500 hover:bg-blue-600 text-white rounded transition-colors"
                            title="编辑"
                          >
                            <Edit3 size={14} />
                          </button>
                          <button
                            onClick={() => handleDeleteProject(project.id)}
                            className="p-1 bg-red-500 hover:bg-red-600 text-white rounded transition-colors"
                            title="删除"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </div>
                      <div className="text-2xl font-bold text-red-600 mb-1">-{project.default_amount}分</div>
                      <div className="text-sm text-red-600 mb-2">{project.description}</div>
                      <div className={`text-xs px-2 py-1 rounded-full inline-block ${
                        project.is_active 
                          ? 'bg-red-200 text-red-800' 
                          : 'bg-gray-200 text-gray-600'
                      }`}>
                        {project.is_active ? '启用' : '禁用'}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};