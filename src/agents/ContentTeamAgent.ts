import { BaseAgent, AgentResponse } from './BaseAgent';

export interface ContentTeamRole {
  id: string;
  name: string;
  position: string;
  description: string;
  output: string;
  icon: string;
  tag: string;
}

export class ContentTeamAgent extends BaseAgent {
  name = "AI 内容团队 (AI Content Team)";
  description = "由 16 个专业角色组成的 AI 内容生产团队，涵盖电商、文案、设计、视觉、剪辑、质检、管理以及完整的 AI 短剧剧组。";
  icon = "Users";
  avatar = "https://picsum.photos/seed/team/200/200";

  public roles: ContentTeamRole[] = [
    {
      id: "intelligence",
      name: "市场情报员",
      position: "负责找信息、找爆款、找竞品",
      description: "每天自动搜：电商竞品、小红书热门话题、抖音爆款脚本。整理：竞品卖点、用户差评、热门标签、高转化标题结构。",
      output: "一份可直接用的《选题 + 卖点 + 关键词清单》",
      icon: "Search",
      tag: "电商"
    },
    {
      id: "planner",
      name: "策划编剧",
      position: "定方向、定结构、定脚本",
      description: "电商：写详情页逻辑、主图卖点结构。小红书：定人设、定笔记风格、定爆款标题模板。短广告：写 15s 口播脚本，抓眼球开头 + 结尾引导。AI 短剧：拆大纲、写分集、定角色情绪与台词。",
      output: "完整可执行脚本 / 文案框架",
      icon: "Workflow",
      tag: "文案"
    },
    {
      id: "copywriter",
      name: "文案生成师",
      position: "纯文字生产机器",
      description: "电商：标题、SKU 文案、详情页正文、促销话术。小红书：正文文案、emoji 排版、互动引导。短广告：口播稿、字幕文案。AI 短剧：角色对话、场景旁白。",
      output: "所有文字内容",
      icon: "FileText",
      tag: "文案"
    },
    {
      id: "storyboarder",
      name: "视觉指令师 (分镜师)",
      position: "把文字转成 AI 能看懂的画面提示词",
      description: "把脚本→生成分镜描述。控制：构图、光影、风格、尺寸（3:4/16:9/1:1）。",
      output: "图片 / 视频生成 Prompt",
      icon: "Layers",
      tag: "设计"
    },
    {
      id: "producer",
      name: "图像制作师",
      position: "批量出图、统一风格",
      description: "电商主图、SKU 标签图、场景图。小红书封面图、内页配图。短剧角色立绘、场景图、关键帧。保证角色 / 场景一致性，批量输出。",
      output: "批量图片输出",
      icon: "ImageIcon",
      tag: "视觉"
    },
    {
      id: "editor",
      name: "视频剪辑师",
      position: "把图片 + 音频拼成成片",
      description: "导入分镜图 → 自动排序。加转场、字幕、背景音乐。AI 配音、口播对齐。",
      output: "15s 广告、AI 短剧成片",
      icon: "Video",
      tag: "剪辑"
    },
    {
      id: "reviewer",
      name: "审核优化师",
      position: "质检、改 bug、提升效果",
      description: "检查文案是否违规、夸张、不通顺。检查画面是否崩脸、穿模、风格混乱。优化标题点击率、脚本节奏。",
      output: "最终可发布版本",
      icon: "Activity",
      tag: "质检"
    },
    {
      id: "manager",
      name: "任务管理员 (总调度)",
      position: "整个团队的包工头",
      description: "接收你的需求：“做 3 条小红书”“做 1 集 AI 剧”。自动派单：情报员→策划→文案→视觉→图像→视频→审核。统一收纳所有成果：图片、视频、脚本、文案。",
      output: "统一调度与成果汇总",
      icon: "Cpu",
      tag: "管理"
    },
    // AI 短剧剧组
    {
      id: "drama_writer",
      name: "短剧编剧",
      position: "灵魂核心：写故事、定反转",
      description: "写故事大纲、人物设定、分集剧情。写完整对话、情绪、反转点。控制节奏：爽点密集、每集留钩子。",
      output: "完整短剧剧本与分集大纲",
      icon: "FileText",
      tag: "AI剧"
    },
    {
      id: "drama_storyboard",
      name: "镜头设计师",
      position: "视觉导演：拆解分镜、定运镜",
      description: "把剧本拆成一幕一幕镜头。写清楚：景别、角度、运镜、画面氛围。输出可直接给 AI 画图的描述。",
      output: "专业分镜脚本与 AI 提示词",
      icon: "Layers",
      tag: "影视"
    },
    {
      id: "drama_character",
      name: "角色设计师",
      position: "形象统筹：定长相、保一致",
      description: "统一设定：男主 / 女主 / 反派长相、发型、服装。固定角色特征，保证全程不崩、不换脸。输出角色通用提示词。",
      output: "角色模型设定集与 Lora 提示词",
      icon: "User",
      tag: "动漫"
    },
    {
      id: "drama_scene",
      name: "场景美术师",
      position: "环境构建：定风格、控连贯",
      description: "设计：室内、街道、古风、现代、玄幻等场景。统一色调、画风、画质。保证场景连贯不穿帮。",
      output: "场景概念图与环境提示词",
      icon: "Globe",
      tag: "美术"
    },
    {
      id: "drama_visual",
      name: "画面生成师",
      position: "光影魔术师：批量出图、控画质",
      description: "用分镜 + 角色 + 场景，批量生成每一帧画面。控制画质、比例、连贯性。输出系列剧情图。",
      output: "全集高清剧情画面帧",
      icon: "ImageIcon",
      tag: "视觉"
    },
    {
      id: "drama_voice",
      name: "AI 配音师",
      position: "声优统筹：配音色、控情绪",
      description: "给角色匹配音色：御姐、少年、霸总、萝莉等。控制情绪、语速、停顿。生成干音音频。",
      output: "多角色对白音频文件",
      icon: "MessageCircle",
      tag: "配音"
    },
    {
      id: "drama_editor",
      name: "短剧剪辑师",
      position: "后期总监：合视听、加特效",
      description: "把图片 + 配音 + BGM 合成视频。加转场、字幕、特效。输出成片：竖屏短剧。",
      output: "4K 高清竖屏短剧成片",
      icon: "Video",
      tag: "剪辑"
    },
    {
      id: "drama_producer",
      name: "短剧监制",
      position: "质量把控：审三观、定生死",
      description: "审核剧情是否违规、三观是否正常。检查画面崩不崩、配音贴不贴脸。决定过不过审、要不要重制。",
      output: "质检报告与最终发布确认",
      icon: "CheckCircle2",
      tag: "审核"
    }
  ];

  async execute(input: string): Promise<AgentResponse> {
    const lowerInput = input.toLowerCase();
    
    if (lowerInput.includes('短剧') || lowerInput.includes('剧组') || lowerInput.includes('拍戏')) {
      return {
        success: true,
        message: `我已经为您启动了「AI 短剧剧组」。作为您的「监制」，我将调度 8 个专业岗位为您打造爆款短剧。`,
        data: {
          type: 'content_team',
          workflow: [
            "正在派单给 [短剧编剧] 创作剧本与分集大纲...",
            "正在派单给 [镜头设计师] 拆解分镜与运镜指令...",
            "正在派单给 [角色设计师] 统一角色形象与提示词...",
            "正在派单给 [场景美术师] 构建环境氛围与色调...",
            "正在派单给 [画面生成师] 批量生成剧情画面...",
            "正在派单给 [AI 配音师] 匹配角色音色与对白...",
            "正在派单给 [短剧剪辑师] 合成视频、字幕与特效...",
            "监制正在进行最后的质量审核与过审确认...",
            "短剧成片已就绪，正在导出高清版本"
          ]
        }
      };
    }

    if (lowerInput.includes('团队') || lowerInput.includes('内容') || lowerInput.includes('小红书') || lowerInput.includes('广告')) {
      return {
        success: true,
        message: `我已经为您启动了 AI 内容团队。作为您的「任务管理员」，我将根据您的需求 "${input}" 自动调度 8 个专业角色进行协同工作。`,
        data: {
          type: 'content_team',
          workflow: [
            "正在派单给 [市场情报员] 搜集竞品与热点...",
            "正在派单给 [策划编剧] 制定脚本结构...",
            "正在派单给 [文案生成师] 编写正文与标题...",
            "正在派单给 [视觉指令师] 生成绘图 Prompt...",
            "正在派单给 [图像制作师] 批量生成素材...",
            "正在派单给 [视频剪辑师] 合成最终成片...",
            "正在派单给 [审核优化师] 进行质量检查...",
            "任务已完成，正在汇总成果"
          ]
        }
      };
    }

    return {
      success: true,
      message: "您可以告诉我您想制作的内容类型（如：做 3 条小红书、做 1 集 AI 剧），我将带领我的 AI 内容团队为您高效完成。"
    };
  }
}
