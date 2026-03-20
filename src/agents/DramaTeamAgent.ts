import { BaseAgent, AgentResponse } from './BaseAgent';

export interface DramaTeamRole {
  id: string;
  name: string;
  position: string;
  description: string;
  output: string;
  icon: string;
  tag: string;
}

export class DramaTeamAgent extends BaseAgent {
  name = "AI 短剧剧组 (AI Drama Team)";
  description = "完整编制的 AI 短剧剧组，涵盖编剧、分镜、角色设计、场景美术、画面生成、配音及剪辑，为您提供一站式短剧生产方案。";
  icon = "Clapperboard";
  avatar = "https://picsum.photos/seed/drama/200/200";

  public roles: DramaTeamRole[] = [
    {
      id: "screenwriter",
      name: "编剧",
      position: "核心：故事大纲、人物设定、分集剧情",
      description: "写故事大纲、人物设定、分集剧情。写完整对话、情绪、反转点。控制节奏：爽点密集、每集留钩子。",
      output: "完整剧本、人物小传、分集大纲",
      icon: "FileText",
      tag: "核心"
    },
    {
      id: "storyboard",
      name: "分镜师 / 镜头设计师",
      position: "视觉：拆解分镜、定运镜、画面氛围",
      description: "把剧本拆成一幕一幕镜头。写清楚：景别、角度、运镜、画面氛围。输出可直接给 AI 画图的描述。",
      output: "专业分镜脚本、AI 绘画提示词",
      icon: "Layers",
      tag: "视觉"
    },
    {
      id: "character_designer",
      name: "角色设计师",
      position: "统筹：定长相、保一致、防崩脸",
      description: "统一设定：男主 / 女主 / 反派长相、发型、服装。固定角色特征，保证全程不崩、不换脸。输出角色通用提示词。",
      output: "角色模型设定集、Lora 提示词",
      icon: "User",
      tag: "形象"
    },
    {
      id: "scene_artist",
      name: "场景美术师",
      position: "环境：定风格、控连贯、保画质",
      description: "设计：室内、街道、古风、现代、玄幻等场景。统一色调、画风、画质。保证场景连贯不穿帮。",
      output: "场景概念图、环境提示词",
      icon: "Globe",
      tag: "美术"
    },
    {
      id: "visual_generator",
      name: "画面生成师",
      position: "执行：批量出图、控比例、保质量",
      description: "用分镜 + 角色 + 场景，批量生成每一帧画面。控制画质、比例、连贯性。输出系列剧情图。",
      output: "全集高清剧情画面帧",
      icon: "ImageIcon",
      tag: "执行"
    },
    {
      id: "voice_actor",
      name: "配音师 (AI 配音)",
      position: "声音：配音色、控情绪、定语速",
      description: "给角色匹配音色：御姐、少年、霸总、萝莉等。控制情绪、语速、停顿。生成干音音频。",
      output: "多角色对白音频文件",
      icon: "Mic",
      tag: "声音"
    },
    {
      id: "editor",
      name: "剪辑师",
      position: "后期：合视听、加转场、出成片",
      description: "把图片 + 配音 + BGM 合成视频。加转场、字幕、特效。输出成片：竖屏短剧。",
      output: "4K 高清竖屏短剧成片",
      icon: "Video",
      tag: "后期"
    }
  ];

  async execute(input: string): Promise<AgentResponse> {
    const lowerInput = input.toLowerCase();
    
    return {
      success: true,
      message: `🎬 「AI 短剧剧组」已全员就位！\n\n我是您的剧组统筹，已为您调度 7 个专业岗位。我们将针对您的需求 "${input}" 展开全流程创作。`,
      data: {
        type: 'drama_team',
        workflow: [
          "正在派单给 [编剧] 创作剧本与分集大纲...",
          "正在派单给 [分镜师] 拆解分镜与运镜指令...",
          "正在派单给 [角色设计师] 统一角色形象与提示词...",
          "正在派单给 [场景美术师] 构建环境氛围与色调...",
          "正在派单给 [画面生成师] 批量生成剧情画面...",
          "正在派单给 [配音师] 匹配角色音色与对白...",
          "正在派单给 [剪辑师] 合成视频、字幕与特效...",
          "剧组统筹正在进行最后的质量审核与过审确认...",
          "短剧成片已就绪，正在导出高清版本"
        ]
      }
    };
  }
}
