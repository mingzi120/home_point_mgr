import React, { useState, useEffect } from 'react';
import { Transaction, User } from '@/types';
import { transactionApi, userApi } from '@/api';
import { toast } from 'sonner';
import { Edit3, Trash2, X, Check, RotateCcw } from 'lucide-react';
import { AdminNav } from '@/components/AdminNav';

export const DataManage: React.FC = () => {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [selectedUser, setSelectedUser] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [editingTransaction, setEditingTransaction] = useState<number | null>(null);
  const [editReason, setEditReason] = useState('');

  useEffect(() => {
    loadData();
  }, []);

  useEffect(() => {
    if (selectedUser !== null) {
      loadTransactions(selectedUser);
    }
  }, [selectedUser]);

  const loadData = async () => {
    try {
      const [usersData, allTransactions] = await Promise.all([
        userApi.getUsers(),
        transactionApi.getTransactions({ limit: 1000 })
      ]);
      setUsers(usersData);
      setTransactions(allTransactions);
      if (usersData.length > 0 && selectedUser === null) {
        setSelectedUser(usersData[0].id);
      }
    } catch (error) {
      toast.error('加载数据失败');
    } finally {
      setLoading(false);
    }
  };

  const loadTransactions = async (userId: number) => {
    try {
      const userTransactions = await transactionApi.getTransactions({ user_id: userId });
      setTransactions(prev => {
        const filtered = prev.filter(t => t.user_id !== userId);
        return [...filtered, ...userTransactions].sort((a, b) => 
          new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
        );
      });
    } catch (error) {
      toast.error('加载交易记录失败');
    }
  };

  const handleCancelTransaction = async (transactionId: number) => {
    try {
      await transactionApi.updateTransaction(transactionId, { is_cancelled: true });
      toast.success('交易记录已作废');
      loadData();
    } catch (error) {
      toast.error('作废交易记录失败');
    }
  };

  const handleDeleteTransaction = async (transactionId: number) => {
    if (!confirm('确定要删除这条记录吗？')) return;
    
    try {
      await transactionApi.deleteTransaction(transactionId);
      toast.success('交易记录已删除');
      loadData();
    } catch (error) {
      toast.error('删除交易记录失败');
    }
  };

  const handleEditTransaction = (transaction: Transaction) => {
    setEditingTransaction(transaction.id);
    setEditReason(transaction.reason);
  };

  const handleSaveEdit = async (transactionId: number) => {
    if (!editReason.trim()) {
      toast.error('理由不能为空');
      return;
    }

    try {
      await transactionApi.updateTransaction(transactionId, { reason: editReason.trim() });
      toast.success('交易记录已更新');
      setEditingTransaction(null);
      loadData();
    } catch (error) {
      toast.error('更新交易记录失败');
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleString('zh-CN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getUserName = (userId: number) => {
    const user = users.find(u => u.id === userId);
    return user?.name || '未知用户';
  };

  const filteredTransactions = selectedUser 
    ? transactions.filter(t => t.user_id === selectedUser)
    : transactions;

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-orange-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">📊</div>
          <div className="text-xl font-bold text-gray-700">加载数据中...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-orange-50">
      <AdminNav />
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="bg-white rounded-3xl shadow-xl p-6 border-4 border-blue-200">
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-3xl font-bold text-gray-800 flex items-center">
              <div className="text-4xl mr-3">📊</div>
              数据管理
            </h1>
            <button
              onClick={loadData}
              className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white px-4 py-2 rounded-xl shadow-lg transform hover:scale-105 transition-all duration-200 flex items-center space-x-2"
            >
              <RotateCcw size={16} />
              <span>刷新</span>
            </button>
          </div>

          {/* 用户选择 */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">选择用户</label>
            <select
              value={selectedUser || ''}
              onChange={(e) => setSelectedUser(e.target.value ? parseInt(e.target.value) : null)}
              className="w-full px-4 py-2 border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="">所有用户</option>
              {users.map(user => (
                <option key={user.id} value={user.id}>{user.name}</option>
              ))}
            </select>
          </div>

          {/* 交易记录表格 */}
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-gradient-to-r from-blue-100 to-blue-200">
                  <th className="border border-gray-300 px-4 py-3 text-left font-bold text-gray-800">时间</th>
                  <th className="border border-gray-300 px-4 py-3 text-left font-bold text-gray-800">用户</th>
                  <th className="border border-gray-300 px-4 py-3 text-left font-bold text-gray-800">类型</th>
                  <th className="border border-gray-300 px-4 py-3 text-left font-bold text-gray-800">变动</th>
                  <th className="border border-gray-300 px-4 py-3 text-left font-bold text-gray-800">余额</th>
                  <th className="border border-gray-300 px-4 py-3 text-left font-bold text-gray-800">理由</th>
                  <th className="border border-gray-300 px-4 py-3 text-left font-bold text-gray-800">状态</th>
                  <th className="border border-gray-300 px-4 py-3 text-left font-bold text-gray-800">操作</th>
                </tr>
              </thead>
              <tbody>
                {filteredTransactions.map(transaction => (
                  <tr key={transaction.id} className={transaction.is_cancelled ? 'bg-gray-100 opacity-60' : 'hover:bg-gray-50'}>
                    <td className="border border-gray-300 px-4 py-3 text-sm text-gray-700">
                      {formatDate(transaction.created_at)}
                    </td>
                    <td className="border border-gray-300 px-4 py-3 text-sm text-gray-700">
                      {getUserName(transaction.user_id)}
                    </td>
                    <td className="border border-gray-300 px-4 py-3 text-sm">
                      <span className={`px-2 py-1 rounded-full text-xs font-bold ${
                        transaction.type === 'earn' 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-red-100 text-red-800'
                      }`}>
                        {transaction.type === 'earn' ? '获得' : '花费'}
                      </span>
                    </td>
                    <td className="border border-gray-300 px-4 py-3 text-sm font-bold">
                      <span className={transaction.type === 'earn' ? 'text-green-600' : 'text-red-600'}>
                        {transaction.type === 'earn' ? '+' : ''}{transaction.score_change}
                      </span>
                    </td>
                    <td className="border border-gray-300 px-4 py-3 text-sm text-gray-700">
                      {transaction.score_balance}
                    </td>
                    <td className="border border-gray-300 px-4 py-3 text-sm text-gray-700">
                      {editingTransaction === transaction.id ? (
                        <input
                          type="text"
                          value={editReason}
                          onChange={(e) => setEditReason(e.target.value)}
                          className="w-full px-2 py-1 border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-blue-500"
                          onKeyPress={(e) => {
                            if (e.key === 'Enter') {
                              handleSaveEdit(transaction.id);
                            }
                          }}
                        />
                      ) : (
                        <span className={transaction.is_cancelled ? 'line-through text-gray-500' : ''}>
                          {transaction.is_cancelled ? '[已作废] ' : ''}
                          {transaction.reason}
                        </span>
                      )}
                    </td>
                    <td className="border border-gray-300 px-4 py-3 text-sm">
                      <span className={`px-2 py-1 rounded-full text-xs font-bold ${
                        transaction.is_cancelled 
                          ? 'bg-red-100 text-red-800' 
                          : 'bg-green-100 text-green-800'
                      }`}>
                        {transaction.is_cancelled ? '已作废' : '正常'}
                      </span>
                    </td>
                    <td className="border border-gray-300 px-4 py-3 text-sm">
                      <div className="flex space-x-1">
                        {editingTransaction === transaction.id ? (
                          <>
                            <button
                              onClick={() => handleSaveEdit(transaction.id)}
                              className="p-1 bg-green-500 hover:bg-green-600 text-white rounded transition-colors"
                              title="保存"
                            >
                              <Check size={14} />
                            </button>
                            <button
                              onClick={() => setEditingTransaction(null)}
                              className="p-1 bg-gray-500 hover:bg-gray-600 text-white rounded transition-colors"
                              title="取消"
                            >
                              <X size={14} />
                            </button>
                          </>
                        ) : (
                          <>
                            <button
                              onClick={() => handleEditTransaction(transaction)}
                              className="p-1 bg-blue-500 hover:bg-blue-600 text-white rounded transition-colors"
                              title="编辑"
                              disabled={transaction.is_cancelled}
                            >
                              <Edit3 size={14} />
                            </button>
                            <button
                              onClick={() => handleCancelTransaction(transaction.id)}
                              className="p-1 bg-yellow-500 hover:bg-yellow-600 text-white rounded transition-colors"
                              title="作废"
                              disabled={transaction.is_cancelled}
                            >
                              <RotateCcw size={14} />
                            </button>
                            <button
                              onClick={() => handleDeleteTransaction(transaction.id)}
                              className="p-1 bg-red-500 hover:bg-red-600 text-white rounded transition-colors"
                              title="删除"
                            >
                              <Trash2 size={14} />
                            </button>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {filteredTransactions.length === 0 && (
            <div className="text-center py-8 text-gray-500">
              <div className="text-4xl mb-2">📋</div>
              <p>暂无交易记录</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};