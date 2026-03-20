import React, { useState } from 'react';
import { 
  Upload, 
  User, 
  Image as ImageIcon, 
  Maximize2, 
  Layout, 
  Layers, 
  Sparkles,
  ChevronRight,
  Plus
} from 'lucide-react';
import { motion } from 'motion/react';

export const CreativeStudio: React.FC = () => {
  const [activeSubTab, setActiveSubTab] = useState('种草素材');
  const [selectedModel, setSelectedModel] = useState(0);
  const [selectedScene, setSelectedScene] = useState(0);
  const [composition, setComposition] = useState('半身照 (到膝盖)');
  const [ratio, setRatio] = useState('3:4');
  const [count, setCount] = useState(3);

  const subTabs = ['种草素材', '广告素材', '货架素材', '历史矩阵'];
  
  const models = [
    "https://picsum.photos/seed/model1/200/300",
    "https://picsum.photos/seed/model2/200/300",
    "https://picsum.photos/seed/model3/200/300",
    "https://picsum.photos/seed/model4/200/300",
    "https://picsum.photos/seed/model5/200/300",
    "https://picsum.photos/seed/model6/200/300",
    "https://picsum.photos/seed/model7/200/300",
    "https://picsum.photos/seed/model8/200/300",
    "https://picsum.photos/seed/model9/200/300",
  ];

  const scenes = [
    "https://picsum.photos/seed/scene1/200/300",
    "https://picsum.photos/seed/scene2/200/300",
    "https://picsum.photos/seed/scene3/200/300",
    "https://picsum.photos/seed/scene4/200/300",
    "https://picsum.photos/seed/scene5/200/300",
  ];

  return (
    <div className="flex flex-col h-full bg-[#F5F7F9]">
      {/* Top Sub-Tabs */}
      <div className="flex gap-1 p-4 bg-white border-b border-gray-100">
        {subTabs.map(tab => (
          <button
            key={tab}
            onClick={() => setActiveSubTab(tab)}
            className={`px-6 py-2 rounded-full text-sm transition-all ${
              activeSubTab === tab 
                ? 'bg-blue-50 text-blue-600 font-bold shadow-sm' 
                : 'text-gray-500 hover:bg-gray-50'
            }`}
          >
            <div className="flex items-center gap-2">
              {tab === '种草素材' && <Sparkles size={14} />}
              {tab === '广告素材' && <Layout size={14} />}
              {tab === '货架素材' && <Layers size={14} />}
              {tab === '历史矩阵' && <ImageIcon size={14} />}
              {tab}
            </div>
          </button>
        ))}
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* Left Sidebar Config */}
        <div className="w-80 bg-white border-r border-gray-100 overflow-y-auto custom-scrollbar p-6">
          <div className="space-y-8">
            {/* Input Config Section */}
            <section>
              <div className="flex items-center gap-2 mb-4">
                <Layout size={16} className="text-gray-400" />
                <h3 className="font-bold text-gray-800">输入配置</h3>
                <div className="ml-auto flex bg-gray-100 rounded-md p-0.5">
                  <button className="px-3 py-1 bg-white shadow-sm rounded text-[10px] font-bold text-blue-600">整套</button>
                  <button className="px-3 py-1 text-[10px] text-gray-500">搭配</button>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 mb-6">
                <div className="aspect-[3/4] border-2 border-dashed border-gray-100 rounded-xl flex flex-col items-center justify-center gap-2 bg-gray-50 hover:bg-gray-100 transition-colors cursor-pointer group">
                  <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-gray-400 group-hover:text-blue-500 shadow-sm">
                    <Upload size={16} />
                  </div>
                  <span className="text-[10px] text-gray-400">上传正面图</span>
                </div>
                <div className="aspect-[3/4] border-2 border-dashed border-gray-100 rounded-xl flex flex-col items-center justify-center gap-2 bg-gray-50 hover:bg-gray-100 transition-colors cursor-pointer group">
                  <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-gray-400 group-hover:text-blue-500 shadow-sm">
                    <Upload size={16} />
                  </div>
                  <span className="text-[10px] text-gray-400">上传背面图</span>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2">
                {['鞋子', '包包', '配饰'].map(item => (
                  <div key={item} className="p-3 border border-gray-100 rounded-xl flex flex-col items-center justify-center gap-2 hover:border-blue-200 cursor-pointer bg-white shadow-sm">
                    <div className="text-gray-400">
                      {item === '鞋子' && <User size={16} />}
                      {item === '包包' && <Layout size={16} />}
                      {item === '配饰' && <Sparkles size={16} />}
                    </div>
                    <span className="text-[10px] text-gray-600">{item}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Model Selection */}
            <section>
              <div className="flex items-center gap-2 mb-4">
                <User size={16} className="text-gray-400" />
                <h3 className="font-bold text-gray-800">模特选择</h3>
              </div>
              <div className="grid grid-cols-4 gap-2">
                {models.map((url, idx) => (
                  <div 
                    key={idx}
                    onClick={() => setSelectedModel(idx)}
                    className={`aspect-square rounded-lg overflow-hidden cursor-pointer border-2 transition-all ${
                      selectedModel === idx ? 'border-blue-500 scale-95' : 'border-transparent hover:border-gray-200'
                    }`}
                  >
                    <img src={url} alt="Model" className="w-full h-full object-cover" />
                  </div>
                ))}
                <div className="aspect-square rounded-lg border-2 border-dashed border-gray-100 flex flex-col items-center justify-center gap-1 bg-gray-50 cursor-pointer hover:bg-gray-100">
                  <Plus size={14} className="text-gray-400" />
                  <span className="text-[8px] text-gray-400">自定义</span>
                </div>
              </div>
            </section>

            {/* Scene Selection */}
            <section>
              <div className="flex items-center gap-2 mb-4">
                <ImageIcon size={16} className="text-gray-400" />
                <h3 className="font-bold text-gray-800">场景选择</h3>
              </div>
              <div className="grid grid-cols-4 gap-2">
                {scenes.map((url, idx) => (
                  <div 
                    key={idx}
                    onClick={() => setSelectedScene(idx)}
                    className={`aspect-square rounded-lg overflow-hidden cursor-pointer border-2 transition-all ${
                      selectedScene === idx ? 'border-blue-500 scale-95' : 'border-transparent hover:border-gray-200'
                    }`}
                  >
                    <img src={url} alt="Scene" className="w-full h-full object-cover" />
                  </div>
                ))}
                <div className="aspect-square rounded-lg border-2 border-dashed border-gray-100 flex flex-col items-center justify-center gap-1 bg-gray-50 cursor-pointer hover:bg-gray-100">
                  <Plus size={14} className="text-gray-400" />
                  <span className="text-[8px] text-gray-400">自定义</span>
                </div>
              </div>
            </section>

            {/* Composition */}
            <section>
              <div className="flex items-center gap-2 mb-4">
                <Maximize2 size={16} className="text-gray-400" />
                <h3 className="font-bold text-gray-800">构图选择</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {['近身特写 (胸部以上)', '半身照 (到膝盖)', '全身照 (有鞋子)'].map(item => (
                  <button
                    key={item}
                    onClick={() => setComposition(item)}
                    className={`px-3 py-2 rounded-lg text-[10px] border transition-all ${
                      composition === item 
                        ? 'bg-blue-50 border-blue-500 text-blue-600 font-bold' 
                        : 'bg-gray-50 border-transparent text-gray-500 hover:bg-gray-100'
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </section>

            {/* Ratio */}
            <section>
              <div className="flex items-center gap-2 mb-4">
                <Layout size={16} className="text-gray-400" />
                <h3 className="font-bold text-gray-800">画面比例</h3>
              </div>
              <div className="grid grid-cols-3 gap-2">
                {['1:1', '3:4', '9:16'].map(item => (
                  <button
                    key={item}
                    onClick={() => setRatio(item)}
                    className={`py-2 rounded-lg text-xs border transition-all ${
                      ratio === item 
                        ? 'bg-blue-50 border-blue-500 text-blue-600 font-bold' 
                        : 'bg-gray-50 border-transparent text-gray-500 hover:bg-gray-100'
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </section>

            {/* Count */}
            <section>
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold text-gray-800">生成方案数量</h3>
                <span className="text-sm text-blue-600 font-bold">{count}</span>
              </div>
              <input 
                type="range" 
                min="1" 
                max="5" 
                value={count} 
                onChange={(e) => setCount(parseInt(e.target.value))}
                className="w-full h-1.5 bg-gray-100 rounded-lg appearance-none cursor-pointer accent-blue-600"
              />
            </section>

            {/* Action Button */}
            <button className="w-full py-4 bg-gray-100 hover:bg-blue-600 hover:text-white text-gray-400 font-bold rounded-2xl transition-all flex items-center justify-center gap-2 group shadow-sm">
              <Sparkles size={18} className="group-hover:animate-pulse" />
              开始生成方案
            </button>
          </div>
        </div>

        {/* Main Preview Area */}
        <div className="flex-1 p-8 overflow-y-auto custom-scrollbar">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center gap-2 mb-6">
              <Layout size={18} className="text-gray-400" />
              <h2 className="text-lg font-bold text-gray-800">阶段一：多方案并行</h2>
            </div>
            
            <div className="aspect-video border-2 border-dashed border-gray-200 rounded-[32px] bg-white flex flex-col items-center justify-center gap-4 text-gray-300 shadow-sm">
              <div className="w-16 h-16 rounded-full bg-gray-50 flex items-center justify-center">
                <Sparkles size={32} />
              </div>
              <p className="text-lg font-medium">等待输入指令生成方案</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
