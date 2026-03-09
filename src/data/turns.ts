// ── Shared type definitions ───────────────────────────────

export interface StageAnnotation {
  stageId: string;
  active: boolean;
  emphasized: boolean;
  annotation: string;
}

export interface Message {
  role: "user" | "assistant" | "tool";
  content: string;
  isNew?: boolean;
}

export interface ToolCall {
  name: string;
  args: Record<string, string>;
  result: string;
}

export interface FileChange {
  path: string;
  action: "created" | "modified";
  linesAdded: number;
  preview?: string;
}

export interface TokenBreakdown {
  system: number;
  history: number;
  memory: number;
  current: number;
}

export interface DiffFromPrevious {
  messagesAdded: number;
  toolsChanged: boolean;
  memoryLinesAdded: number;
  sessionTurnsAdded: number;
  details: string;
}

export interface MemoryChunk {
  id: string;
  filePath: string;
  startLine: number;
  endLine: number;
  tokenCount: number;
  overlapTokens: number;
  content: string;
}

export interface ScoredChunk {
  chunkId: string;
  score?: number;
  compositeScore?: number;
  preview: string;
}

export interface MemoryVisualization {
  fileStates: Array<{
    path: string;
    before: string;
    after: string;
  }>;
  chunks?: MemoryChunk[];
  searchFlow?: {
    query: string;
    vectorResults: ScoredChunk[];
    bm25Results: ScoredChunk[];
    finalResults: ScoredChunk[];
  };
  sqliteChanges?: {
    chunksInserted: number;
    chunksTotal: number;
    newRows: Array<Record<string, string>>;
  };
}

export interface Turn {
  id: number;
  userMessage: string;
  botReply: string;
  stages: StageAnnotation[];
  modelInput: {
    systemFiles: string[];
    messages: Message[];
    tools: string[];
    tokenBreakdown: TokenBreakdown;
    totalTokens: number;
  };
  toolCalls: ToolCall[];
  stateChanges: FileChange[];
  diffFromPrevious?: DiffFromPrevious;
  memoryVisualization?: MemoryVisualization;
}

export interface Scenario {
  id: string;
  title: string;
  description: string;
  turns: Turn[];
}
