import React from 'react';
import { 
  Plus, 
  X, 
  FileCode, 
  PlayCircle, 
  Image as ImageIcon, 
  Sparkles, 
  Globe, 
  Monitor, 
  Smartphone 
} from 'lucide-react';
import { AttachedFile } from '../types';

interface WebStudioProps {
  webFiles: { name: string; content: string; language: string }[];
  activeWebFile: number;
  setActiveWebFile: (index: number) => void;
  webCode: string;
  setWebCode: (code: string) => void;
  isGeneratingWeb: boolean;
  webError: string | null;
  webStudioFile: AttachedFile | null;
  setWebStudioFile: (file: AttachedFile | null) => void;
  previewKey: number;
  handleWebGenerate: (prompt: string, isFixing?: boolean) => void;
  getInjectedWebCode: () => string;
}

export const WebStudio: React.FC<WebStudioProps> = ({
  webFiles,
  activeWebFile,
  setActiveWebFile,
  webCode,
  setWebCode,
  isGeneratingWeb,
  webError,
  webStudioFile,
  setWebStudioFile,
  previewKey,
  handleWebGenerate,
  getInjectedWebCode
}) => {
  return (
    <div className="flex-1 flex overflow-hidden bg-gray-50">
      {/* Left: Code Editor */}
      <div className="w-1/2 flex flex-col border-r border-gray-200 bg-[#1E1E1E]">
        <div className="flex items-center justify-between px-4 py-2 bg-[#252526] border-b border-white/5">
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
            {webFiles.map((file, idx) => (
              <div 
                key={idx}
                onClick={() => setActiveWebFile(idx)}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-t-lg cursor-pointer transition-all text-xs ${activeWebFile === idx ? 'bg-[#1E1E1E] text-white' : 'text-gray-400 hover:bg-white/5'}`}
              >
                <FileCode size={14} className={activeWebFile === idx ? 'text-orange-400' : 'text-gray-500'} />
                <span>{file.name}</span>
                {webFiles.length > 1 && (
                  <X size={12} className="hover:text-white" />
                )}
              </div>
            ))}
            <button className="p-1.5 text-gray-500 hover:text-white">
              <Plus size={14} />
            </button>
          </div>
          <div className="flex items-center gap-2">
            <button 
              onClick={() => handleWebGenerate("优化当前代码，使其更美观、响应式更好")}
              className="flex items-center gap-1.5 px-3 py-1 bg-indigo-600 text-white rounded-lg text-[10px] font-bold hover:bg-indigo-700 transition-all"
            >
              <Sparkles size={12} />
              AI 优化
            </button>
          </div>
        </div>
        
        <div className="flex-1 relative font-mono text-sm">
          <textarea
            value={webCode}
            onChange={(e) => setWebCode(e.target.value)}
            className="absolute inset-0 w-full h-full p-6 bg-transparent text-gray-300 outline-none resize-none custom-scrollbar"
            spellCheck={false}
          />
          {webError && (
            <div className="absolute bottom-4 left-4 right-4 p-4 bg-red-900/80 backdrop-blur border border-red-500 rounded-xl text-red-200 text-xs flex items-start gap-3">
              <div className="mt-0.5"><X size={14} /></div>
              <div className="flex-1">
                <p className="font-bold mb-1">代码运行错误</p>
                <p className="opacity-80">{webError}</p>
                <button 
                  onClick={() => handleWebGenerate(`修复以下错误: ${webError}`, true)}
                  className="mt-2 px-3 py-1 bg-red-500 text-white rounded-lg font-bold hover:bg-red-400 transition-all"
                >
                  AI 自动修复
                </button>
              </div>
            </div>
          )}
        </div>

        {/* AI Prompt Bar */}
        <div className="p-4 bg-[#252526] border-t border-white/5">
          <div className="relative">
            <div className="absolute left-3 top-1/2 -translate-y-1/2 flex items-center gap-2">
              <div className="w-6 h-6 bg-indigo-600 rounded-lg flex items-center justify-center text-white">
                <PlayCircle size={14} />
              </div>
              <button 
                onClick={() => {
                  const input = document.createElement('input');
                  input.type = 'file';
                  input.accept = 'image/*';
                  input.onchange = (e: any) => {
                    const file = e.target.files[0];
                    if (file) {
                      const reader = new FileReader();
                      reader.onload = (ev) => {
                        setWebStudioFile({
                          name: file.name,
                          type: file.type,
                          url: URL.createObjectURL(file),
                          base64: ev.target?.result as string
                        });
                      };
                      reader.readAsDataURL(file);
                    }
                  };
                  input.click();
                }}
                className="p-1.5 text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-all"
                title="视觉稿转代码 (Vision-to-Code)"
              >
                <ImageIcon size={18} />
              </button>
            </div>
            <input 
              type="text"
              placeholder={webStudioFile ? "视觉稿转代码: 描述额外要求..." : "自然语言生成 UI (Prompt-to-UI)..."}
              className="w-full bg-white border border-gray-200 rounded-2xl pl-12 pr-12 py-3 text-sm outline-none focus:border-indigo-400 transition-all shadow-sm"
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  handleWebGenerate(e.currentTarget.value);
                  e.currentTarget.value = '';
                }
              }}
            />
            <button 
              className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-indigo-600 text-white rounded-xl flex items-center justify-center hover:bg-indigo-700 transition-all"
              onClick={(e) => {
                const input = e.currentTarget.previousSibling as HTMLInputElement;
                handleWebGenerate(input.value);
                input.value = '';
              }}
            >
              <Sparkles size={14} />
            </button>
          </div>
        </div>
      </div>

      {/* Right: Live Preview */}
      <div className="w-1/2 flex flex-col bg-white">
        <div className="p-4 border-b border-gray-100 flex items-center justify-between bg-white">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-emerald-50 rounded-lg flex items-center justify-center text-emerald-600">
              <Globe size={18} />
            </div>
            <h3 className="font-bold text-gray-800">实时预览沙箱</h3>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex p-1 bg-gray-100 rounded-lg">
              <button className="p-1.5 bg-white shadow-sm rounded-md text-gray-800"><Monitor size={14} /></button>
              <button className="p-1.5 text-gray-400 hover:text-gray-600"><Smartphone size={14} /></button>
            </div>
            <div className="w-px h-4 bg-gray-200" />
            <div className="flex gap-1">
              <div className="w-2 h-2 rounded-full bg-red-400" />
              <div className="w-2 h-2 rounded-full bg-yellow-400" />
              <div className="w-2 h-2 rounded-full bg-green-400" />
            </div>
          </div>
        </div>
        
        <div className="flex-1 bg-gray-200 p-4">
          <div className="w-full h-full bg-white rounded-xl shadow-2xl overflow-hidden border border-gray-200 relative">
            {isGeneratingWeb && (
              <div className="absolute inset-0 z-20 bg-white/80 backdrop-blur-sm flex flex-col items-center justify-center gap-4">
                <div className="w-12 h-12 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin" />
                <p className="text-indigo-600 font-medium animate-pulse">AI 正在构建中...</p>
              </div>
            )}
            <iframe
              key={previewKey}
              srcDoc={getInjectedWebCode()}
              title="Live Preview"
              className="w-full h-full border-none"
              sandbox="allow-scripts allow-modals"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
