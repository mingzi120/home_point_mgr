import React from 'react';
import { User } from '@/types';
import { Edit3, Star, DollarSign, CheckCircle } from 'lucide-react';

interface UserCardProps {
  user: User;
  onEditUser: (user: User) => void;
}

export const UserCard: React.FC<UserCardProps> = ({ user, onEditUser }) => {
  const progressPercentage = user.today_tasks_total > 0 
    ? (user.today_tasks_completed / user.today_tasks_total) * 100 
    : 0;

  return (
    <div className="bg-gradient-to-br from-orange-100 to-blue-100 rounded-3xl p-6 shadow-lg border-4 border-white">
      {/* 头像和编辑按钮 */}
      <div className="flex items-center justify-between mb-4">
        <div className="relative">
          <div className="w-32 h-32 rounded-full bg-gradient-to-br from-yellow-200 to-orange-200 border-4 border-white shadow-lg flex items-center justify-center overflow-hidden">
            {user.avatar ? (
              <img 
                src={user.avatar} 
                alt={user.name}
                className="w-full h-full object-cover"
              />
            ) : (
              <span className="text-4xl">👶</span>
            )}
          </div>
          <button
            onClick={() => onEditUser(user)}
            className="absolute -bottom-2 -right-2 bg-blue-500 hover:bg-blue-600 text-white p-2 rounded-full shadow-lg transition-colors"
          >
            <Edit3 size={16} />
          </button>
        </div>
      </div>

      {/* 用户名称 */}
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">{user.name}</h2>
        <button
          onClick={() => onEditUser(user)}
          className="text-blue-600 hover:text-blue-800 text-sm underline"
        >
          编辑昵称
        </button>
      </div>

      {/* 积分和余额 */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="bg-yellow-200 rounded-2xl p-4 text-center border-2 border-yellow-300">
          <div className="flex items-center justify-center mb-2">
            <Star className="text-yellow-600 mr-2" size={20} />
            <span className="text-sm font-medium text-yellow-800">当前积分</span>
          </div>
          <div className="text-2xl font-bold text-yellow-900">{user.current_score}</div>
        </div>
        
        <div className="bg-green-200 rounded-2xl p-4 text-center border-2 border-green-300">
          <div className="flex items-center justify-center mb-2">
            <DollarSign className="text-green-600 mr-2" size={20} />
            <span className="text-sm font-medium text-green-800">当前余额</span>
          </div>
          <div className="text-2xl font-bold text-green-900">¥{user.current_money}</div>
        </div>
      </div>

      {/* 今日统计 */}
      <div className="space-y-3">
        <div className="flex justify-between items-center">
          <span className="text-sm text-gray-600">今日赚取：</span>
          <span className="text-sm font-medium text-green-600">+{user.today_earned}分</span>
        </div>
        
        <div className="flex justify-between items-center">
          <span className="text-sm text-gray-600">今日花费：</span>
          <span className="text-sm font-medium text-red-600">-{user.today_spent}分</span>
        </div>

        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-600">任务进度：</span>
            <span className="text-sm font-medium text-blue-600">
              {user.today_tasks_completed}/{user.today_tasks_total}
            </span>
          </div>
          
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div 
              className="bg-gradient-to-r from-blue-400 to-blue-600 h-3 rounded-full transition-all duration-300"
              style={{ width: `${progressPercentage}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};