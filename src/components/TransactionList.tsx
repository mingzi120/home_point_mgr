import React from 'react';
import { Transaction } from '@/types';
import { TrendingUp, TrendingDown, Clock } from 'lucide-react';

interface TransactionListProps {
  transactions: Transaction[];
}

export const TransactionList: React.FC<TransactionListProps> = ({ transactions }) => {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleString('zh-CN', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="bg-white rounded-2xl p-4 shadow-lg border-2 border-gray-100">
      <div className="flex items-center mb-4">
        <Clock className="text-blue-500 mr-2" size={20} />
        <h3 className="text-lg font-bold text-gray-800">积分变动记录</h3>
      </div>
      
      <div className="space-y-3 max-h-96 overflow-y-auto">
        {transactions.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            <div className="text-4xl mb-2">📋</div>
            <p>暂无积分记录</p>
          </div>
        ) : (
          transactions.map((transaction) => (
            <div
              key={transaction.id}
              className={`
                flex items-center justify-between p-3 rounded-xl border-2
                ${transaction.is_cancelled 
                  ? 'bg-gray-100 border-gray-200 opacity-60' 
                  : transaction.score_change > 0 
                    ? 'bg-green-50 border-green-200' 
                    : 'bg-red-50 border-red-200'
                }
              `}
            >
              <div className="flex items-center space-x-3">
                <div className={`
                  p-2 rounded-full
                  ${transaction.is_cancelled 
                    ? 'bg-gray-200' 
                    : transaction.score_change > 0 
                      ? 'bg-green-200' 
                      : 'bg-red-200'
                  }
                `}>
                  {transaction.is_cancelled ? (
                    <span className="text-gray-500">❌</span>
                  ) : transaction.score_change > 0 ? (
                    <TrendingUp className="text-green-600" size={16} />
                  ) : (
                    <TrendingDown className="text-red-600" size={16} />
                  )}
                </div>
                
                <div className="flex-1">
                  <p className="font-medium text-gray-800 text-sm">
                    {transaction.is_cancelled ? '[已作废] ' : ''}
                    {transaction.reason}
                  </p>
                  <p className="text-xs text-gray-500">
                    {formatDate(transaction.created_at)}
                  </p>
                </div>
              </div>
              
              <div className="text-right">
                <div className={`
                  font-bold text-sm
                  ${transaction.is_cancelled 
                    ? 'text-gray-400' 
                    : transaction.score_change > 0 
                      ? 'text-green-600' 
                      : 'text-red-600'
                  }
                `}>
                  {transaction.score_change > 0 ? '+' : ''}{transaction.score_change}分
                </div>
                <div className="text-xs text-gray-500">
                  余额: {transaction.score_balance}分
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};