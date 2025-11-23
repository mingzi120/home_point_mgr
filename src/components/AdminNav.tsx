import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Home, BarChart3, Settings, LogOut } from 'lucide-react';
import { toast } from 'sonner';

export const AdminNav: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    toast.success('已退出管理员模式');
    navigate('/');
  };

  const isActive = (path: string) => {
    return location.pathname === path;
  };

  return (
    <div className="bg-white shadow-lg border-b-4 border-purple-200 mb-8">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="text-3xl">⚙️</div>
            <h1 className="text-2xl font-bold text-gray-800">管理员后台</h1>
          </div>
          
          <nav className="flex space-x-6">
            <Link
              to="/admin/manage"
              className={`
                flex items-center space-x-2 px-4 py-2 rounded-xl transition-all duration-200
                ${isActive('/admin/manage') 
                  ? 'bg-gradient-to-r from-purple-500 to-purple-600 text-white shadow-lg transform scale-105' 
                  : 'text-gray-600 hover:text-purple-600 hover:bg-purple-50'
                }
              `}
            >
              <BarChart3 size={16} />
              <span>数据管理</span>
            </Link>
            
            <Link
              to="/admin/projects"
              className={`
                flex items-center space-x-2 px-4 py-2 rounded-xl transition-all duration-200
                ${isActive('/admin/projects') 
                  ? 'bg-gradient-to-r from-purple-500 to-purple-600 text-white shadow-lg transform scale-105' 
                  : 'text-gray-600 hover:text-purple-600 hover:bg-purple-50'
                }
              `}
            >
              <Settings size={16} />
              <span>项目管理</span>
            </Link>
            
            <Link
              to="/"
              className="flex items-center space-x-2 px-4 py-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-all duration-200"
            >
              <Home size={16} />
              <span>返回首页</span>
            </Link>
            
            <button
              onClick={handleLogout}
              className="flex items-center space-x-2 px-4 py-2 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all duration-200"
            >
              <LogOut size={16} />
              <span>退出</span>
            </button>
          </nav>
        </div>
      </div>
    </div>
  );
};