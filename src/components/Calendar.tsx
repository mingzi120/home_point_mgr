import React, { useState, useEffect } from 'react';
import { Transaction } from '@/types';
import { ChevronLeft, ChevronRight, TrendingUp, TrendingDown, DollarSign } from 'lucide-react';

interface CalendarProps {
  userId: number;
  transactions: Transaction[];
  onMonthChange?: (month: string) => void;
}

export const Calendar: React.FC<CalendarProps> = ({ 
  userId, 
  transactions, 
  onMonthChange 
}) => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [monthStats, setMonthStats] = useState({
    totalEarned: 0,
    totalSpent: 0,
    netChange: 0
  });

  const monthNames = [
    '一月', '二月', '三月', '四月', '五月', '六月',
    '七月', '八月', '九月', '十月', '十一月', '十二月'
  ];

  const getDaysInMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay();
  };

  const formatDate = (year: number, month: number, day: number) => {
    return `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
  };

  const getDailyTransactions = (dateString: string) => {
    return transactions.filter(t => {
      const transactionDate = new Date(t.created_at).toISOString().split('T')[0];
      return transactionDate === dateString;
    });
  };

  const calculateMonthStats = () => {
    const monthTransactions = transactions.filter(t => {
      const transactionDate = new Date(t.created_at);
      return (
        transactionDate.getMonth() === currentDate.getMonth() &&
        transactionDate.getFullYear() === currentDate.getFullYear()
      );
    });

    const totalEarned = monthTransactions
      .filter(t => t.type === 'earn' && !t.is_cancelled)
      .reduce((sum, t) => sum + t.score_change, 0);

    const totalSpent = monthTransactions
      .filter(t => t.type === 'spend' && !t.is_cancelled)
      .reduce((sum, t) => sum + Math.abs(t.score_change), 0);

    setMonthStats({
      totalEarned,
      totalSpent,
      netChange: totalEarned - totalSpent
    });
  };

  useEffect(() => {
    calculateMonthStats();
    if (onMonthChange) {
      const monthStr = `${currentDate.getFullYear()}-${String(currentDate.getMonth() + 1).padStart(2, '0')}`;
      onMonthChange(monthStr);
    }
  }, [currentDate, transactions]);

  const goToPreviousMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1));
  };

  const goToNextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1));
  };

  const goToToday = () => {
    setCurrentDate(new Date());
  };

  const renderCalendarDays = () => {
    const daysInMonth = getDaysInMonth(currentDate);
    const firstDay = getFirstDayOfMonth(currentDate);
    const days = [];

    // 空白天数
    for (let i = 0; i < firstDay; i++) {
      days.push(<div key={`empty-${i}`} className="h-16"></div>);
    }

    // 月份天数
    for (let day = 1; day <= daysInMonth; day++) {
      const dateString = formatDate(currentDate.getFullYear(), currentDate.getMonth(), day);
      const dailyTransactions = getDailyTransactions(dateString);
      const today = new Date();
      const isToday = 
        today.getDate() === day &&
        today.getMonth() === currentDate.getMonth() &&
        today.getFullYear() === currentDate.getFullYear();

      const dailyEarned = dailyTransactions
        .filter(t => t.type === 'earn' && !t.is_cancelled)
        .reduce((sum, t) => sum + t.score_change, 0);

      const dailySpent = dailyTransactions
        .filter(t => t.type === 'spend' && !t.is_cancelled)
        .reduce((sum, t) => sum + Math.abs(t.score_change), 0);

      days.push(
        <div
          key={day}
          className={`
            h-16 border-2 rounded-xl p-1 flex flex-col justify-between cursor-pointer transition-all duration-200
            ${isToday 
              ? 'bg-gradient-to-br from-orange-200 to-yellow-200 border-orange-400 shadow-lg transform scale-105' 
              : 'bg-white border-gray-200 hover:border-blue-300 hover:bg-blue-50'
            }
            ${dailyTransactions.length > 0 ? 'ring-2 ring-blue-200' : ''}
          `}
          onClick={() => {
            if (dailyTransactions.length > 0) {
              // 可以在这里添加显示当天详细交易的逻辑
            }
          }}
        >
          <div className={`text-sm font-bold ${isToday ? 'text-orange-800' : 'text-gray-700'}`}>
            {day}
          </div>
          
          <div className="text-xs space-y-1">
            {dailyEarned > 0 && (
              <div className="text-green-600 font-medium">+{dailyEarned}</div>
            )}
            {dailySpent > 0 && (
              <div className="text-red-600 font-medium">-{dailySpent}</div>
            )}
          </div>
        </div>
      );
    }

    return days;
  };

  return (
    <div className="bg-white rounded-2xl p-6 shadow-lg border-2 border-gray-100">
      {/* 月度统计 */}
      <div className="mb-6">
        <div className="grid grid-cols-3 gap-4 mb-4">
          <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-4 border-2 border-green-200">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm text-green-600 font-medium">本月获得</div>
                <div className="text-2xl font-bold text-green-800">{monthStats.totalEarned}</div>
              </div>
              <TrendingUp className="text-green-600" size={24} />
            </div>
          </div>
          
          <div className="bg-gradient-to-br from-red-50 to-red-100 rounded-xl p-4 border-2 border-red-200">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm text-red-600 font-medium">本月花费</div>
                <div className="text-2xl font-bold text-red-800">{monthStats.totalSpent}</div>
              </div>
              <TrendingDown className="text-red-600" size={24} />
            </div>
          </div>
          
          <div className={`
            rounded-xl p-4 border-2
            ${monthStats.netChange >= 0 
              ? 'bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200' 
              : 'bg-gradient-to-br from-yellow-50 to-yellow-100 border-yellow-200'
            }
          `}>
            <div className="flex items-center justify-between">
              <div>
                <div className={`text-sm font-medium ${
                  monthStats.netChange >= 0 ? 'text-blue-600' : 'text-yellow-600'
                }`}>
                  净变化
                </div>
                <div className={`text-2xl font-bold ${
                  monthStats.netChange >= 0 ? 'text-blue-800' : 'text-yellow-800'
                }`}>
                  {monthStats.netChange >= 0 ? '+' : ''}{monthStats.netChange}
                </div>
              </div>
              <DollarSign className={monthStats.netChange >= 0 ? 'text-blue-600' : 'text-yellow-600'} size={24} />
            </div>
          </div>
        </div>
      </div>

      {/* 日历头部 */}
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xl font-bold text-gray-800">
          {currentDate.getFullYear()}年 {monthNames[currentDate.getMonth()]}
        </h3>
        
        <div className="flex items-center space-x-2">
          <button
            onClick={goToPreviousMonth}
            className="p-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
          >
            <ChevronLeft size={20} />
          </button>
          
          <button
            onClick={goToToday}
            className="px-3 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg text-sm font-medium transition-colors"
          >
            今天
          </button>
          
          <button
            onClick={goToNextMonth}
            className="p-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>

      {/* 星期标题 */}
      <div className="grid grid-cols-7 gap-2 mb-2">
        {['日', '一', '二', '三', '四', '五', '六'].map((day) => (
          <div key={day} className="text-center font-medium text-gray-600 py-2">
            {day}
          </div>
        ))}
      </div>

      {/* 日历网格 */}
      <div className="grid grid-cols-7 gap-2">
        {renderCalendarDays()}
      </div>

      {/* 图例 */}
      <div className="mt-4 flex items-center justify-center space-x-6 text-sm text-gray-600">
        <div className="flex items-center space-x-2">
          <div className="w-4 h-4 bg-green-200 rounded"></div>
          <span>获得积分</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-4 h-4 bg-red-200 rounded"></div>
          <span>花费积分</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-4 h-4 bg-gradient-to-br from-orange-200 to-yellow-200 rounded border-2 border-orange-400"></div>
          <span>今天</span>
        </div>
      </div>
    </div>
  );
};