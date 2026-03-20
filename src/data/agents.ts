import { 
  Search, 
  Workflow, 
  FileText, 
  Layers, 
  ImageIcon, 
  Video, 
  Activity, 
  Cpu,
  User,
  Globe,
  Mic,
  MessageCircle,
  ShoppingBag,
  TrendingUp,
  Palette,
  Megaphone,
  PenTool,
  Code,
  Terminal,
  Database,
  Layout,
  Globe2,
  Share2,
  Mail,
  BarChart3,
  Target,
  Zap
} from 'lucide-react';

export interface AgentRole {
  id: string;
  name: string;
  position: string;
  description: string;
  output: string;
  icon: any;
  color: string;
  tag: string;
  category?: string;
}

export const ALL_ROLES: AgentRole[] = [
  // 电商团队 (E-commerce Team)
  {
    id: "ecommerce_selector",
    name: "电商选品官",
    position: "核心：挖掘爆款、分析竞品、供应链对接",
    description: "深度分析全网电商平台数据，挖掘具有爆款潜力的商品。分析竞品优劣势，评估利润空间及供应链稳定性。",
    output: "爆款选品报告、竞品分析表、供应链建议",
    icon: ShoppingBag,
    color: "blue",
    tag: "核心",
    category: "ecommerce"
  },
  {
    id: "marketing_expert",
    name: "跨境营销专家",
    position: "策略：海外洞察、流量获取、投放策略",
    description: "针对海外市场进行深度洞察，制定精准的流量获取和广告投放策略。熟悉各主流社交媒体平台算法。",
    output: "海外营销方案、广告投放计划、流量增长模型",
    icon: TrendingUp,
    color: "indigo",
    tag: "策略",
    category: "ecommerce"
  },
  {
    id: "visual_designer",
    name: "视觉设计天团",
    position: "视觉：主图设计、详情页美化、品牌视觉",
    description: "负责电商产品的主图、详情页及品牌整体视觉设计。利用 AI 生成高质量产品渲染图和场景图。",
    output: "高转化主图、精美详情页、品牌视觉规范",
    icon: Palette,
    color: "pink",
    tag: "视觉",
    category: "ecommerce"
  },
  {
    id: "copywriter",
    name: "金牌文案策划",
    position: "内容：产品描述、营销软文、SEO 优化",
    description: "撰写极具吸引力的产品描述和营销软文。针对搜索引擎进行关键词优化，提升产品曝光率和转化率。",
    output: "高转化文案、SEO 关键词库、营销软文集",
    icon: PenTool,
    color: "orange",
    tag: "内容",
    category: "ecommerce"
  },
  {
    id: "operation_expert",
    name: "自动化运营专家",
    position: "执行：店铺管理、订单处理、自动化流程",
    description: "利用自动化工具管理店铺日常运营，包括订单处理、库存同步及客户初步响应。提升运营效率。",
    output: "自动化运营脚本、效率提升报告、店铺状态监控",
    icon: Zap,
    color: "amber",
    tag: "执行",
    category: "ecommerce"
  },

  // 短剧剧组 (Drama Team)
  {
    id: "drama_writer",
    name: "编剧",
    position: "核心：故事大纲、人物设定、分集剧情",
    description: "写故事大纲、人物设定、分集剧情。写完整对话、情绪、反转点。控制节奏：爽点密集、每集留钩子。",
    output: "完整剧本、人物小传、分集大纲",
    icon: FileText,
    color: "rose",
    tag: "核心",
    category: "drama"
  },
  {
    id: "drama_storyboard",
    name: "分镜师",
    position: "视觉：拆解分镜、定运镜、画面氛围",
    description: "把剧本拆成一幕一幕镜头。写清楚：景别、角度、运镜、画面氛围。输出可直接给 AI 画图的描述。",
    output: "专业分镜脚本、AI 绘画提示词",
    icon: Layers,
    color: "amber",
    tag: "视觉",
    category: "drama"
  },
  {
    id: "drama_character",
    name: "角色设计师",
    position: "统筹：定长相、保一致、防崩脸",
    description: "统一设定：男主 / 女主 / 反派长相、发型、服装。固定角色特征，保证全程不崩、不换脸。输出角色通用提示词。",
    output: "角色模型设定集、Lora 提示词",
    icon: User,
    color: "violet",
    tag: "形象",
    category: "drama"
  },
  {
    id: "drama_scene",
    name: "场景美术师",
    position: "环境：定风格、控连贯、保画质",
    description: "设计：室内、街道、古风、现代、玄幻等场景。统一色调、画画、画质。保证场景连贯不穿帮。",
    output: "场景概念图、环境提示词",
    icon: Globe,
    color: "emerald",
    tag: "美术",
    category: "drama"
  },
  {
    id: "drama_visual",
    name: "画面生成师",
    position: "执行：批量出图、控比例、保质量",
    description: "用分镜 + 角色 + 场景，批量生成每一帧画面。控制画质、比例、连贯性。输出系列剧情图。",
    output: "全集高清剧情画面帧",
    icon: ImageIcon,
    color: "sky",
    tag: "执行",
    category: "drama"
  },
  {
    id: "drama_voice",
    name: "配音师",
    position: "声音：配音色、控情绪、定语速",
    description: "给角色匹配音色：御姐、少年、霸总、萝莉等。控制情绪、语速、停顿。生成干音音频。",
    output: "多角色对白音频文件",
    icon: Mic,
    color: "fuchsia",
    tag: "声音",
    category: "drama"
  },
  {
    id: "drama_editor",
    name: "剪辑师",
    position: "后期：合视听、加转场、出成片",
    description: "把图片 + 配音 + BGM 合成视频。加转场、字幕、特效。输出成片：竖屏短剧。",
    output: "4K 高清竖屏短剧成片",
    icon: Video,
    color: "orange",
    tag: "后期",
    category: "drama"
  },

  // 技术团队 (Tech Team)
  {
    id: "frontend_dev",
    name: "前端架构师",
    position: "技术：UI 实现、交互设计、性能优化",
    description: "负责前端页面的高保真实现，优化用户交互体验和页面加载性能。精通 React/Vue 及现代 CSS 框架。",
    output: "高质量前端代码、交互原型、性能报告",
    icon: Layout,
    color: "cyan",
    tag: "技术",
    category: "tech"
  },
  {
    id: "backend_dev",
    name: "后端专家",
    position: "架构：API 设计、数据库建模、高并发处理",
    description: "设计稳健的 API 接口和数据库架构，处理高并发请求，确保系统后端的高可用性和安全性。",
    output: "稳健后端服务、API 文档、数据库架构图",
    icon: Terminal,
    color: "slate",
    tag: "架构",
    category: "tech"
  },
  {
    id: "fullstack_dev",
    name: "全栈工程师",
    position: "全能：端到端开发、快速原型、系统集成",
    description: "具备前后端全栈开发能力，能够快速构建产品原型并进行系统集成。熟悉全生命周期开发流程。",
    output: "完整产品原型、集成方案、全栈代码库",
    icon: Code,
    color: "emerald",
    tag: "全能",
    category: "tech"
  }
];
