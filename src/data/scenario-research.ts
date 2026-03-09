import type { Scenario } from "./turns";

export const scenarioResearch: Scenario = {
  id: "research",
  title: "研究助手",
  description: "量子计算项目——从建立空间到回顾全貌，展示记忆增长与上下文压力",
  turns: [
    // ── Turn 1: Set up workspace ──────────────────────────
    {
      id: 1,
      userMessage: "我在研究量子计算在药物发现中的应用，帮我建一个项目空间",
      botReply:
        "好的！我已经为你创建了项目空间，建立了初始的项目笔记文件，并在记忆中记录了项目启动信息。你可以开始往里面添加研究资料了。",
      stages: [
        { stageId: "telegram-receive", active: true, emphasized: false, annotation: "收到用户文本消息，chat_id=88421" },
        { stageId: "route", active: true, emphasized: false, annotation: '路由到默认 agent "assistant"' },
        { stageId: "session", active: true, emphasized: false, annotation: "新建会话 session-qc-001" },
        { stageId: "context", active: true, emphasized: false, annotation: "加载 AGENTS.md, SOUL.md, USER.md, TOOLS.md（首轮无记忆）" },
        { stageId: "prompt", active: true, emphasized: false, annotation: "系统提示词 + 1 条用户消息 + 8 个工具" },
        { stageId: "model-call", active: true, emphasized: false, annotation: "Claude 3.5 Sonnet，输入 ~2,200 tokens" },
        { stageId: "execute-deliver", active: true, emphasized: true, annotation: "调用 write（项目文件）→ write（记忆日志）→ 发送回复" },
      ],
      modelInput: {
        systemFiles: ["AGENTS.md", "SOUL.md", "USER.md", "TOOLS.md"],
        messages: [{ role: "user", content: "我在研究量子计算在药物发现中的应用，帮我建一个项目空间", isNew: true }],
        tools: ["read", "write", "memory_search", "memory_get", "write_memory", "list_files", "cron_create", "send_message"],
        tokenBreakdown: { system: 64, history: 0, memory: 0, current: 36 },
        totalTokens: 2200,
      },
      toolCalls: [
        {
          name: "write",
          args: { path: "projects/quantum-drug-discovery/README.md", content: "# 量子计算 × 药物发现\n\n## 目标\n探索量子计算在分子模拟和药物筛选中的应用\n\n## 框架候选\n（待研究）" },
          result: "成功创建 projects/quantum-drug-discovery/README.md",
        },
        {
          name: "write",
          args: { path: "memory/2026-03-09.md", content: "# 2026-03-09\n\n- 用户启动量子计算研究项目：量子计算在药物发现中的应用\n- 已创建项目目录 projects/quantum-drug-discovery/" },
          result: "成功写入 memory/2026-03-09.md",
        },
      ],
      stateChanges: [
        { path: "projects/quantum-drug-discovery/README.md", action: "created", linesAdded: 6, preview: "# 量子计算 × 药物发现\n\n## 目标\n探索量子计算在分子模拟和药物筛选中的应用" },
        { path: "memory/2026-03-09.md", action: "created", linesAdded: 4, preview: "# 2026-03-09\n\n- 用户启动量子计算研究项目" },
      ],
      memoryVisualization: {
        fileStates: [
          { path: "memory/2026-03-09.md", before: "", after: "# 2026-03-09\n\n- 用户启动量子计算研究项目：量子计算在药物发现中的应用\n- 已创建项目目录 projects/quantum-drug-discovery/" },
        ],
        sqliteChanges: {
          chunksInserted: 1,
          chunksTotal: 1,
          newRows: [
            { id: "chunk-001", path: "memory/2026-03-09.md", start_line: "1", end_line: "4", tokens: "38", hash: "a3f2...e891" },
          ],
        },
      },
    },

    // ── Turn 2: Search memory ─────────────────────────────
    {
      id: 2,
      userMessage: "搜一下我上个月看过的分子模拟框架笔记",
      botReply:
        "找到了！你上个月记录过三个框架的对比笔记：\n\n1. **Qiskit Nature** — IBM 出品，支持 VQE 和分子哈密顿量构建\n2. **PennyLane** — Xanadu 出品，支持自动微分，适合变分量子算法\n3. **Cirq** — Google 出品，偏底层，灵活但学习曲线陡\n\n你当时倾向于 PennyLane，因为它的自动微分能力和 Python 生态集成更好。",
      stages: [
        { stageId: "telegram-receive", active: true, emphasized: false, annotation: "收到用户文本消息" },
        { stageId: "route", active: true, emphasized: false, annotation: '复用 agent "assistant"' },
        { stageId: "session", active: true, emphasized: false, annotation: "加载已有会话（含 1 轮历史）" },
        { stageId: "context", active: true, emphasized: true, annotation: "memory_search 召回：匹配到 memory/2026-02-15.md（分子模拟框架）" },
        { stageId: "prompt", active: true, emphasized: false, annotation: "系统提示词 + 3 条消息 + 8 个工具 + 记忆上下文" },
        { stageId: "model-call", active: true, emphasized: false, annotation: "Claude 3.5 Sonnet，输入 ~3,600 tokens" },
        { stageId: "execute-deliver", active: true, emphasized: false, annotation: "调用 memory_search → memory_get → 发送回复" },
      ],
      modelInput: {
        systemFiles: ["AGENTS.md", "SOUL.md", "USER.md", "TOOLS.md", "MEMORY.md"],
        messages: [
          { role: "user", content: "我在研究量子计算在药物发现中的应用，帮我建一个项目空间" },
          { role: "assistant", content: "好的！我已经为你创建了项目空间……" },
          { role: "user", content: "搜一下我上个月看过的分子模拟框架笔记", isNew: true },
        ],
        tools: ["read", "write", "memory_search", "memory_get", "write_memory", "list_files", "cron_create", "send_message"],
        tokenBreakdown: { system: 42, history: 28, memory: 22, current: 8 },
        totalTokens: 3600,
      },
      toolCalls: [
        {
          name: "memory_search",
          args: { query: "分子模拟框架" },
          result: "匹配 3 条结果:\n1. memory/2026-02-15.md#L3-L18 (score: 0.91)\n2. memory/2026-02-20.md#L1-L8 (score: 0.73)\n3. memory/2026-03-09.md#L2-L3 (score: 0.45)",
        },
        {
          name: "memory_get",
          args: { path: "memory/2026-02-15.md", from: "3", lines: "16" },
          result: "## 分子模拟框架对比\n\n### Qiskit Nature (IBM)\n- 支持 VQE, QAOA\n- 分子哈密顿量构建器\n- 与 PySCF 集成良好\n\n### PennyLane (Xanadu)\n- 自动微分支持\n- 变分量子算法友好\n- Python 生态集成最好\n- 支持多种量子硬件后端\n\n### Cirq (Google)\n- 底层控制灵活\n- 学习曲线较陡",
        },
      ],
      stateChanges: [],
      diffFromPrevious: {
        messagesAdded: 2,
        toolsChanged: false,
        memoryLinesAdded: 0,
        sessionTurnsAdded: 1,
        details: "消息历史 +2（助手回复 + 用户消息）\n引导文件：新增 MEMORY.md\n记忆上下文：通过 memory_search 召回 2026-02-15 的框架对比笔记",
      },
      memoryVisualization: {
        fileStates: [
          { path: "memory/2026-03-09.md", before: "# 2026-03-09\n\n- 用户启动量子计算研究项目：量子计算在药物发现中的应用\n- 已创建项目目录 projects/quantum-drug-discovery/", after: "# 2026-03-09\n\n- 用户启动量子计算研究项目：量子计算在药物发现中的应用\n- 已创建项目目录 projects/quantum-drug-discovery/" },
        ],
        chunks: [
          { id: "chunk-201", filePath: "memory/2026-02-15.md", startLine: 1, endLine: 8, tokenCount: 156, overlapTokens: 0, content: "# 2026-02-15\n\n## 分子模拟框架对比\n\n### Qiskit Nature (IBM)\n- 支持 VQE, QAOA\n- 分子哈密顿量构建器\n- 与 PySCF 集成良好" },
          { id: "chunk-202", filePath: "memory/2026-02-15.md", startLine: 6, endLine: 14, tokenCount: 178, overlapTokens: 62, content: "- 分子哈密顿量构建器\n- 与 PySCF 集成良好\n\n### PennyLane (Xanadu)\n- 自动微分支持\n- 变分量子算法友好\n- Python 生态集成最好\n- 支持多种量子硬件后端" },
          { id: "chunk-203", filePath: "memory/2026-02-15.md", startLine: 12, endLine: 18, tokenCount: 98, overlapTokens: 55, content: "- 支持多种量子硬件后端\n\n### Cirq (Google)\n- 底层控制灵活\n- 学习曲线较陡\n\n结论：倾向 PennyLane" },
        ],
        searchFlow: {
          query: "分子模拟框架",
          vectorResults: [
            { chunkId: "chunk-202", score: 0.93, preview: "PennyLane (Xanadu) — 自动微分支持，变分量子算法友好…" },
            { chunkId: "chunk-201", score: 0.89, preview: "Qiskit Nature (IBM) — 支持 VQE, QAOA…" },
            { chunkId: "chunk-203", score: 0.82, preview: "Cirq (Google) — 底层控制灵活…" },
          ],
          bm25Results: [
            { chunkId: "chunk-201", score: 0.95, preview: "分子模拟框架对比 — Qiskit Nature (IBM)…" },
            { chunkId: "chunk-202", score: 0.78, preview: "PennyLane (Xanadu) — 变分量子算法…" },
            { chunkId: "chunk-001", score: 0.41, preview: "用户启动量子计算研究项目…" },
          ],
          finalResults: [
            { chunkId: "chunk-201", compositeScore: 0.91, preview: "分子模拟框架对比 — Qiskit, PennyLane, Cirq" },
            { chunkId: "chunk-202", compositeScore: 0.87, preview: "PennyLane — 自动微分，Python 集成最好" },
            { chunkId: "chunk-203", compositeScore: 0.73, preview: "Cirq — 底层灵活，结论：倾向 PennyLane" },
          ],
        },
        sqliteChanges: { chunksInserted: 0, chunksTotal: 6, newRows: [] },
      },
    },

    // ── Turn 3: Organize findings ─────────────────────────
    {
      id: 3,
      userMessage: "把找到的关键框架整理到项目笔记里",
      botReply:
        "已将三个框架的对比信息整理到项目笔记中。PennyLane 标记为首选方案，附注了选择理由。你可以在 projects/quantum-drug-discovery/README.md 中查看更新。",
      stages: [
        { stageId: "telegram-receive", active: true, emphasized: false, annotation: "收到用户文本消息" },
        { stageId: "route", active: true, emphasized: false, annotation: '复用 agent "assistant"' },
        { stageId: "session", active: true, emphasized: false, annotation: "加载已有会话（含 2 轮历史）" },
        { stageId: "context", active: true, emphasized: false, annotation: "召回记忆 + 读取已有项目文件" },
        { stageId: "prompt", active: true, emphasized: true, annotation: "系统提示词 + 5 条消息 + 8 个工具 + 记忆 + 文件内容" },
        { stageId: "model-call", active: true, emphasized: false, annotation: "Claude 3.5 Sonnet，输入 ~4,800 tokens" },
        { stageId: "execute-deliver", active: true, emphasized: true, annotation: "memory_get → read（现有文件）→ write（更新项目笔记）→ write（日志）" },
      ],
      modelInput: {
        systemFiles: ["AGENTS.md", "SOUL.md", "USER.md", "TOOLS.md", "MEMORY.md"],
        messages: [
          { role: "user", content: "我在研究量子计算在药物发现中的应用，帮我建一个项目空间" },
          { role: "assistant", content: "好的！我已经为你创建了项目空间……" },
          { role: "user", content: "搜一下我上个月看过的分子模拟框架笔记" },
          { role: "assistant", content: "找到了！你上个月记录过三个框架的对比笔记……" },
          { role: "user", content: "把找到的关键框架整理到项目笔记里", isNew: true },
        ],
        tools: ["read", "write", "memory_search", "memory_get", "write_memory", "list_files", "cron_create", "send_message"],
        tokenBreakdown: { system: 36, history: 34, memory: 18, current: 12 },
        totalTokens: 4800,
      },
      toolCalls: [
        { name: "memory_get", args: { path: "memory/2026-02-15.md", from: "3", lines: "16" }, result: "（框架对比全文）" },
        { name: "read", args: { path: "projects/quantum-drug-discovery/README.md" }, result: "（现有内容）" },
        {
          name: "write",
          args: { path: "projects/quantum-drug-discovery/README.md", content: "（更新后的完整内容，含框架对比）" },
          result: "成功更新项目笔记",
        },
        {
          name: "write",
          args: { path: "memory/2026-03-09.md", content: "（追加：整理了框架对比到项目笔记）" },
          result: "成功更新日志",
        },
      ],
      stateChanges: [
        { path: "projects/quantum-drug-discovery/README.md", action: "modified", linesAdded: 18, preview: "## 框架候选\n\n### 首选：PennyLane (Xanadu)\n- 自动微分支持\n- Python 生态集成最好\n- 变分量子算法友好" },
        { path: "memory/2026-03-09.md", action: "modified", linesAdded: 1, preview: "- 整理了分子模拟框架对比到项目笔记" },
      ],
      diffFromPrevious: {
        messagesAdded: 2,
        toolsChanged: false,
        memoryLinesAdded: 1,
        sessionTurnsAdded: 1,
        details: "消息历史 +2\n工具链：memory_get → read → write → write（4 步连续调用）\n记忆日志 +1 行\n项目文件更新 +18 行",
      },
      memoryVisualization: {
        fileStates: [
          {
            path: "memory/2026-03-09.md",
            before: "# 2026-03-09\n\n- 用户启动量子计算研究项目：量子计算在药物发现中的应用\n- 已创建项目目录 projects/quantum-drug-discovery/",
            after: "# 2026-03-09\n\n- 用户启动量子计算研究项目：量子计算在药物发现中的应用\n- 已创建项目目录 projects/quantum-drug-discovery/\n- 整理了分子模拟框架对比到项目笔记",
          },
        ],
        sqliteChanges: {
          chunksInserted: 1,
          chunksTotal: 7,
          newRows: [
            { id: "chunk-002", path: "memory/2026-03-09.md", start_line: "1", end_line: "5", tokens: "52", hash: "b7c1...f234" },
          ],
        },
      },
    },

    // ── Turn 4: Set up reminder ───────────────────────────
    {
      id: 4,
      userMessage: "每周一早上9点提醒我回顾研究进度",
      botReply:
        "已设置每周一早上9点的提醒。届时我会帮你回顾项目进展、检查待办事项，并提示你更新研究笔记。",
      stages: [
        { stageId: "telegram-receive", active: true, emphasized: false, annotation: "收到用户文本消息" },
        { stageId: "route", active: true, emphasized: false, annotation: '复用 agent "assistant"' },
        { stageId: "session", active: true, emphasized: false, annotation: "加载已有会话（含 3 轮历史）" },
        { stageId: "context", active: true, emphasized: false, annotation: "召回记忆 + 项目上下文" },
        { stageId: "prompt", active: true, emphasized: false, annotation: "系统提示词 + 7 条消息 + 8 个工具 + 记忆" },
        { stageId: "model-call", active: true, emphasized: false, annotation: "Claude 3.5 Sonnet，输入 ~5,800 tokens" },
        { stageId: "execute-deliver", active: true, emphasized: true, annotation: "调用 cron_create → write（HEARTBEAT.md）→ write（日志）" },
      ],
      modelInput: {
        systemFiles: ["AGENTS.md", "SOUL.md", "USER.md", "TOOLS.md", "MEMORY.md"],
        messages: [
          { role: "user", content: "我在研究量子计算在药物发现中的应用，帮我建一个项目空间" },
          { role: "assistant", content: "好的！我已经为你创建了项目空间……" },
          { role: "user", content: "搜一下我上个月看过的分子模拟框架笔记" },
          { role: "assistant", content: "找到了！你上个月记录过三个框架的对比笔记……" },
          { role: "user", content: "把找到的关键框架整理到项目笔记里" },
          { role: "assistant", content: "已将三个框架的对比信息整理到项目笔记中……" },
          { role: "user", content: "每周一早上9点提醒我回顾研究进度", isNew: true },
        ],
        tools: ["read", "write", "memory_search", "memory_get", "write_memory", "list_files", "cron_create", "send_message"],
        tokenBreakdown: { system: 32, history: 42, memory: 14, current: 12 },
        totalTokens: 5800,
      },
      toolCalls: [
        {
          name: "cron_create",
          args: { schedule: "0 9 * * 1", message: "📋 每周研究进度回顾：检查 projects/quantum-drug-discovery/ 的进展" },
          result: "已创建定时任务 cron-b2e1，每周一 09:00 触发",
        },
        {
          name: "write",
          args: { path: "HEARTBEAT.md", content: "- 每周一 9am 检查研究进度\n- 回顾 projects/quantum-drug-discovery/ 目录\n- 提示用户更新研究笔记" },
          result: "成功更新 HEARTBEAT.md",
        },
        {
          name: "write",
          args: { path: "memory/2026-03-09.md", content: "（追加）" },
          result: "成功更新日志",
        },
      ],
      stateChanges: [
        { path: ".openclaw/crons/cron-b2e1.json", action: "created", linesAdded: 4, preview: '{\n  "schedule": "0 9 * * 1",\n  "message": "每周研究进度回顾"\n}' },
        { path: "HEARTBEAT.md", action: "modified", linesAdded: 3, preview: "- 每周一 9am 检查研究进度" },
        { path: "memory/2026-03-09.md", action: "modified", linesAdded: 1 },
      ],
      diffFromPrevious: {
        messagesAdded: 2,
        toolsChanged: false,
        memoryLinesAdded: 1,
        sessionTurnsAdded: 1,
        details: "消息历史 +2\nHEARTBEAT.md 更新（新增定期任务）\nCron 任务创建\n记忆日志 +1 行",
      },
      memoryVisualization: {
        fileStates: [
          {
            path: "memory/2026-03-09.md",
            before: "# 2026-03-09\n\n- 用户启动量子计算研究项目：量子计算在药物发现中的应用\n- 已创建项目目录 projects/quantum-drug-discovery/\n- 整理了分子模拟框架对比到项目笔记",
            after: "# 2026-03-09\n\n- 用户启动量子计算研究项目：量子计算在药物发现中的应用\n- 已创建项目目录 projects/quantum-drug-discovery/\n- 整理了分子模拟框架对比到项目笔记\n- 设置每周一 9am 研究进度提醒",
          },
        ],
        sqliteChanges: {
          chunksInserted: 1,
          chunksTotal: 8,
          newRows: [
            { id: "chunk-003", path: "memory/2026-03-09.md", start_line: "1", end_line: "6", tokens: "64", hash: "c4d2...a567" },
          ],
        },
      },
    },

    // ── Turn 5: Full overview (context pressure) ──────────
    {
      id: 5,
      userMessage: "目前我的项目全貌是什么样的？",
      botReply:
        "你的量子计算药物发现研究项目全貌如下：\n\n**项目状态**: 启动阶段\n**核心方向**: 量子计算在分子模拟和药物筛选中的应用\n**首选框架**: PennyLane（Xanadu）— 自动微分 + Python 生态\n**备选**: Qiskit Nature (IBM)、Cirq (Google)\n**自动化**: 每周一 9am 进度回顾提醒\n\n**待办**:\n1. 搭建 PennyLane 开发环境（conda env \"qc-dev\"）\n2. 选择第一个药物分子做模拟实验\n3. 阅读 PennyLane-QChem 文档\n\n项目笔记和所有记忆都已整理完毕。",
      stages: [
        { stageId: "telegram-receive", active: true, emphasized: false, annotation: "收到用户文本消息" },
        { stageId: "route", active: true, emphasized: false, annotation: '复用 agent "assistant"' },
        { stageId: "session", active: true, emphasized: false, annotation: "加载已有会话（含 4 轮历史）" },
        { stageId: "context", active: true, emphasized: true, annotation: "大量上下文召回：记忆 + 项目文件 + HEARTBEAT.md" },
        { stageId: "prompt", active: true, emphasized: true, annotation: "系统提示词 + 9 条消息 + 8 个工具 + 全部记忆 — 接近上下文窗口 70%" },
        { stageId: "model-call", active: true, emphasized: false, annotation: "Claude 3.5 Sonnet，输入 ~8,400 tokens" },
        { stageId: "execute-deliver", active: true, emphasized: false, annotation: "memory_search → memory_get → read（项目文件）→ 发送回复" },
      ],
      modelInput: {
        systemFiles: ["AGENTS.md", "SOUL.md", "USER.md", "TOOLS.md", "MEMORY.md", "HEARTBEAT.md"],
        messages: [
          { role: "user", content: "我在研究量子计算在药物发现中的应用，帮我建一个项目空间" },
          { role: "assistant", content: "好的！我已经为你创建了项目空间……" },
          { role: "user", content: "搜一下我上个月看过的分子模拟框架笔记" },
          { role: "assistant", content: "找到了！你上个月记录过三个框架的对比笔记……" },
          { role: "user", content: "把找到的关键框架整理到项目笔记里" },
          { role: "assistant", content: "已将三个框架的对比信息整理到项目笔记中……" },
          { role: "user", content: "每周一早上9点提醒我回顾研究进度" },
          { role: "assistant", content: "已设置每周一早上9点的提醒……" },
          { role: "user", content: "目前我的项目全貌是什么样的？", isNew: true },
        ],
        tools: ["read", "write", "memory_search", "memory_get", "write_memory", "list_files", "cron_create", "send_message"],
        tokenBreakdown: { system: 25, history: 40, memory: 20, current: 15 },
        totalTokens: 8400,
      },
      toolCalls: [
        { name: "memory_search", args: { query: "量子计算 药物发现 项目" }, result: "匹配 4 条结果（score: 0.94, 0.88, 0.79, 0.62）" },
        { name: "memory_get", args: { path: "memory/2026-03-09.md" }, result: "（完整日志）" },
        { name: "memory_get", args: { path: "memory/2026-02-15.md", from: "3", lines: "16" }, result: "（框架对比）" },
        { name: "read", args: { path: "projects/quantum-drug-discovery/README.md" }, result: "（项目笔记全文）" },
      ],
      stateChanges: [],
      diffFromPrevious: {
        messagesAdded: 2,
        toolsChanged: false,
        memoryLinesAdded: 0,
        sessionTurnsAdded: 1,
        details: "消息历史 +2（达到 9 条，接近上下文窗口 70%）\n引导文件：新增 HEARTBEAT.md\n记忆召回：4 条结果，涵盖项目启动、框架对比\n文件读取：项目笔记 README.md\n⚠️ 上下文占用较大，后续轮次可能触发历史压缩",
      },
      memoryVisualization: {
        fileStates: [
          {
            path: "memory/2026-03-09.md",
            before: "# 2026-03-09\n\n- 用户启动量子计算研究项目：量子计算在药物发现中的应用\n- 已创建项目目录 projects/quantum-drug-discovery/\n- 整理了分子模拟框架对比到项目笔记\n- 设置每周一 9am 研究进度提醒",
            after: "# 2026-03-09\n\n- 用户启动量子计算研究项目：量子计算在药物发现中的应用\n- 已创建项目目录 projects/quantum-drug-discovery/\n- 整理了分子模拟框架对比到项目笔记\n- 设置每周一 9am 研究进度提醒",
          },
        ],
        searchFlow: {
          query: "量子计算 药物发现 项目",
          vectorResults: [
            { chunkId: "chunk-002", score: 0.95, preview: "用户启动量子计算研究项目 → 框架整理 → 进度提醒" },
            { chunkId: "chunk-201", score: 0.88, preview: "分子模拟框架对比 — Qiskit Nature" },
            { chunkId: "chunk-202", score: 0.84, preview: "PennyLane — 自动微分，Python 集成" },
          ],
          bm25Results: [
            { chunkId: "chunk-002", score: 0.92, preview: "量子计算研究项目 → 药物发现" },
            { chunkId: "chunk-001", score: 0.67, preview: "用户启动量子计算研究项目" },
            { chunkId: "chunk-202", score: 0.55, preview: "PennyLane — 变分量子算法" },
          ],
          finalResults: [
            { chunkId: "chunk-002", compositeScore: 0.94, preview: "2026-03-09 完整日志：项目启动 → 框架 → 提醒" },
            { chunkId: "chunk-201", compositeScore: 0.88, preview: "框架对比：Qiskit Nature, PennyLane, Cirq" },
            { chunkId: "chunk-202", compositeScore: 0.79, preview: "PennyLane 详情：自动微分 + Python" },
            { chunkId: "chunk-001", compositeScore: 0.62, preview: "早期日志：项目启动" },
          ],
        },
        sqliteChanges: { chunksInserted: 0, chunksTotal: 8, newRows: [] },
      },
    },
  ],
};
