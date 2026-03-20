import React from 'react';
import { 
  Monitor, 
  Zap, 
  Layers, 
  Cpu, 
  FileText, 
  Camera, 
  Video, 
  Users,
  Sparkles,
  Globe
} from 'lucide-react';
import { AttachedFile } from './types';

export const FEATURE_CARDS = [
  { title: "指挥电商选品官", desc: "像老板一样调度 AI 分析全网热销趋势，精准锁定高利润爆款，抢占市场先机", icon: <Users size={20} />, bgColor: "bg-rose-50", iconBg: "bg-rose-100", tag: "HOT" },
  { title: "AI 短剧剧组", desc: "涵盖编剧、分镜、配音到剪辑，为您提供一站式 AI 短剧生产方案，打造爆款流量", icon: <Video size={20} />, bgColor: "bg-blue-50", iconBg: "bg-blue-100", tag: "NEW" },
  { title: "视觉设计天团", desc: "融合 AI 绘图与视频生成，为您的商品打造 4K 级主图与带货短视频，视觉效果拉满", icon: <Sparkles size={20} />, bgColor: "bg-purple-50", iconBg: "bg-purple-100", tag: "PRO" },
  { title: "超级员工孵化器", desc: "根据您的业务需求，自定义配置专属 AI 专家，构建您的一人公司梦之队", icon: <Cpu size={20} />, bgColor: "bg-orange-50", iconBg: "bg-orange-100" },
  { title: "金牌文案策划", desc: "自动撰写高转化详情页与直播脚本，为您构建一个永不疲倦、随调随用的营销智库", icon: <FileText size={20} />, bgColor: "bg-emerald-50", iconBg: "bg-emerald-100" },
];

export const getFileSuggestions = (attachedFile: AttachedFile | null) => {
  if (!attachedFile) return [];
  const type = attachedFile.type;
  if (type.startsWith('image/')) {
    return [
      { label: '视觉分析', icon: <Camera size={14} /> },
      { label: '提取提示词', icon: <Sparkles size={14} /> },
      { label: '风格参考', icon: <Layers size={14} /> },
      { label: 'OCR 文字识别', icon: <FileText size={14} /> }
    ];
  }
  if (type.startsWith('video/')) {
    return [
      { label: '视频拆解', icon: <Video size={14} /> },
      { label: '提取脚本', icon: <FileText size={14} /> },
      { label: '关键帧分析', icon: <Layers size={14} /> },
      { label: '分镜提示词', icon: <Sparkles size={14} /> }
    ];
  }
  if (type.includes('pdf') || type.includes('word') || type.includes('text') || attachedFile.name.endsWith('.txt')) {
    return [
      { label: '剧本分析', icon: <FileText size={14} /> },
      { label: '内容总结', icon: <Zap size={14} /> },
      { label: '提取卖点', icon: <Sparkles size={14} /> },
      { label: '角色拆解', icon: <Users size={14} /> }
    ];
  }
  return [
    { label: '文件总结', icon: <Zap size={14} /> },
    { label: '提取核心信息', icon: <FileText size={14} /> }
  ];
};
