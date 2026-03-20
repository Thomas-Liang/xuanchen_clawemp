import React from 'react';
import { FolderOpen, Globe, FileCode, X, Plus, Database, Terminal, Sparkles } from 'lucide-react';

interface WebStudioTabProps {
  webFiles: {name: string, content: string, language: string}[];
  activeWebFile: number;
  setActiveWebFile: (idx: number) => void;
  setWebFiles: React.Dispatch<React.SetStateAction<{name: string, content: string, language: string}[]>>;
  webCode: string;
  setWebCode: (newContent: string) => void;
  previewKey: number;
  setPreviewKey: React.Dispatch<React.SetStateAction<number>>;
  isGeneratingWeb: boolean;
  webError: string | null;
  setWebError: (error: string | null) => void;
  webStudioFile: any | null;
  setWebStudioFile: (file: any | null) => void;
  handleWebGenerate: (prompt: string, isFixing?: boolean) => void;
  getInjectedWebCode: () => string;
}

export const WebStudioTab: React.FC<WebStudioTabProps> = ({
  webFiles,
  activeWebFile,
  setActiveWebFile,
  setWebFiles,
  webCode,
  setWebCode,
  previewKey,
  setPreviewKey,
  isGeneratingWeb,
  webError,
  setWebError,
  webStudioFile,
  setWebStudioFile,
  handleWebGenerate,
  getInjectedWebCode
}) => {
  return (
    <div className="flex-1 flex overflow-hidden bg-gray-100 h-full">
      {/* Sidebar: Project Files */}
      <div className="w-48 bg-gray-900 border-r border-gray-800 flex flex-col">
        <div className="p-4 border-b border-gray-800 flex items-center gap-2 text-gray-400">
          <FolderOpen size={14} />
          <span className="text-[10px] font-bold uppercase tracking-wider">项目文件</span>
        </div>
        <div className="flex-1 p-2 space-y-1 overflow-y-auto custom-scrollbar">
          {webFiles.map((file, idx) => (
            <button
              key={file.name}
              onClick={() => setActiveWebFile(idx)}
              className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs transition-all group ${
                activeWebFile === idx ? 'bg-indigo-600/20 text-indigo-400 border border-indigo-600/30' : 'text-gray-500 hover:bg-gray-800'
              }`}
            >
              <div className="flex items-center gap-2">
                {file.language === 'html' ? <Globe size={14} /> : <FileCode size={14} />}
                <span className="truncate max-w-[80px]">{file.name}</span>
              </div>
              {webFiles.length > 1 && (
                <X 
                  size={12} 
                  className="opacity-0 group-hover:opacity-100 hover:text-red-400 transition-all" 
                  onClick={(e) => {
                    e.stopPropagation();
                    setWebFiles(prev => prev.filter((_, i) => i !== idx));
                    if (activeWebFile >= idx) setActiveWebFile(Math.max(0, activeWebFile - 1));
                  }}
                />
              )}
            </button>
          ))}
          <button 
            onClick={() => {
              const name = prompt("输入文件名 (例如 style.css):");
              if (name) {
                const lang = name.split('.').pop() || 'text';
                setWebFiles(prev => [...prev, { name, language: lang, content: '' }]);
              }
            }}
            className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-xs text-gray-600 hover:bg-gray-800 transition-all border border-dashed border-gray-800 mt-4"
          >
            <Plus size={14} />
            添加文件
          </button>
        </div>
        <div className="p-4 border-t border-gray-800">
          <div className="flex items-center gap-2 text-[10px] text-gray-600 mb-2">
            <Database size={12} />
            <span>后端状态</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
            <span className="text-[10px] text-gray-400">Firebase 已连接</span>
          </div>
        </div>
      </div>

      {/* Middle: Editor & AI Input */}
      <div className="flex-1 flex flex-col border-r border-gray-200 bg-white">
        <div className="p-4 border-b border-gray-100 flex items-center justify-between bg-white">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-indigo-50 rounded-lg flex items-center justify-center text-indigo-600">
              <Terminal size={18} />
            </div>
            <div>
              <h3 className="font-bold text-gray-800 leading-none mb-1">代码编辑器</h3>
              <p className="text-[10px] text-gray-400 font-mono">{webFiles[activeWebFile]?.name}</p>
            </div>
          </div>
        </div>

        <div className="flex-1 relative overflow-hidden">
          <textarea
            value={webCode}
            onChange={(e) => setWebCode(e.target.value)}
            className="w-full h-full p-6 font-mono text-sm text-gray-700 bg-white outline-none resize-none custom-scrollbar"
            spellCheck={false}
          />
        </div>

        {/* AI Prompt Bar */}
        <div className="p-4 border-t border-gray-100 bg-gray-50">
          <div className="flex flex-col gap-3">
            {webStudioFile && (
              <div className="flex items-center gap-2 p-2 bg-white rounded-xl border border-gray-200 w-fit">
                <div className="w-8 h-8 rounded-lg overflow-hidden">
                  <img src={webStudioFile.url} alt="Reference" className="w-full h-full object-cover" />
                </div>
                <span className="text-[10px] text-gray-500 max-w-[100px] truncate">{webStudioFile.name}</span>
                <button onClick={() => setWebStudioFile(null)} className="text-gray-400 hover:text-red-500">
                  <X size={14} />
                </button>
              </div>
            )}
            <div className="flex gap-3">
              <div className="flex-1 relative">
                <input 
                  type="text"
                  placeholder="描述您想生成的网页或修改建议..."
                  className="w-full pl-4 pr-12 py-3 bg-white border border-gray-200 rounded-xl text-sm outline-none focus:border-indigo-400 transition-all shadow-sm"
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') handleWebGenerate((e.target as HTMLInputElement).value);
                  }}
                />
                <button 
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-indigo-600 hover:scale-110 transition-transform"
                  onClick={() => {
                    const input = document.querySelector('input[placeholder="描述您想生成的网页或修改建议..."]') as HTMLInputElement;
                    handleWebGenerate(input.value);
                  }}
                >
                  <Plus size={20} />
                </button>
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
                className="px-4 py-3 bg-white border border-gray-200 text-gray-600 rounded-xl hover:bg-gray-50 transition-all flex items-center gap-2 shadow-sm"
              >
                <Globe size={18} />
                <span className="text-xs">视觉稿转代码</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Right: Preview */}
      <div className="flex-1 flex flex-col bg-white">
        <div className="p-4 border-b border-gray-100 flex items-center justify-between bg-white">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-green-50 rounded-lg flex items-center justify-center text-green-600">
              <Globe size={18} />
            </div>
            <h3 className="font-bold text-gray-800 leading-none">实时预览</h3>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex bg-gray-100 p-1 rounded-lg">
              <button className="p-1.5 bg-white shadow-sm rounded-md text-gray-700"><Globe size={14} /></button>
              <button className="p-1.5 text-gray-400"><X size={14} /></button>
            </div>
            <button 
              onClick={() => setPreviewKey(prev => prev + 1)}
              className="p-2 text-gray-400 hover:text-indigo-600 transition-colors"
            >
              <Plus className="rotate-45" size={18} />
            </button>
          </div>
        </div>
        
        <div className="flex-1 bg-gray-200 p-4 relative overflow-hidden">
          {isGeneratingWeb && (
            <div className="absolute inset-0 z-10 bg-white/80 backdrop-blur-sm flex flex-col items-center justify-center text-center p-6">
              <div className="w-16 h-16 border-4 border-indigo-100 border-t-indigo-600 rounded-full animate-spin mb-4" />
              <h4 className="font-bold text-gray-800 mb-2">AI 正在构建中...</h4>
              <p className="text-xs text-gray-500 max-w-[200px]">正在根据您的指令编写代码并渲染预览</p>
            </div>
          )}
          
          {webError && (
            <div className="absolute top-4 left-4 right-4 z-20 bg-red-50 border border-red-100 p-4 rounded-xl shadow-lg flex items-start gap-3 animate-in slide-in-from-top duration-300">
              <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center text-red-600 shrink-0">
                <X size={18} />
              </div>
              <div className="flex-1">
                <h5 className="text-sm font-bold text-red-800 mb-1">预览运行错误</h5>
                <p className="text-xs text-red-600 font-mono break-all">{webError}</p>
                <button 
                  onClick={() => handleWebGenerate(`修复以下代码错误: ${webError}`, true)}
                  className="mt-3 px-4 py-1.5 bg-red-600 text-white text-[10px] font-bold rounded-lg hover:bg-red-700 transition-all flex items-center gap-2"
                >
                  <Sparkles size={12} />
                  让 AI 自动修复
                </button>
              </div>
              <button onClick={() => setWebError(null)} className="text-red-300 hover:text-red-500">
                <X size={16} />
              </button>
            </div>
          )}

          <div className="w-full h-full bg-white rounded-xl shadow-2xl overflow-hidden border border-gray-300">
            <iframe
              key={previewKey}
              title="Web Preview"
              srcDoc={getInjectedWebCode()}
              className="w-full h-full border-none"
              sandbox="allow-scripts allow-modals"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
