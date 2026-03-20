import React from 'react';
import { Sparkles, Cpu, FileText, Globe, Camera, Zap, Layers } from 'lucide-react';

interface StudioTabProps {
  agentManager: any;
  installedSkills: string[];
  setInstalledSkills: React.Dispatch<React.SetStateAction<string[]>>;
}

export const StudioTab: React.FC<StudioTabProps> = ({
  agentManager,
  installedSkills,
  setInstalledSkills
}) => {
  return (
    <div className="flex-1 overflow-y-auto p-8 bg-gray-50 h-full custom-scrollbar">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold text-gray-800">技能工作室</h2>
            <p className="text-gray-500">管理和扩展 逻Claw 的自动化能力</p>
          </div>
          <button className="px-4 py-2 bg-blue-600 text-white rounded-xl flex items-center gap-2 hover:bg-blue-700 transition-colors">
            <Sparkles size={18} />
            发现新技能
          </button>
        </div>

        <div className="grid grid-cols-3 gap-6">
          {agentManager.getAllAgents().map((agent: any) => {
            const IconComponent = {
              Cpu: Cpu,
              FileText: FileText,
              Globe: Globe,
              Camera: Camera,
              Zap: Zap,
              Layers: Layers
            }[agent.icon as keyof typeof Cpu] || Sparkles;

            return (
              <div key={agent.name} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all group">
                <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600 mb-4 group-hover:scale-110 transition-transform">
                  <IconComponent size={24} />
                </div>
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-bold text-gray-800">{agent.name.split(' (')[0]}</h3>
                  <span className="text-[10px] px-2 py-0.5 bg-gray-100 text-gray-500 rounded-full">已就绪</span>
                </div>
                <p className="text-xs text-gray-500 mb-6 leading-relaxed">{agent.description}</p>
                <button 
                  onClick={() => setInstalledSkills(prev => [...prev, agent.name])}
                  disabled={installedSkills.includes(agent.name)}
                  className={`w-full py-2 rounded-lg text-xs font-medium transition-all ${
                    installedSkills.includes(agent.name) 
                      ? 'bg-green-50 text-green-600 cursor-default' 
                      : 'bg-gray-100 text-gray-600 hover:bg-blue-600 hover:text-white'
                  }`}
                >
                  {installedSkills.includes(agent.name) ? '已激活' : '激活 Agent'}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
