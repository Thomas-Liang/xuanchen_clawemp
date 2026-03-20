import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  X, 
  Settings, 
  MessageSquare, 
  ImageIcon, 
  Video, 
  Globe, 
  Send, 
  Layers 
} from 'lucide-react';
import { GlobalApiConfig } from '../types';

interface ApiConfigModalProps {
  isOpen: boolean;
  onClose: () => void;
  activeApiType: 'text' | 'image' | 'video';
  setActiveApiType: (type: 'text' | 'image' | 'video') => void;
  tempConfigs: GlobalApiConfig;
  setTempConfigs: React.Dispatch<React.SetStateAction<GlobalApiConfig>>;
  onSave: () => void;
  onReset: () => void;
}

export const ApiConfigModal: React.FC<ApiConfigModalProps> = ({
  isOpen,
  onClose,
  activeApiType,
  setActiveApiType,
  tempConfigs,
  setTempConfigs,
  onSave,
  onReset
}) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
          />
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-2xl bg-white rounded-[32px] shadow-2xl overflow-hidden border border-gray-100"
          >
            <div className="flex h-[500px]">
              {/* Sidebar */}
              <div className="w-48 bg-gray-50 border-r border-gray-100 p-6 flex flex-col gap-2">
                <div className="flex items-center gap-2 mb-6 px-2">
                  <div className="w-8 h-8 rounded-xl bg-blue-600 flex items-center justify-center text-white">
                    <Settings size={16} />
                  </div>
                  <span className="font-bold text-gray-900">API 配置</span>
                </div>
                
                <button 
                  onClick={() => setActiveApiType('text')}
                  className={`flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-medium transition-all ${activeApiType === 'text' ? 'bg-white shadow-sm text-blue-600' : 'text-gray-500 hover:bg-gray-100'}`}
                >
                  <MessageSquare size={16} />
                  文本生成
                </button>
                <button 
                  onClick={() => setActiveApiType('image')}
                  className={`flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-medium transition-all ${activeApiType === 'image' ? 'bg-white shadow-sm text-blue-600' : 'text-gray-500 hover:bg-gray-100'}`}
                >
                  <ImageIcon size={16} />
                  图像生成
                </button>
                <button 
                  onClick={() => setActiveApiType('video')}
                  className={`flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-medium transition-all ${activeApiType === 'video' ? 'bg-white shadow-sm text-blue-600' : 'text-gray-500 hover:bg-gray-100'}`}
                >
                  <Video size={16} />
                  视频生成
                </button>
              </div>

              {/* Content */}
              <div className="flex-1 p-8 flex flex-col">
                <div className="flex justify-between items-center mb-8">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">
                      {activeApiType === 'text' ? '文本生成配置' : activeApiType === 'image' ? '图像生成配置' : '视频生成配置'}
                    </h3>
                    <p className="text-xs text-gray-400 mt-1">配置您的自定义 API 接口</p>
                  </div>
                  <button 
                    onClick={onClose}
                    className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-400"
                  >
                    <X size={20} />
                  </button>
                </div>

                <div className="space-y-6 overflow-y-auto pr-2 custom-scrollbar">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">API 提供商</label>
                    <select 
                      value={tempConfigs[activeApiType].provider}
                      onChange={(e) => setTempConfigs(prev => ({
                        ...prev,
                        [activeApiType]: { ...prev[activeApiType], provider: e.target.value }
                      }))}
                      className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-4 py-3 text-sm outline-none focus:border-blue-400 transition-colors appearance-none"
                    >
                      <option>第三方 API 接口 (OpenAI/Google 兼容)</option>
                      <option>原生 Google Gemini API</option>
                      <option>原生 OpenAI API</option>
                      <option>自定义本地模型 (Ollama/LM Studio)</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">API KEY</label>
                    <div className="relative">
                      <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300">
                        <Settings size={14} />
                      </div>
                      <input 
                        type="password" 
                        value={tempConfigs[activeApiType].apiKey}
                        onChange={(e) => setTempConfigs(prev => ({
                          ...prev,
                          [activeApiType]: { ...prev[activeApiType], apiKey: e.target.value }
                        }))}
                        placeholder="请输入您的 API Key"
                        className="w-full bg-gray-50 border border-gray-100 rounded-2xl pl-10 pr-4 py-3 text-sm outline-none focus:border-blue-400 transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-6">
                    <div className="col-span-1 space-y-2">
                      <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">接口地址 (ENDPOINT)</label>
                      <div className="relative">
                        <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300">
                          <Globe size={14} />
                        </div>
                        <input 
                          type="text" 
                          value={tempConfigs[activeApiType].endpoint}
                          onChange={(e) => setTempConfigs(prev => ({
                            ...prev,
                            [activeApiType]: { ...prev[activeApiType], endpoint: e.target.value }
                          }))}
                          className="w-full bg-gray-50 border border-gray-100 rounded-2xl pl-10 pr-4 py-3 text-sm outline-none focus:border-blue-400 transition-colors"
                        />
                      </div>
                    </div>
                    <div className="col-span-1 space-y-2">
                      <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">API 端点 (PATH)</label>
                      <div className="relative">
                        <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300">
                          <Send size={14} className="rotate-45" />
                        </div>
                        <input 
                          type="text" 
                          value={tempConfigs[activeApiType].path}
                          onChange={(e) => setTempConfigs(prev => ({
                            ...prev,
                            [activeApiType]: { ...prev[activeApiType], path: e.target.value }
                          }))}
                          className="w-full bg-gray-50 border border-gray-100 rounded-2xl pl-10 pr-4 py-3 text-sm outline-none focus:border-blue-400 transition-colors"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">模型名称 (MODEL)</label>
                    <div className="relative">
                      <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300">
                        <Layers size={14} />
                      </div>
                      <input 
                        type="text" 
                        value={tempConfigs[activeApiType].model}
                        onChange={(e) => setTempConfigs(prev => ({
                          ...prev,
                          [activeApiType]: { ...prev[activeApiType], model: e.target.value }
                        }))}
                        className="w-full bg-gray-50 border border-gray-100 rounded-2xl pl-10 pr-4 py-3 text-sm outline-none focus:border-blue-400 transition-colors"
                      />
                    </div>
                  </div>

                  <div className="mt-auto pt-6 flex justify-between items-center">
                    <button
                      onClick={onReset}
                      className="text-xs font-medium text-gray-400 hover:text-blue-600 transition-colors"
                    >
                      重置为默认配置
                    </button>
                    <div className="flex gap-3">
                      <button 
                        onClick={onClose}
                        className="px-6 py-2.5 rounded-xl text-sm font-medium text-gray-500 hover:bg-gray-100 transition-colors"
                      >
                        取消
                      </button>
                      <button 
                        onClick={onSave}
                        className="px-8 py-2.5 bg-blue-600 text-white rounded-xl text-sm font-medium hover:bg-blue-700 shadow-lg shadow-blue-200 transition-all"
                      >
                        保存配置
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
