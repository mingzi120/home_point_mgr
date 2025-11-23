import React, { useState } from 'react';
import { Project } from '@/types';
import { Plus, Minus, Star } from 'lucide-react';

interface ScoreOperationProps {
  earnProjects: Project[];
  spendProjects: Project[];
  onScoreOperation: (action: 'earn' | 'spend', projectId?: number, amount?: number, reason?: string) => void;
}

export const ScoreOperation: React.FC<ScoreOperationProps> = ({ 
  earnProjects, 
  spendProjects, 
  onScoreOperation 
}) => {
  const [selectedEarnProject, setSelectedEarnProject] = useState<number | null>(null);
  const [selectedSpendProject, setSelectedSpendProject] = useState<number | null>(null);
  const [manualEarnAmount, setManualEarnAmount] = useState(1);
  const [manualEarnReason, setManualEarnReason] = useState('');
  const [manualSpendAmount, setManualSpendAmount] = useState(1);
  const [manualSpendReason, setManualSpendReason] = useState('');

  const handleEarn = () => {
    if (selectedEarnProject === -1) {
      // 手工积分
      if (manualEarnAmount > 0 && manualEarnReason.trim()) {
        onScoreOperation('earn', undefined, manualEarnAmount, manualEarnReason.trim());
        setManualEarnAmount(1);
        setManualEarnReason('');
      }
    } else if (selectedEarnProject) {
      const project = earnProjects.find(p => p.id === selectedEarnProject);
      if (project) {
        onScoreOperation('earn', project.id, project.default_amount, project.name);
      }
    }
    setSelectedEarnProject(null);
  };

  const handleSpend = () => {
    if (selectedSpendProject === -1) {
      // 手工积分
      if (manualSpendAmount > 0 && manualSpendReason.trim()) {
        onScoreOperation('spend', undefined, manualSpendAmount, manualSpendReason.trim());
        setManualSpendAmount(1);
        setManualSpendReason('');
      }
    } else if (selectedSpendProject) {
      const project = spendProjects.find(p => p.id === selectedSpendProject);
      if (project) {
        onScoreOperation('spend', project.id, project.default_amount, project.name);
      }
    }
    setSelectedSpendProject(null);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* 积分获取区域 */}
      <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-2xl p-4 shadow-lg border-2 border-green-200">
        <div className="flex items-center mb-4">
          <Plus className="text-green-600 mr-2" size={20} />
          <h3 className="text-lg font-bold text-green-800">积分获取</h3>
        </div>
        
        <div className="space-y-3 mb-4">
          {/* 手工积分选项 */}
          <label className="flex items-center p-3 bg-white rounded-xl border-2 border-gray-200 cursor-pointer hover:border-green-300 transition-colors">
            <input
              type="radio"
              name="earnProject"
              value={-1}
              checked={selectedEarnProject === -1}
              onChange={(e) => setSelectedEarnProject(parseInt(e.target.value))}
              className="mr-3 text-green-600"
            />
            <div className="flex-1">
              <div className="font-medium text-gray-800">🏆 手工积分</div>
              <div className="text-sm text-gray-500">自定义理由和数量</div>
            </div>
            <div className="text-sm font-bold text-green-600">自定义</div>
          </label>
          
          {selectedEarnProject === -1 && (
            <div className="bg-yellow-50 p-3 rounded-xl border-2 border-yellow-200 space-y-2">
              <input
                type="number"
                min="1"
                value={manualEarnAmount}
                onChange={(e) => setManualEarnAmount(parseInt(e.target.value) || 1)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                placeholder="积分数量"
              />
              <input
                type="text"
                value={manualEarnReason}
                onChange={(e) => setManualEarnReason(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                placeholder="获取理由"
              />
            </div>
          )}
          
          {/* 项目列表 */}
          {earnProjects.filter(p => p.is_active).map((project) => (
            <label key={project.id} className="flex items-center p-3 bg-white rounded-xl border-2 border-gray-200 cursor-pointer hover:border-green-300 transition-colors">
              <input
                type="radio"
                name="earnProject"
                value={project.id}
                checked={selectedEarnProject === project.id}
                onChange={(e) => setSelectedEarnProject(parseInt(e.target.value))}
                className="mr-3 text-green-600"
              />
              <div className="flex-1">
                <div className="font-medium text-gray-800">{project.name}</div>
                <div className="text-sm text-gray-500">{project.description}</div>
              </div>
              <div className="text-sm font-bold text-green-600">+{project.default_amount}分</div>
            </label>
          ))}
        </div>
        
        <button
          onClick={handleEarn}
          disabled={selectedEarnProject === null}
          className="w-full bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 disabled:from-gray-300 disabled:to-gray-400 text-white font-bold py-3 px-4 rounded-xl shadow-lg transform hover:scale-105 disabled:transform-none transition-all duration-200"
        >
          <div className="flex items-center justify-center">
            <Star className="mr-2" size={20} />
            增加积分
          </div>
        </button>
      </div>

      {/* 积分花费区域 */}
      <div className="bg-gradient-to-br from-red-50 to-red-100 rounded-2xl p-4 shadow-lg border-2 border-red-200">
        <div className="flex items-center mb-4">
          <Minus className="text-red-600 mr-2" size={20} />
          <h3 className="text-lg font-bold text-red-800">积分花费</h3>
        </div>
        
        <div className="space-y-3 mb-4">
          {/* 手工积分选项 */}
          <label className="flex items-center p-3 bg-white rounded-xl border-2 border-gray-200 cursor-pointer hover:border-red-300 transition-colors">
            <input
              type="radio"
              name="spendProject"
              value={-1}
              checked={selectedSpendProject === -1}
              onChange={(e) => setSelectedSpendProject(parseInt(e.target.value))}
              className="mr-3 text-red-600"
            />
            <div className="flex-1">
              <div className="font-medium text-gray-800">🎁 手工花费</div>
              <div className="text-sm text-gray-500">自定义理由和数量</div>
            </div>
            <div className="text-sm font-bold text-red-600">自定义</div>
          </label>
          
          {selectedSpendProject === -1 && (
            <div className="bg-yellow-50 p-3 rounded-xl border-2 border-yellow-200 space-y-2">
              <input
                type="number"
                min="1"
                value={manualSpendAmount}
                onChange={(e) => setManualSpendAmount(parseInt(e.target.value) || 1)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
                placeholder="积分数量"
              />
              <input
                type="text"
                value={manualSpendReason}
                onChange={(e) => setManualSpendReason(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
                placeholder="花费理由"
              />
            </div>
          )}
          
          {/* 项目列表 */}
          {spendProjects.filter(p => p.is_active).map((project) => (
            <label key={project.id} className="flex items-center p-3 bg-white rounded-xl border-2 border-gray-200 cursor-pointer hover:border-red-300 transition-colors">
              <input
                type="radio"
                name="spendProject"
                value={project.id}
                checked={selectedSpendProject === project.id}
                onChange={(e) => setSelectedSpendProject(parseInt(e.target.value))}
                className="mr-3 text-red-600"
              />
              <div className="flex-1">
                <div className="font-medium text-gray-800">{project.name}</div>
                <div className="text-sm text-gray-500">{project.description}</div>
              </div>
              <div className="text-sm font-bold text-red-600">-{project.default_amount}分</div>
            </label>
          ))}
        </div>
        
        <button
          onClick={handleSpend}
          disabled={selectedSpendProject === null}
          className="w-full bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 disabled:from-gray-300 disabled:to-gray-400 text-white font-bold py-3 px-4 rounded-xl shadow-lg transform hover:scale-105 disabled:transform-none transition-all duration-200"
        >
          <div className="flex items-center justify-center">
            <Minus className="mr-2" size={20} />
            花费积分
          </div>
        </button>
      </div>
    </div>
  );
};