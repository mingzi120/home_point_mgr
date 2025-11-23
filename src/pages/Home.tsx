import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Transaction } from '@/types';
import { UserCard } from '@/components/UserCard';
import { UserTabs } from '@/components/UserTabs';
import { TransactionList } from '@/components/TransactionList';
import { ScoreOperation } from '@/components/ScoreOperation';
import { Calendar } from '@/components/Calendar';
import { useStore } from '@/store';
import { toast } from 'sonner';
import { Edit3, Settings } from 'lucide-react';

export const Home: React.FC = () => {
  const navigate = useNavigate();
  const {
    users,
    currentUser,
    transactions,
    earnProjects,
    spendProjects,
    loading,
    error,
    setCurrentUser,
    fetchUsers,
    fetchUserTransactions,
    fetchProjects,
    operateScore,
    updateUser
  } = useStore();

  const [showEditModal, setShowEditModal] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [editName, setEditName] = useState('');
  const [editAvatar, setEditAvatar] = useState('');

  useEffect(() => {
    fetchUsers();
    fetchProjects();
  }, []);

  useEffect(() => {
    if (currentUser) {
      fetchUserTransactions(currentUser.id);
    }
  }, [currentUser]);

  useEffect(() => {
    if (error) {
      toast.error(error);
    }
  }, [error]);

  const handleUserChange = (user: User) => {
    setCurrentUser(user);
  };

  const handleEditUser = (user: User) => {
    setEditingUser(user);
    setEditName(user.name);
    setEditAvatar(user.avatar || '');
    setShowEditModal(true);
  };

  const handleSaveUser = async () => {
    if (editingUser && editName.trim()) {
      try {
        await updateUser(editingUser.id, {
          name: editName.trim(),
          avatar: editAvatar.trim() || undefined
        });
        toast.success('用户信息更新成功');
        setShowEditModal(false);
        setEditingUser(null);
      } catch (error) {
        toast.error('更新用户信息失败');
      }
    }
  };

  const handleScoreOperation = async (
    action: 'earn' | 'spend',
    projectId?: number,
    amount?: number,
    reason?: string
  ) => {
    if (!currentUser) {
      toast.error('请先选择用户');
      return;
    }

    try {
      await operateScore(currentUser.id, action, projectId, amount, reason);
      toast.success(`${action === 'earn' ? '积分增加' : '积分花费'}成功`);
    } catch (error) {
      toast.error('操作失败，请检查积分余额');
    }
  };

  if (loading && users.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-orange-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">🎮</div>
          <div className="text-xl font-bold text-gray-700">加载中...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-orange-50">
      {/* 头部导航 */}
      <div className="bg-white shadow-lg border-b-4 border-orange-200">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="text-3xl">🏠</div>
              <h1 className="text-2xl font-bold text-gray-800">家庭积分管理系统</h1>
            </div>
            <div className="flex items-center space-x-4">
               <button 
                 onClick={() => navigate('/admin/login')}
                 className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white px-4 py-2 rounded-xl shadow-lg transform hover:scale-105 transition-all duration-200 flex items-center space-x-2"
               >
                 <Settings size={16} />
                 <span>管理员</span>
               </button>
             </div>
          </div>
        </div>
      </div>

      {/* 用户标签 */}
      <div className="max-w-7xl mx-auto px-4 py-6">
        <UserTabs
          users={users}
          currentUser={currentUser}
          onUserChange={handleUserChange}
        />
      </div>

      {/* 主要内容 */}
      <div className="max-w-7xl mx-auto px-4 pb-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* 左侧：用户卡片和交易记录 */}
          <div className="space-y-6">
            {currentUser && (
              <UserCard
                user={currentUser}
                onEditUser={handleEditUser}
              />
            )}
            <TransactionList transactions={transactions} />
          </div>

          {/* 右侧：积分操作和日历 */}
          <div className="lg:col-span-2 space-y-6">
            <ScoreOperation
              earnProjects={earnProjects}
              spendProjects={spendProjects}
              onScoreOperation={handleScoreOperation}
            />
            
            {currentUser && (
              <Calendar
                userId={currentUser.id}
                transactions={transactions}
                onMonthChange={(month) => {
                  if (currentUser) {
                    fetchUserTransactions(currentUser.id, month);
                  }
                }}
              />
            )}
          </div>
        </div>
      </div>

      {/* 编辑用户模态框 */}
      {showEditModal && editingUser && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-6 w-full max-w-md mx-4 shadow-2xl">
            <h3 className="text-xl font-bold text-gray-800 mb-4">编辑用户信息</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">昵称</label>
                <input
                  type="text"
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="请输入昵称"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">头像</label>
                <input
                  type="text"
                  value={editAvatar}
                  onChange={(e) => setEditAvatar(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="请输入头像emoji或图片链接"
                />
              </div>
            </div>
            
            <div className="flex space-x-4 mt-6">
              <button
                onClick={() => setShowEditModal(false)}
                className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                取消
              </button>
              <button
                onClick={handleSaveUser}
                className="flex-1 px-4 py-2 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg hover:from-blue-600 hover:to-blue-700 transition-all duration-200"
              >
                保存
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Home;