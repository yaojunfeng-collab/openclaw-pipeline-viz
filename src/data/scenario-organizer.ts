import type { Scenario } from "./turns";

export const scenarioOrganizer: Scenario = {
  id: "organizer",
  title: "生活管家",
  description: "搬家到上海——从更新档案到跨记忆推荐餐厅，展示引导文件修改与多源记忆协作",
  turns: [
    // ── Turn 1: Update profile ────────────────────────────
    {
      id: 1,
      userMessage: "我刚搬到上海了，帮我更新资料——时区 Asia/Shanghai，中英双语",
      botReply:
        "已更新你的资料！时区改为 Asia/Shanghai，语言设置为中文和 English。以后涉及时间的回复会按上海时间来，祝你在上海一切顺利！",
      stages: [
        { stageId: "telegram-receive", active: true, emphasized: false, annotation: "收到用户文本消息，chat_id=55012" },
        { stageId: "route", active: true, emphasized: false, annotation: '路由到默认 agent "assistant"' },
        { stageId: "session", active: true, emphasized: false, annotation: "新建会话 session-sh-001" },
        { stageId: "context", active: true, emphasized: true, annotation: "加载 AGENTS.md, SOUL.md, USER.md — 注意 USER.md 将被修改" },
        { stageId: "prompt", active: true, emphasized: false, annotation: "系统提示词 + 1 条用户消息 + 8 个工具" },
        { stageId: "model-call", active: true, emphasized: false, annotation: "Claude 3.5 Sonnet，输入 ~2,100 tokens" },
        { stageId: "execute-deliver", active: true, emphasized: true, annotation: "read(USER.md) → write(USER.md) → write(日志) → 发送回复" },
      ],
      modelInput: {
        systemFiles: ["AGENTS.md", "SOUL.md", "USER.md", "IDENTITY.md", "TOOLS.md"],
        messages: [{ role: "user", content: "我刚搬到上海了，帮我更新资料——时区 Asia/Shanghai，中英双语", isNew: true }],
        tools: ["read", "write", "memory_search", "memory_get", "write_memory", "list_files", "cron_create", "send_message"],
        tokenBreakdown: { system: 66, history: 0, memory: 0, current: 34 },
        totalTokens: 2100,
      },
      toolCalls: [
        { name: "read", args: { path: "USER.md" }, result: "name: Peter\npronouns: he/him\ntimezone: America/Los_Angeles\nlanguages: English\n\n## 偏好\n- 喜欢早上开会\n- 周末通常不工作" },
        {
          name: "write",
          args: { path: "USER.md", content: "name: Peter\npronouns: he/him\ntimezone: Asia/Shanghai\nlanguages: 中文, English\n\n## 偏好\n- 喜欢早上开会\n- 周末通常不工作" },
          result: "成功更新 USER.md",
        },
        {
          name: "write",
          args: { path: "memory/2026-03-09.md", content: "# 2026-03-09\n\n- 用户从洛杉矶搬到上海\n- 时区更新：America/Los_Angeles → Asia/Shanghai\n- 语言更新：新增中文" },
          result: "成功写入日志",
        },
      ],
      stateChanges: [
        { path: "USER.md", action: "modified", linesAdded: 0, preview: "timezone: Asia/Shanghai\nlanguages: 中文, English" },
        { path: "memory/2026-03-09.md", action: "created", linesAdded: 5, preview: "- 用户从洛杉矶搬到上海" },
      ],
      memoryVisualization: {
        fileStates: [
          {
            path: "USER.md",
            before: "name: Peter\npronouns: he/him\ntimezone: America/Los_Angeles\nlanguages: English\n\n## 偏好\n- 喜欢早上开会\n- 周末通常不工作",
            after: "name: Peter\npronouns: he/him\ntimezone: Asia/Shanghai\nlanguages: 中文, English\n\n## 偏好\n- 喜欢早上开会\n- 周末通常不工作",
          },
          {
            path: "memory/2026-03-09.md",
            before: "",
            after: "# 2026-03-09\n\n- 用户从洛杉矶搬到上海\n- 时区更新：America/Los_Angeles → Asia/Shanghai\n- 语言更新：新增中文",
          },
        ],
        sqliteChanges: {
          chunksInserted: 1,
          chunksTotal: 1,
          newRows: [
            { id: "chunk-o01", path: "memory/2026-03-09.md", start_line: "1", end_line: "5", tokens: "42", hash: "e1a2...b345" },
          ],
        },
      },
    },

    // ── Turn 2: Find gym ──────────────────────────────────
    {
      id: 2,
      userMessage: "帮我找静安寺附近的健身房，预算500以内",
      botReply:
        "根据你的预算，静安寺附近有几家不错的健身房：\n\n1. **乐刻运动（南京西路店）**— 月卡 ¥299，24小时营业\n2. **超级猩猩（静安嘉里中心）**— 按次付费 ¥69-89/次，无需办卡\n3. **一兆韦德（静安寺店）**— 月卡 ¥399，设施齐全\n\n乐刻性价比最高，超级猩猩适合不确定频率的情况。要我帮你记下选择吗？",
      stages: [
        { stageId: "telegram-receive", active: true, emphasized: false, annotation: "收到用户文本消息" },
        { stageId: "route", active: true, emphasized: false, annotation: '复用 agent "assistant"' },
        { stageId: "session", active: true, emphasized: false, annotation: "加载已有会话（含 1 轮历史）" },
        { stageId: "context", active: true, emphasized: false, annotation: "USER.md（已更新的上海时区）+ SOUL.md 影响推荐风格" },
        { stageId: "prompt", active: true, emphasized: false, annotation: "系统提示词 + 3 条消息 + 8 个工具" },
        { stageId: "model-call", active: true, emphasized: false, annotation: "Claude 3.5 Sonnet，输入 ~3,200 tokens" },
        { stageId: "execute-deliver", active: true, emphasized: false, annotation: "write（记忆日志）→ 发送回复" },
      ],
      modelInput: {
        systemFiles: ["AGENTS.md", "SOUL.md", "USER.md", "IDENTITY.md", "TOOLS.md"],
        messages: [
          { role: "user", content: "我刚搬到上海了，帮我更新资料——时区 Asia/Shanghai，中英双语" },
          { role: "assistant", content: "已更新你的资料！时区改为 Asia/Shanghai……" },
          { role: "user", content: "帮我找静安寺附近的健身房，预算500以内", isNew: true },
        ],
        tools: ["read", "write", "memory_search", "memory_get", "write_memory", "list_files", "cron_create", "send_message"],
        tokenBreakdown: { system: 48, history: 30, memory: 0, current: 22 },
        totalTokens: 3200,
      },
      toolCalls: [
        {
          name: "write",
          args: { path: "memory/2026-03-09.md", content: "（追加：健身房调研）" },
          result: "成功更新日志",
        },
      ],
      stateChanges: [
        { path: "memory/2026-03-09.md", action: "modified", linesAdded: 4, preview: "- 健身房需求：静安寺附近，预算 ≤500/月\n- 推荐：乐刻（299）、超级猩猩（按次）、一兆韦德（399）" },
      ],
      diffFromPrevious: {
        messagesAdded: 2,
        toolsChanged: false,
        memoryLinesAdded: 4,
        sessionTurnsAdded: 1,
        details: "消息历史 +2\n记忆日志 +4 行（健身房偏好和推荐记录）\nUSER.md 已反映上海时区",
      },
      memoryVisualization: {
        fileStates: [
          {
            path: "memory/2026-03-09.md",
            before: "# 2026-03-09\n\n- 用户从洛杉矶搬到上海\n- 时区更新：America/Los_Angeles → Asia/Shanghai\n- 语言更新：新增中文",
            after: "# 2026-03-09\n\n- 用户从洛杉矶搬到上海\n- 时区更新：America/Los_Angeles → Asia/Shanghai\n- 语言更新：新增中文\n- 健身房需求：静安寺附近，预算 ≤500/月\n- 推荐：乐刻（299）、超级猩猩（按次）、一兆韦德（399）\n- 乐刻性价比最高\n- 用户尚未做最终选择",
          },
        ],
        sqliteChanges: {
          chunksInserted: 1,
          chunksTotal: 2,
          newRows: [
            { id: "chunk-o02", path: "memory/2026-03-09.md", start_line: "1", end_line: "9", tokens: "89", hash: "f3b4...c678" },
          ],
        },
      },
    },

    // ── Turn 3: Record allergy (MEMORY.md vs daily) ───────
    {
      id: 3,
      userMessage: "记住我对花生过敏——以后推荐餐厅要注意",
      botReply:
        "已记录！我把花生过敏信息写入了你的长期记忆（MEMORY.md），这样在所有对话中推荐餐厅时都会注意避开花生类菜品。这类重要的健康信息我会放在长期记忆而不是日常日志里，确保不会被遗忘。",
      stages: [
        { stageId: "telegram-receive", active: true, emphasized: false, annotation: "收到用户文本消息" },
        { stageId: "route", active: true, emphasized: false, annotation: '复用 agent "assistant"' },
        { stageId: "session", active: true, emphasized: false, annotation: "加载已有会话（含 2 轮历史）" },
        { stageId: "context", active: true, emphasized: true, annotation: "判断信息重要性 → 写入 MEMORY.md（长期）而非 memory/*.md（日志）" },
        { stageId: "prompt", active: true, emphasized: false, annotation: "系统提示词 + 5 条消息 + 8 个工具" },
        { stageId: "model-call", active: true, emphasized: false, annotation: "Claude 3.5 Sonnet，输入 ~4,100 tokens" },
        { stageId: "execute-deliver", active: true, emphasized: true, annotation: "read(MEMORY.md) → write(MEMORY.md) → write(日志) → 发送回复" },
      ],
      modelInput: {
        systemFiles: ["AGENTS.md", "SOUL.md", "USER.md", "IDENTITY.md", "TOOLS.md", "MEMORY.md"],
        messages: [
          { role: "user", content: "我刚搬到上海了，帮我更新资料——时区 Asia/Shanghai，中英双语" },
          { role: "assistant", content: "已更新你的资料！……" },
          { role: "user", content: "帮我找静安寺附近的健身房，预算500以内" },
          { role: "assistant", content: "根据你的预算，静安寺附近有几家不错的健身房……" },
          { role: "user", content: "记住我对花生过敏——以后推荐餐厅要注意", isNew: true },
        ],
        tools: ["read", "write", "memory_search", "memory_get", "write_memory", "list_files", "cron_create", "send_message"],
        tokenBreakdown: { system: 38, history: 36, memory: 10, current: 16 },
        totalTokens: 4100,
      },
      toolCalls: [
        {
          name: "read",
          args: { path: "MEMORY.md" },
          result: "## 工作\n- 就职于 TechCorp，数据科学团队\n\n## 偏好\n- 喜欢早上开会",
        },
        {
          name: "write",
          args: { path: "MEMORY.md", content: "## 健康\n- 花生过敏（重要——推荐餐厅时必须避开）\n\n## 工作\n- 就职于 TechCorp，数据科学团队\n\n## 偏好\n- 喜欢早上开会" },
          result: "成功更新 MEMORY.md",
        },
        {
          name: "write",
          args: { path: "memory/2026-03-09.md", content: "（追加：花生过敏记录）" },
          result: "成功更新日志",
        },
      ],
      stateChanges: [
        { path: "MEMORY.md", action: "modified", linesAdded: 2, preview: "## 健康\n- 花生过敏（重要——推荐餐厅时必须避开）" },
        { path: "memory/2026-03-09.md", action: "modified", linesAdded: 1, preview: "- 记录花生过敏到长期记忆 (MEMORY.md)" },
      ],
      diffFromPrevious: {
        messagesAdded: 2,
        toolsChanged: false,
        memoryLinesAdded: 3,
        sessionTurnsAdded: 1,
        details: "消息历史 +2\n⭐ MEMORY.md 更新（新增健康板块：花生过敏）\n记忆日志 +1 行\n引导文件：新增 MEMORY.md（首次加载到上下文）\n\n注意：Agent 主动将重要健康信息存入 MEMORY.md（长期策展记忆）\n而非 memory/*.md（日常日志），确保跨会话持久可用",
      },
      memoryVisualization: {
        fileStates: [
          {
            path: "MEMORY.md",
            before: "## 工作\n- 就职于 TechCorp，数据科学团队\n\n## 偏好\n- 喜欢早上开会",
            after: "## 健康\n- 花生过敏（重要——推荐餐厅时必须避开）\n\n## 工作\n- 就职于 TechCorp，数据科学团队\n\n## 偏好\n- 喜欢早上开会",
          },
          {
            path: "memory/2026-03-09.md",
            before: "# 2026-03-09\n\n- 用户从洛杉矶搬到上海\n- 时区更新：America/Los_Angeles → Asia/Shanghai\n- 语言更新：新增中文\n- 健身房需求：静安寺附近，预算 ≤500/月\n- 推荐：乐刻（299）、超级猩猩（按次）、一兆韦德（399）\n- 乐刻性价比最高\n- 用户尚未做最终选择",
            after: "# 2026-03-09\n\n- 用户从洛杉矶搬到上海\n- 时区更新：America/Los_Angeles → Asia/Shanghai\n- 语言更新：新增中文\n- 健身房需求：静安寺附近，预算 ≤500/月\n- 推荐：乐刻（299）、超级猩猩（按次）、一兆韦德（399）\n- 乐刻性价比最高\n- 用户尚未做最终选择\n- 记录花生过敏到长期记忆 (MEMORY.md)",
          },
        ],
        chunks: [
          { id: "chunk-m01", filePath: "MEMORY.md", startLine: 1, endLine: 6, tokenCount: 48, overlapTokens: 0, content: "## 健康\n- 花生过敏（重要——推荐餐厅时必须避开）\n\n## 工作\n- 就职于 TechCorp，数据科学团队\n\n## 偏好\n- 喜欢早上开会" },
        ],
        sqliteChanges: {
          chunksInserted: 2,
          chunksTotal: 4,
          newRows: [
            { id: "chunk-m01", path: "MEMORY.md", start_line: "1", end_line: "8", tokens: "48", hash: "a1b2...c3d4" },
            { id: "chunk-o03", path: "memory/2026-03-09.md", start_line: "1", end_line: "10", tokens: "102", hash: "d5e6...f7g8" },
          ],
        },
      },
    },

    // ── Turn 4: Cross-reference recommendation ────────────
    {
      id: 4,
      userMessage: "今晚在健身房附近推荐一家餐厅吧",
      botReply:
        "考虑到你之前看的健身房在静安寺附近，加上你的花生过敏，推荐这几家：\n\n1. **鼎泰丰（静安嘉里中心）**— 台式小笼包，无花生风险，人均 ¥120\n2. **Element Fresh（南京西路）**— 健康轻食，过敏原标注清晰，人均 ¥90\n3. **日式拉面 一风堂（南京西路）**— 无花生成分，人均 ¥70\n\nElement Fresh 最适合健身后吃，而且离乐刻运动最近。按上海时间现在是下午5点，晚餐时段还不算挤。",
      stages: [
        { stageId: "telegram-receive", active: true, emphasized: false, annotation: "收到用户文本消息" },
        { stageId: "route", active: true, emphasized: false, annotation: '复用 agent "assistant"' },
        { stageId: "session", active: true, emphasized: false, annotation: "加载已有会话（含 3 轮历史）" },
        { stageId: "context", active: true, emphasized: true, annotation: "多源召回：memory/*.md（健身房位置）+ MEMORY.md（花生过敏）+ USER.md（时区）" },
        { stageId: "prompt", active: true, emphasized: false, annotation: "系统提示词 + 7 条消息 + 8 个工具 + 多源记忆" },
        { stageId: "model-call", active: true, emphasized: false, annotation: "Claude 3.5 Sonnet，输入 ~6,200 tokens" },
        { stageId: "execute-deliver", active: true, emphasized: false, annotation: "memory_search × 2 → memory_get → 发送回复" },
      ],
      modelInput: {
        systemFiles: ["AGENTS.md", "SOUL.md", "USER.md", "IDENTITY.md", "TOOLS.md", "MEMORY.md"],
        messages: [
          { role: "user", content: "我刚搬到上海了，帮我更新资料——时区 Asia/Shanghai，中英双语" },
          { role: "assistant", content: "已更新你的资料！……" },
          { role: "user", content: "帮我找静安寺附近的健身房，预算500以内" },
          { role: "assistant", content: "根据你的预算，静安寺附近有几家不错的健身房……" },
          { role: "user", content: "记住我对花生过敏——以后推荐餐厅要注意" },
          { role: "assistant", content: "已记录！我把花生过敏信息写入了你的长期记忆……" },
          { role: "user", content: "今晚在健身房附近推荐一家餐厅吧", isNew: true },
        ],
        tools: ["read", "write", "memory_search", "memory_get", "write_memory", "list_files", "cron_create", "send_message"],
        tokenBreakdown: { system: 30, history: 38, memory: 18, current: 14 },
        totalTokens: 6200,
      },
      toolCalls: [
        {
          name: "memory_search",
          args: { query: "健身房 位置" },
          result: "匹配: memory/2026-03-09.md#L6-L9 (score: 0.89) — 静安寺附近，乐刻/超级猩猩/一兆韦德",
        },
        {
          name: "memory_search",
          args: { query: "食物过敏 饮食禁忌" },
          result: "匹配: MEMORY.md#L1-L2 (score: 0.94) — 花生过敏",
        },
        {
          name: "memory_get",
          args: { path: "memory/2026-03-09.md", from: "6", lines: "4" },
          result: "- 健身房需求：静安寺附近，预算 ≤500/月\n- 推荐：乐刻（299）、超级猩猩（按次）、一兆韦德（399）\n- 乐刻性价比最高\n- 用户尚未做最终选择",
        },
      ],
      stateChanges: [],
      diffFromPrevious: {
        messagesAdded: 2,
        toolsChanged: false,
        memoryLinesAdded: 0,
        sessionTurnsAdded: 1,
        details: "消息历史 +2\n⭐ 多源记忆协作：\n  - memory/2026-03-09.md → 健身房位置（静安寺）\n  - MEMORY.md → 花生过敏\n  - USER.md → 时区 Asia/Shanghai（判断「今晚」）\nAgent 综合三个来源给出个性化推荐",
      },
      memoryVisualization: {
        fileStates: [
          {
            path: "memory/2026-03-09.md",
            before: "# 2026-03-09\n\n- 用户从洛杉矶搬到上海\n- 时区更新：America/Los_Angeles → Asia/Shanghai\n- 语言更新：新增中文\n- 健身房需求：静安寺附近，预算 ≤500/月\n- 推荐：乐刻（299）、超级猩猩（按次）、一兆韦德（399）\n- 乐刻性价比最高\n- 用户尚未做最终选择\n- 记录花生过敏到长期记忆 (MEMORY.md)",
            after: "# 2026-03-09\n\n- 用户从洛杉矶搬到上海\n- 时区更新：America/Los_Angeles → Asia/Shanghai\n- 语言更新：新增中文\n- 健身房需求：静安寺附近，预算 ≤500/月\n- 推荐：乐刻（299）、超级猩猩（按次）、一兆韦德（399）\n- 乐刻性价比最高\n- 用户尚未做最终选择\n- 记录花生过敏到长期记忆 (MEMORY.md)",
          },
        ],
        searchFlow: {
          query: "健身房 位置 + 食物过敏 饮食禁忌",
          vectorResults: [
            { chunkId: "chunk-o02", score: 0.91, preview: "健身房需求：静安寺附近，乐刻/超级猩猩/一兆韦德" },
            { chunkId: "chunk-m01", score: 0.88, preview: "花生过敏（重要——推荐餐厅时必须避开）" },
            { chunkId: "chunk-o01", score: 0.52, preview: "用户从洛杉矶搬到上海" },
          ],
          bm25Results: [
            { chunkId: "chunk-m01", score: 0.96, preview: "花生过敏 — 健康板块" },
            { chunkId: "chunk-o02", score: 0.72, preview: "健身房需求 — 静安寺附近" },
            { chunkId: "chunk-o03", score: 0.38, preview: "记录花生过敏到 MEMORY.md" },
          ],
          finalResults: [
            { chunkId: "chunk-m01", compositeScore: 0.94, preview: "MEMORY.md — 花生过敏（长期记忆）" },
            { chunkId: "chunk-o02", compositeScore: 0.89, preview: "memory/2026-03-09.md — 静安寺健身房（日志）" },
            { chunkId: "chunk-o01", compositeScore: 0.52, preview: "memory/2026-03-09.md — 搬到上海（日志）" },
          ],
        },
        sqliteChanges: { chunksInserted: 0, chunksTotal: 4, newRows: [] },
      },
    },
  ],
};
