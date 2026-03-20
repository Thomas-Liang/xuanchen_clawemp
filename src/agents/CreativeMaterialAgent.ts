import { BaseAgent, AgentResponse } from './BaseAgent';

export class CreativeMaterialAgent extends BaseAgent {
  name = "创意素材生成 (Creative Material)";
  description = "专门用于生成种草、广告和货架素材的 AI 助手。支持模特、场景、构图和比例的精细化控制。";
  icon = "Sparkles";
  avatar = "https://picsum.photos/seed/creative/200/200";

  async execute(input: string): Promise<AgentResponse> {
    const lowerInput = input.toLowerCase();
    
    if (lowerInput.includes('种草') || lowerInput.includes('广告') || lowerInput.includes('素材') || lowerInput.includes('模特')) {
      return {
        success: true,
        message: "我已经为您准备好了创意素材生成工具。您可以直接在「工作室」标签页中配置模特、场景和构图，一键生成高质量的营销素材。",
        data: {
          type: 'creative_studio',
          actions: [
            "正在加载模特库...",
            "正在初始化场景渲染引擎...",
            "正在配置构图算法...",
            "创意工作室已就绪"
          ]
        }
      };
    }

    return {
      success: true,
      message: "您可以告诉我您想生成的素材类型（如：种草素材、广告素材），或者直接进入「工作室」进行精细化配置。"
    };
  }
}
