export interface Stage {
  id: string;
  number: number;
  name: string;
  description: string;
  sourceFile: string;
}

export const PIPELINE_STAGES: Stage[] = [
  {
    id: "telegram-receive",
    number: 1,
    name: "Telegram 接收",
    description: "Bot handler 接收到用户发来的 update",
    sourceFile: "src/telegram/bot-handlers.ts",
  },
  {
    id: "route",
    number: 2,
    name: "路由分发",
    description: "解析消息并路由到对应的 agent",
    sourceFile: "src/routing/resolve-route.ts",
  },
  {
    id: "session",
    number: 3,
    name: "加载会话",
    description: "获取或创建对话会话，加载历史消息",
    sourceFile: "src/channels/session.ts",
  },
  {
    id: "context",
    number: 4,
    name: "构建上下文",
    description: "加载引导文件（AGENTS.md 等）并召回记忆",
    sourceFile: "src/agents/bootstrap-files.ts",
  },
  {
    id: "prompt",
    number: 5,
    name: "组装提示词",
    description: "拼接系统提示词 + 消息历史 + 工具列表",
    sourceFile: "src/agents/system-prompt.ts",
  },
  {
    id: "model-call",
    number: 6,
    name: "调用模型",
    description: "向 Claude API 发起流式请求",
    sourceFile: "src/agents/pi-embedded-runner/run/attempt.ts",
  },
  {
    id: "execute-deliver",
    number: 7,
    name: "执行与回复",
    description: "运行工具调用，将最终回复发回 Telegram",
    sourceFile: "src/agents/pi-embedded-subscribe.ts",
  },
];
