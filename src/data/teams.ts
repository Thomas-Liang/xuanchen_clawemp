import { 
  ShoppingBag, 
  Clapperboard, 
  Code, 
  Sparkles,
  Users
} from 'lucide-react';

export interface Team {
  id: string;
  name: string;
  icon: any;
  agentIds: string[];
  description: string;
  color: string;
}

export const INITIAL_TEAMS: Team[] = [
  {
    id: "ecommerce",
    name: "电商团队",
    icon: ShoppingBag,
    agentIds: [
      "ecommerce_selector",
      "marketing_expert",
      "visual_designer",
      "copywriter",
      "operation_expert"
    ],
    description: "全能电商运营编制，覆盖选品、营销、设计、文案、运营全流程。",
    color: "blue"
  },
  {
    id: "drama",
    name: "AI 短剧剧组",
    icon: Clapperboard,
    agentIds: [
      "drama_writer",
      "drama_storyboard",
      "drama_character",
      "drama_scene",
      "drama_visual",
      "drama_voice",
      "drama_editor"
    ],
    description: "完整短剧制作团队，从剧本创作到后期剪辑，全自动生产爆款短剧。",
    color: "rose"
  },
  {
    id: "tech",
    name: "技术天团",
    icon: Code,
    agentIds: [
      "frontend_dev",
      "backend_dev",
      "fullstack_dev"
    ],
    description: "顶尖技术专家团队，快速构建高质量软件产品原型及生产级系统。",
    color: "emerald"
  }
];
