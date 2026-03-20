import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, Video, File } from 'lucide-react';
import { Message } from '../types';

interface ChatViewProps {
  messages: Message[];
  isChatting: boolean;
  currentAction: string | null;
  scrollRef: React.RefObject<HTMLDivElement | null>;
  featureCards: {
    title: string;
    desc: string;
    icon: React.ReactNode;
    bgColor: string;
    iconBg: string;
    tag?: string;
  }[];
}

export const ChatView: React.FC<ChatViewProps> = ({
  messages,
  isChatting,
  currentAction,
  scrollRef,
  featureCards
}) => {
  return (
    <div className="flex-1 overflow-y-auto custom-scrollbar" ref={scrollRef}>
      {currentAction && (
        <div className="sticky top-0 z-10 bg-blue-50/90 backdrop-blur p-3 border-b border-blue-100 flex items-center justify-center gap-3">
          <div className="flex gap-1">
            <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ repeat: Infinity }} className="w-2 h-2 bg-blue-500 rounded-full" />
            <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ repeat: Infinity, delay: 0.2 }} className="w-2 h-2 bg-blue-500 rounded-full" />
            <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ repeat: Infinity, delay: 0.4 }} className="w-2 h-2 bg-blue-500 rounded-full" />
          </div>
          <span className="text-blue-700 font-medium text-xs">{currentAction}</span>
        </div>
      )}
      
      {!isChatting ? (
        <div className="max-w-4xl mx-auto pt-20 px-6 flex flex-col items-center">
          {/* Logo & Slogan */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <div className="w-24 h-24 mx-auto mb-6 relative">
              <div className="absolute inset-0 bg-red-100 rounded-3xl rotate-6"></div>
              <div className="absolute inset-0 bg-white rounded-3xl shadow-lg border border-gray-100 flex items-center justify-center text-5xl">
                🦞
              </div>
              <div className="absolute -top-2 -right-2 text-yellow-400 animate-pulse">
                <Sparkles fill="currentColor" size={24} />
              </div>
            </div>
            <h2 className="text-4xl font-bold text-gray-800 mb-4 tracking-tight">逻Claw</h2>
            <p className="text-gray-500 text-lg">开始对话，立刻成为数百超级员工的老板！</p>
          </motion.div>

          {/* Feature Cards Grid */}
          <div className="grid grid-cols-5 gap-4 w-full mb-12">
            {featureCards.map((card, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                whileHover={{ y: -5 }}
                className={`${card.bgColor} p-5 rounded-2xl border border-white shadow-sm cursor-pointer transition-all hover:shadow-md h-48 flex flex-col relative overflow-hidden group`}
              >
                {card.tag && (
                  <div className="absolute top-3 right-3 px-2 py-0.5 bg-white/80 backdrop-blur rounded text-[10px] font-bold text-blue-600 border border-blue-100">
                    {card.tag}
                  </div>
                )}
                <h3 className="font-bold text-gray-800 mb-2">{card.title}</h3>
                <p className="text-xs text-gray-500 leading-relaxed mb-auto">{card.desc}</p>
                <div className={`w-12 h-12 ${card.iconBg} rounded-xl flex items-center justify-center text-blue-600 self-end mt-4 group-hover:scale-110 transition-transform`}>
                  {card.icon}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      ) : (
        <div className="max-w-3xl mx-auto py-8 px-6 space-y-6">
          {messages.map((msg, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: msg.role === 'user' ? 20 : -20 }}
              animate={{ opacity: 1, x: 0 }}
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
                {msg.agentName && (
                  <span className="text-[10px] font-bold text-blue-600 mb-1 ml-1">{msg.agentName}</span>
                )}
                <div className={`max-w-[85%] p-4 rounded-2xl shadow-sm ${
                  msg.role === 'user' 
                    ? 'bg-blue-600 text-white rounded-tr-none' 
                    : 'bg-white text-gray-800 border border-gray-100 rounded-tl-none'
                }`}>
                  {msg.file && (
                    <div className={`mb-3 p-2 rounded-xl border flex items-center gap-2 ${
                      msg.role === 'user' ? 'bg-white/10 border-white/20' : 'bg-white border-gray-200'
                    }`}>
                      {msg.file.type.startsWith('image/') ? (
                        <div className="w-12 h-12 rounded-lg overflow-hidden border border-white/10">
                          <img src={msg.file.url} alt="Attached" className="w-full h-full object-cover" />
                        </div>
                      ) : msg.file.type.startsWith('video/') ? (
                        <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                          msg.role === 'user' ? 'bg-white/20 text-white' : 'bg-red-50 text-red-500'
                        }`}>
                          <Video size={20} />
                        </div>
                      ) : (
                        <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                          msg.role === 'user' ? 'bg-white/20 text-white' : 'bg-blue-50 text-blue-500'
                        }`}>
                          <File size={20} />
                        </div>
                      )}
                      <div className="flex flex-col overflow-hidden">
                        <span className={`text-xs font-medium truncate max-w-[150px] ${msg.role === 'user' ? 'text-white' : 'text-gray-700'}`}>
                          {msg.file.name}
                        </span>
                        <span className={`text-[10px] ${msg.role === 'user' ? 'text-white/60' : 'text-gray-400'}`}>
                          {(msg.file.type || 'unknown').split('/')[1]?.toUpperCase()}
                        </span>
                      </div>
                    </div>
                  )}
                  <div className="whitespace-pre-wrap">{msg.content}</div>
                  {msg.imageUrl && (
                    <div className="mt-4 rounded-xl overflow-hidden border border-gray-200">
                      <img src={msg.imageUrl} alt="Generated" className="w-full h-auto" referrerPolicy="no-referrer" />
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
};
