import { Tutorial, Category } from './types';

export const TUTORIALS: Tutorial[] = [
  {
    id: 'prompt-101',
    title: '提示词工程入门 (Prompt Engineering)',
    description: '学习如何与AI对话，写出精准的指令，让AI成为你的超级助手。',
    category: 'Text',
    difficulty: 'Beginner',
    tools: ['ChatGPT', 'Claude', 'Kimi'],
    icon: 'MessageSquare',
    steps: [
      '了解提示词的三要素：角色、背景、任务。',
      '练习使用“结构化提示词”：定义AI的专家身份。',
      '尝试“链式思考” (Chain of Thought)：让AI一步步思考。',
      '进阶：学习如何为AI提供示例 (Few-shot Prompting)。'
    ]
  },
  {
    id: 'image-gen-midjourney',
    title: 'AI 绘画：Midjourney 入门',
    description: '通过文字生成电影级的画面，小白也能成为数字艺术家。',
    category: 'Image',
    difficulty: 'Beginner',
    tools: ['Midjourney', 'Discord'],
    icon: 'Image',
    steps: [
      '注册 Discord 并加入 Midjourney 服务器。',
      '学习基本指令 /imagine。',
      '理解参数设定：--ar (纵横比), --v (模型版本), --q (质量)。',
      '练习“提示词公式”：主体 + 细节 + 风格 + 光影 + 相机参数。'
    ]
  },
  {
    id: 'flux-lora',
    title: 'FLUX 模型与 LoRA 训练简介',
    description: '了解当前最火的开源模型 FLUX，以及如何通过私有模型定制风格。',
    category: 'Image',
    difficulty: 'Intermediate',
    tools: ['Liblib', 'Civitai', 'FLUX.1'],
    icon: 'Layers',
    steps: [
      '认识 FLUX 模型：为什么它比传统 SD 更强大。',
      '学习如何使用 Liblib 等在线平台一键出图。',
      '理解什么是 LoRA：像给AI穿上新衣服。',
      '实操：寻找合适的 LoRA 模型并组合使用。'
    ]
  },
  {
    id: 'ai-video-luma',
    title: 'AI 视频生成：从图片到动态大片',
    description: '使用 Luma 或 Kling 让你的静态图片动起来。',
    category: 'Video',
    difficulty: 'Beginner',
    tools: ['Luma Dream Machine', 'Kling AI', 'Runway'],
    icon: 'Film',
    steps: [
      '准备一张高质量的 AI 生成图或实拍图。',
      '上传图片到生成平台并输入运动指令 (End Frame)。',
      '理解“首尾帧”：精准控制运动轨迹。',
      '后期处理：配合剪映 (CapCut) 进行补帧与配音。'
    ]
  },
  {
    id: 'ai-sidehustle-xhs',
    title: 'AI 小红书副业实操',
    description: '利用 AI 工具快速制作爆款图文，打通流量变现逻辑。',
    category: 'SideHustle',
    difficulty: 'Beginner',
    tools: ['Canva', 'Kimi', 'Stable Diffusion'],
    icon: 'TrendingUp',
    steps: [
      '定位：选择适合 AI 发挥的赛道（如：插画、知识博主、家居设计）。',
      '内容：使用 Kimi 撰写爆款文案，套用“三段式”结构。',
      '视觉：批量生成风格统一的 AI 图片。',
      '运营：通过 AI 工具分析对标账号，优化发布策略。'
    ]
  },
  {
    id: 'workflow-automation',
    title: 'AI 工作流：搭建你的智能秘书',
    description: '连接多个 AI 工具，实现文档总结、邮件自动回复等自动化。',
    category: 'Workflow',
    difficulty: 'Intermediate',
    tools: ['Coze (扣子)', 'Dify', 'Zapier'],
    icon: 'Cpu',
    steps: [
      '在 Coze 搭建第一个 AI Bot。',
      '学习使用“工作流”模式：连接输入、LLM、插件、输出。',
      '配置知识库：上传你的专有文档。',
      '发布到多端：微信、飞书、甚至独立网页。'
    ]
  }
];

export const CATEGORIES: { value: Category; label: string; icon: string }[] = [
  { value: 'Text', label: '语言模型', icon: 'MessageSquareText' },
  { value: 'Image', label: 'AI 绘画', icon: 'Palette' },
  { value: 'Video', label: 'AI 视频', icon: 'Video' },
  { value: 'Workflow', label: '自动化工作流', icon: 'Workflow' },
  { value: 'SideHustle', label: 'AI 副业实战', icon: 'Rocket' }
];
