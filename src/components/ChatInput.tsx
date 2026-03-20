import React from 'react';
import { 
  Paperclip, 
  Send, 
  Monitor, 
  Zap, 
  Video, 
  File, 
  X 
} from 'lucide-react';
import { AttachedFile } from '../types';

interface ChatInputProps {
  inputValue: string;
  setInputValue: (value: string) => void;
  attachedFile: AttachedFile | null;
  setAttachedFile: (file: AttachedFile | null) => void;
  onSend: () => void;
  onStartScreenScan: () => void;
  onTriggerFileInput: () => void;
  fileInputRef: React.RefObject<HTMLInputElement | null>;
  handleFileChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  getFileSuggestions: () => { icon: React.ReactNode; label: string }[];
  handleSuggestionClick: (label: string) => void;
}

export const ChatInput: React.FC<ChatInputProps> = ({
  inputValue,
  setInputValue,
  attachedFile,
  setAttachedFile,
  onSend,
  onStartScreenScan,
  onTriggerFileInput,
  fileInputRef,
  handleFileChange,
  getFileSuggestions,
  handleSuggestionClick
}) => {
  return (
    <div className="p-6 bg-white">
      <div className="max-w-4xl mx-auto">
        <div className="relative bg-[#F8F9FA] rounded-2xl border border-gray-200 p-4 shadow-sm focus-within:border-blue-400 transition-colors">
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleFileChange} 
            className="hidden" 
          />
          
          {attachedFile && (
            <div className="mb-4">
              <div className="flex items-center gap-2 p-2 bg-white rounded-xl border border-gray-100 w-fit mb-3">
                {attachedFile.type.startsWith('image/') ? (
                  <div className="w-10 h-10 rounded-lg overflow-hidden border border-gray-100">
                    <img src={attachedFile.url} alt="Preview" className="w-full h-full object-cover" />
                  </div>
                ) : attachedFile.type.startsWith('video/') ? (
                  <div className="w-10 h-10 rounded-lg bg-red-50 flex items-center justify-center text-red-500">
                    <Video size={16} />
                  </div>
                ) : (
                  <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center text-blue-500">
                    <File size={16} />
                  </div>
                )}
                <div className="flex flex-col">
                  <span className="text-xs font-medium text-gray-700 max-w-[150px] truncate">{attachedFile.name}</span>
                  <span className="text-[10px] text-gray-400">{(attachedFile.type || 'unknown').split('/')[1]?.toUpperCase()}</span>
                </div>
                <button 
                  onClick={() => setAttachedFile(null)}
                  className="p-1 hover:bg-gray-100 rounded-full text-gray-400"
                >
                  <X size={14} />
                </button>
              </div>

              <div className="flex flex-wrap gap-2">
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest w-full mb-1">您想对该文件做什么？</span>
                {getFileSuggestions().map((suggestion, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSuggestionClick(suggestion.label)}
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-white border border-gray-100 rounded-full text-xs text-gray-600 hover:border-blue-400 hover:text-blue-600 hover:bg-blue-50 transition-all shadow-sm"
                  >
                    {suggestion.icon}
                    {suggestion.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          <textarea 
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                onSend();
              }
            }}
            placeholder="可以描述任务或提问任何问题"
            className="w-full bg-transparent border-none outline-none resize-none text-gray-700 min-h-[60px] max-h-[200px]"
          />
          <div className="flex items-center justify-between mt-2">
            <div className="flex gap-2">
              <button 
                onClick={onStartScreenScan}
                className="flex items-center gap-1 px-3 py-1.5 bg-white border border-gray-200 rounded-lg text-xs text-gray-600 hover:bg-gray-50"
              >
                <Monitor size={14} className="text-blue-500" />
                屏幕感知模式
              </button>
              <button className="flex items-center gap-1 px-3 py-1.5 bg-white border border-gray-200 rounded-lg text-xs text-gray-600 hover:bg-gray-50">
                <Zap size={14} className="text-orange-400" />
                极速执行
              </button>
            </div>
            <div className="flex items-center gap-3">
              <button 
                onClick={onTriggerFileInput}
                className="p-2 text-gray-400 hover:text-blue-500 transition-colors"
              >
                <Paperclip size={20} />
              </button>
              <button 
                onClick={onSend}
                disabled={!inputValue.trim() && !attachedFile}
                className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                  (inputValue.trim() || attachedFile) ? 'bg-blue-600 text-white shadow-lg' : 'bg-gray-200 text-gray-400'
                }`}
              >
                <Send size={18} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
