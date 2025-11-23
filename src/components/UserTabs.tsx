import React from 'react';
import { User } from '@/types';

interface UserTabsProps {
  users: User[];
  currentUser: User | null;
  onUserChange: (user: User) => void;
}

export const UserTabs: React.FC<UserTabsProps> = ({ users, currentUser, onUserChange }) => {
  return (
    <div className="flex space-x-2 overflow-x-auto pb-2">
      {users.map((user) => (
        <button
          key={user.id}
          onClick={() => onUserChange(user)}
          className={`
            flex items-center space-x-2 px-4 py-2 rounded-full border-2 transition-all duration-200 whitespace-nowrap
            ${currentUser?.id === user.id 
              ? 'bg-gradient-to-r from-orange-400 to-orange-500 text-white border-orange-500 shadow-lg transform scale-105' 
              : 'bg-white text-gray-700 border-gray-200 hover:border-orange-300 hover:bg-orange-50'
            }
          `}
        >
          <span className="text-lg">👶</span>
          <span className="font-medium">{user.name}</span>
          <span className={`
            px-2 py-1 rounded-full text-xs font-bold
            ${currentUser?.id === user.id ? 'bg-white text-orange-500' : 'bg-orange-100 text-orange-600'}
          `}>
            {user.current_score}分
          </span>
        </button>
      ))}
    </div>
  );
};