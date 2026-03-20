import { ImageGenerationAgent } from './ImageGenerationAgent';
import { VideoGenerationAgent } from './VideoGenerationAgent';
import { CreativeMaterialAgent } from './CreativeMaterialAgent';
import { ContentTeamAgent } from './ContentTeamAgent';
import { DramaTeamAgent } from './DramaTeamAgent';
import { BaseAgent } from './BaseAgent';

export class AgentManager {
  private static instance: AgentManager;
  private agents: Map<string, BaseAgent> = new Map();

  private constructor() {
    this.registerAgent(new ImageGenerationAgent());
    this.registerAgent(new VideoGenerationAgent());
    this.registerAgent(new CreativeMaterialAgent());
    this.registerAgent(new ContentTeamAgent());
    this.registerAgent(new DramaTeamAgent());
  }

  public static getInstance(): AgentManager {
    if (!AgentManager.instance) {
      AgentManager.instance = new AgentManager();
    }
    return AgentManager.instance;
  }

  private registerAgent(agent: BaseAgent) {
    this.agents.set(agent.name, agent);
  }

  public getAgent(name: string): BaseAgent | undefined {
    return this.agents.get(name);
  }

  public getAllAgents(): BaseAgent[] {
    return Array.from(this.agents.values());
  }

  public findAgentByInput(input: string): BaseAgent | undefined {
    const lowerInput = input.toLowerCase();
    if (lowerInput.includes('生图') || lowerInput.includes('生成图片') || lowerInput.includes('画图') || lowerInput.includes('图像生成')) {
      return this.getAgent("图像生成 (Image Generation)");
    }
    if (lowerInput.includes('生视频') || lowerInput.includes('生成视频') || lowerInput.includes('视频生成')) {
      return this.getAgent("视频生成 (Video Generation)");
    }
    if (lowerInput.includes('种草') || lowerInput.includes('广告') || lowerInput.includes('素材') || lowerInput.includes('模特')) {
      return this.getAgent("创意素材生成 (Creative Material)");
    }
    if (lowerInput.includes('团队') || lowerInput.includes('内容制作') || lowerInput.includes('小红书') || lowerInput.includes('广告')) {
      return this.getAgent("AI 内容团队 (AI Content Team)");
    }
    if (lowerInput.includes('短剧') || lowerInput.includes('剧组') || lowerInput.includes('拍戏') || lowerInput.includes('编剧')) {
      return this.getAgent("AI 短剧剧组 (AI Drama Team)");
    }
    return undefined;
  }
}
