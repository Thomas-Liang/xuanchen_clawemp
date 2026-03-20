import React from 'react';
import { Workflow, X } from 'lucide-react';

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: any) => void;
  activeWorkflow: any | null;
  setActiveWorkflow: (workflow: any | null) => void;
  activeAgents: any[];
  setActiveAgents: (agents: any[]) => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  activeWorkflow,
  setActiveWorkflow,
  activeAgents,
  setActiveAgents
}) => {
  return (
    <header className="h-14 border-b border-gray-100 flex items-center justify-between px-6 bg-white z-10">
      <div className="flex bg-gray-100 rounded-lg p-1">
        <button 
          onClick={() => setActiveTab('chat')}
          className={`px-4 py-1 rounded-md transition-all ${activeTab === 'chat' ? 'bg-white shadow-sm text-gray-900 font-medium' : 'text-gray-500'}`}
        >
          对话
        </button>
        <button 
          onClick={() => setActiveTab('team')}
          className={`px-4 py-1 rounded-md transition-all ${activeTab === 'team' ? 'bg-white shadow-sm text-gray-900 font-medium' : 'text-gray-500'}`}
        >
          超级员工
        </button>
      </div>

      <div className="flex items-center gap-2">
        {activeWorkflow && (
          <div className="flex items-center gap-2 px-3 py-1 bg-blue-50 text-blue-600 rounded-full border border-blue-100 mr-4">
            <Workflow size={14} />
            <span className="text-xs font-bold truncate max-w-[120px]">{activeWorkflow.name}</span>
            <button 
              onClick={() => setActiveWorkflow(null)}
              className="p-1 hover:bg-blue-100 rounded-full transition-colors"
              title="关闭工作流"
            >
              <X size={12} />
            </button>
          </div>
        )}
        {activeAgents.length > 0 && (
          <div className="flex -space-x-2 mr-4">
            {activeAgents.map((agent, i) => (
              <div 
                key={agent.id} 
                className="w-8 h-8 rounded-full border-2 border-white bg-blue-600 flex items-center justify-center text-white text-[10px] font-bold shadow-sm"
                title={agent.name}
              >
                {agent.name[0]}
              </div>
            ))}
            <button 
              onClick={() => setActiveAgents([])}
              className="w-8 h-8 rounded-full border-2 border-white bg-gray-100 flex items-center justify-center text-gray-400 hover:bg-gray-200 transition-colors"
              title="清空群聊"
            >
              <X size={12} />
            </button>
          </div>
        )}
      </div>
    </header>
  );
};
