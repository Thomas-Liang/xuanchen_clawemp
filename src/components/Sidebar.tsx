import React from 'react';
import { 
  Search, 
  MessageCircle, 
  User, 
  Settings, 
  Zap, 
  LogOut 
} from 'lucide-react';
import { motion } from 'motion/react';

interface SidebarProps {
  sidebarTab: 'instant' | 'scheduled';
  setSidebarTab: (tab: 'instant' | 'scheduled') => void;
  onOpenApiConfig: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  sidebarTab,
  setSidebarTab,
  onOpenApiConfig
}) => {
  return (
    <aside className="w-64 bg-white border-r border-gray-200 flex flex-col h-full">
      <div className="p-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-red-500 rounded-lg flex items-center justify-center text-white font-bold">
            <span className="text-lg">🦞</span>
          </div>
          <h1 className="text-lg font-bold text-gray-800">逻Claw</h1>
        </div>
      </div>

      <div className="px-4 mb-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
          <input 
            type="text" 
            placeholder="搜索" 
            className="w-full bg-gray-100 border-none rounded-lg py-2 pl-10 pr-4 focus:ring-1 focus:ring-red-400 outline-none text-sm"
          />
        </div>
      </div>

      <div className="px-4 flex gap-4 border-b border-gray-100 mb-2">
        <button 
          onClick={() => setSidebarTab('instant')}
          className={`pb-2 px-1 relative ${sidebarTab === 'instant' ? 'text-blue-600 font-medium' : 'text-gray-500'}`}
        >
          即时消息
          {sidebarTab === 'instant' && <motion.div layoutId="sidebarTab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600" />}
        </button>
        <button 
          onClick={() => setSidebarTab('scheduled')}
          className={`pb-2 px-1 relative ${sidebarTab === 'scheduled' ? 'text-blue-600 font-medium' : 'text-gray-500'}`}
        >
          定时任务
          {sidebarTab === 'scheduled' && <motion.div layoutId="sidebarTab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600" />}
        </button>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center text-gray-400 p-8 text-center">
        <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center mb-4 opacity-50">
          <MessageCircle size={48} />
        </div>
        <p>暂无历史对话</p>
      </div>

      <div className="p-4 border-t border-gray-100 flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-blue-600 rounded-xl flex items-center justify-center text-white shadow-sm">
              <User size={20} />
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-1">
                <span className="text-sm font-bold text-gray-800">zhurui</span>
                <span className="text-[10px] px-1.5 py-0.5 bg-blue-50 text-blue-600 rounded font-bold">PRO</span>
              </div>
              <span className="text-[10px] text-gray-400">用户中心</span>
            </div>
          </div>
          <Settings 
            size={18} 
            className="text-gray-400 cursor-pointer hover:text-gray-600 transition-colors" 
            onClick={onOpenApiConfig}
          />
        </div>

        <div className="flex items-center justify-between bg-gray-50 rounded-xl p-2 px-3">
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 bg-orange-100 rounded-full flex items-center justify-center text-orange-500">
              <Zap size={12} fill="currentColor" />
            </div>
            <span className="text-xs font-medium text-gray-600">880 积分</span>
          </div>
          <button className="text-xs text-gray-400 hover:text-red-500 transition-colors flex items-center gap-1">
            <LogOut size={14} />
            退出
          </button>
        </div>
      </div>
    </aside>
  );
};
