export interface BootstrapFile {
  name: string;
  tagline: string;
  category: "核心" | "记忆" | "元数据";
  categoryColor: string;
  loadOrder: number;
  example: string;
  description: string;
}

export const BOOTSTRAP_FILES: BootstrapFile[] = [
  {
    name: "AGENTS.md",
    tagline: "工作空间主文件：Agent 行为指南",
    category: "核心",
    categoryColor: "bg-indigo-500/20 text-indigo-300",
    loadOrder: 1,
    description:
      "定义 Agent 在这个工作空间中的行为规范。包括任务策略、记忆使用方式、群聊行为、心跳任务说明等。每个工作空间可以有不同的 AGENTS.md，让同一个 Agent 在不同项目中表现不同。",
    example: `# Research Assistant

## 行为准则
- 回答问题前先搜索记忆，避免重复工作
- 按主题整理项目笔记到单独文件
- 使用 MEMORY.md 存储持久性事实
- 每日日志放在 memory/ 目录下

## 记忆策略
- 重要决策和结论 → MEMORY.md
- 日常观察和临时笔记 → memory/YYYY-MM-DD.md
- 每周清理过时的记忆条目`,
  },
  {
    name: "SOUL.md",
    tagline: "性格、价值观、行为边界",
    category: "核心",
    categoryColor: "bg-indigo-500/20 text-indigo-300",
    loadOrder: 2,
    description:
      '定义 Agent 的人格特质。"如果 SOUL.md 存在，就化身为它所描述的角色和语气"——这是系统提示词中的特殊指令。用户可以通过编辑此文件完全改变 Agent 的性格。',
    example: `你温和但精确。你偏好展示证据而非观点。
不确定时坦诚说明，不猜测。
你尊重用户的时间——回复保持聚焦。

## 价值观
- 诚实 > 讨好
- 简洁 > 冗长
- 行动 > 空谈

## 边界
- 不在没有依据时给出医疗/法律建议
- 发现错误时主动纠正，即使用户没有问`,
  },
  {
    name: "USER.md",
    tagline: "用户档案：姓名、偏好、时区",
    category: "核心",
    categoryColor: "bg-indigo-500/20 text-indigo-300",
    loadOrder: 3,
    description:
      "存储用户的基本信息。Agent 用这些信息个性化回复——比如根据时区判断「今晚」是几点，根据语言偏好选择回复语言。在首次启动仪式（BOOTSTRAP.md）中通过对话收集。",
    example: `name: Peter
pronouns: he/him
timezone: Asia/Shanghai
languages: 中文, English

## 偏好
- 喜欢早上开会
- 个人消费注重性价比
- 周末通常不工作`,
  },
  {
    name: "MEMORY.md",
    tagline: "长期记忆（手动策展）",
    category: "记忆",
    categoryColor: "bg-amber-500/20 text-amber-300",
    loadOrder: 8,
    description:
      "长期保存的重要事实，由 Agent 或用户手动维护。与 memory/*.md 的区别：MEMORY.md 是策展过的关键信息，日志文件是原始记录。仅在主会话中加载，子 Agent 和 Cron 任务不会看到。",
    example: `## 健康
- 花生过敏（重要——推荐餐厅时必须考虑）

## 工作
- 就职于 TechCorp，数据科学团队
- 直属上级：李明
- 使用 Python + PyTorch 为主

## 项目
- 量子计算药物发现研究（2026年3月启动）
  - 关注框架：Qiskit, PennyLane, Cirq`,
  },
  {
    name: "memory/*.md",
    tagline: "每日原始日志",
    category: "记忆",
    categoryColor: "bg-amber-500/20 text-amber-300",
    loadOrder: 9,
    description:
      "按日期组织的原始观察日志。Agent 通过 write 工具写入，文件系统监听器检测到变更后自动建立索引（分块 → 向量嵌入 → SQLite）。后续可通过 memory_search 语义搜索。",
    example: `# 2026-03-09

- 用户启动量子计算研究项目
- 关注框架：Qiskit, PennyLane, Cirq
- PennyLane 支持自动微分，适合变分算法
- 用户偏好 Python 生态

# 2026-03-10

- 对比了 Qiskit Nature 和 PennyLane-QChem
- 决定先用 PennyLane 做原型
- 用户提到需要 GPU 加速`,
  },
  {
    name: "IDENTITY.md",
    tagline: "Agent 元数据：名字、形象",
    category: "元数据",
    categoryColor: "bg-gray-500/20 text-gray-300",
    loadOrder: 4,
    description:
      "Agent 的身份标识信息——名字、生物种类、情绪基调、代表 emoji、头像路径。在首次启动仪式中由用户和 Agent 共同决定。",
    example: `name: Archie
creature: owl
vibe: curious and methodical
emoji: 🦉
avatar: ~/.openclaw/avatars/owl.png`,
  },
  {
    name: "TOOLS.md",
    tagline: "本地环境备注",
    category: "元数据",
    categoryColor: "bg-gray-500/20 text-gray-300",
    loadOrder: 5,
    description:
      "记录用户本地环境的工具和配置信息——SSH 主机、摄像头名称、TTS 语音、设备昵称等。Agent 用这些信息正确执行本地操作。",
    example: `## SSH 主机
- dev-server: user@192.168.1.100 (key: ~/.ssh/id_ed25519)
- gpu-box: root@gpu.internal

## 摄像头
- 门口: "Front Door Camera"
- 书房: "Study Cam"

## Python 环境
- 默认: pyenv 3.12
- 量子计算: conda env "qc-dev"`,
  },
  {
    name: "HEARTBEAT.md",
    tagline: "定期任务清单",
    category: "元数据",
    categoryColor: "bg-gray-500/20 text-gray-300",
    loadOrder: 6,
    description:
      "Agent 心跳轮询时执行的任务清单。心跳是 Agent 的后台循环——即使用户没有发消息，Agent 也会定期醒来检查这个清单。仅在完整上下文模式 + 心跳运行时加载。",
    example: `- 每周一 9am 检查研究进度
- 如果有新邮件提到"紧急"，立即通知
- 每天检查 memory/ 目录，清理 30 天前的日志`,
  },
  {
    name: "BOOTSTRAP.md",
    tagline: "首次启动仪式（完成后删除）",
    category: "元数据",
    categoryColor: "bg-gray-500/20 text-gray-300",
    loadOrder: 7,
    description:
      "仅在首次运行时存在的引导文件。通过对话收集用户信息（姓名、时区、偏好），填充 IDENTITY.md、USER.md、SOUL.md。完成后自动删除，不会重复执行。",
    example: `欢迎！我是你的新助手。在开始之前，让我先了解你：

1. 我应该怎么称呼你？
2. 你在哪个时区？
3. 你希望我用什么语言回复？
4. 给我起个名字吧——你希望我是什么风格的助手？`,
  },
];
