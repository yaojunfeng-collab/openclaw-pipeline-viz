import { AnimatePresence, motion } from "framer-motion";
import { useVizState } from "./hooks/useVizState";
import ScenarioSelector from "./components/ScenarioSelector";
import TurnTimeline from "./components/TurnTimeline";
import BootstrapFileGuide from "./components/BootstrapFileGuide";
import ConversationBubbles from "./components/ConversationBubbles";
import PipelineFlow from "./components/PipelineFlow";
import ModelInputPanel from "./components/ModelInputPanel";
import DiffSummary from "./components/DiffSummary";
import DetailPanel from "./components/DetailPanel";

export default function App() {
  const {
    scenario,
    scenarioIndex,
    switchScenario,
    turn,
    turnIndex,
    goToTurn,
    detailTarget,
    openDetail,
    closeDetail,
  } = useVizState();

  return (
    <div className="h-screen flex flex-col bg-gray-950">
      {/* Header */}
      <header className="shrink-0 border-b border-gray-800 bg-gray-950/90 backdrop-blur-md px-5 py-3 flex items-center gap-3">
        <span className="text-sm font-bold text-white">OpenClaw Pipeline</span>
        <span className="text-xs text-gray-400">消息处理流程可视化</span>
      </header>

      {/* Three-column layout */}
      <div className="flex-1 flex min-h-0">
        {/* Left sidebar */}
        <aside className="w-[240px] shrink-0 border-r border-gray-800 overflow-y-auto p-4 hidden md:block">
          <ScenarioSelector scenarioIndex={scenarioIndex} onSelect={switchScenario} />
          <TurnTimeline scenario={scenario} turnIndex={turnIndex} onSelect={goToTurn} />
          <BootstrapFileGuide
            activeFiles={turn.modelInput.systemFiles}
            onSelectFile={openDetail}
          />
        </aside>

        {/* Mobile scenario/turn bar (shown < md) */}
        <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-gray-950/95 backdrop-blur-md border-t border-gray-800 px-4 py-2 flex items-center gap-2 overflow-x-auto">
          <span className="text-[10px] text-gray-600 shrink-0">{scenario.title}</span>
          {scenario.turns.map((_, i) => (
            <button
              key={i}
              onClick={() => goToTurn(i)}
              className={`shrink-0 w-7 h-7 rounded-full text-[11px] font-bold ${
                i === turnIndex
                  ? "bg-indigo-600 text-white"
                  : "bg-gray-800 text-gray-500"
              }`}
            >
              {i + 1}
            </button>
          ))}
        </div>

        {/* Main content */}
        <main className="flex-1 overflow-y-auto min-w-0 pb-16 md:pb-0">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${scenario.id}-${turn.id}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
              className="max-w-3xl mx-auto px-5 py-6 space-y-8"
            >
              <section>
                <ConversationBubbles scenario={scenario} turnIndex={turnIndex} turn={turn} />
              </section>

              <section>
                <PipelineFlow
                  turn={turn}
                  onStageClick={openDetail}
                  onMemoryClick={() => openDetail({ type: "memory", turnId: turn.id })}
                />
              </section>

              <section>
                <ModelInputPanel turn={turn} onOpenDetail={openDetail} />
              </section>

              {turn.diffFromPrevious && (
                <section>
                  <DiffSummary diff={turn.diffFromPrevious} />
                </section>
              )}
            </motion.div>
          </AnimatePresence>
        </main>

        {/* Right detail panel — desktop (lg+) */}
        <aside className="w-[380px] shrink-0 border-l border-gray-800 overflow-y-auto p-5 hidden lg:block">
          <DetailPanel target={detailTarget} turn={turn} onClose={closeDetail} />
        </aside>

        {/* Detail drawer — tablet/mobile (< lg) */}
        <AnimatePresence>
          {detailTarget && (
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", stiffness: 400, damping: 35 }}
              className="lg:hidden fixed inset-x-0 bottom-0 z-40 bg-gray-950 border-t border-gray-800 rounded-t-2xl max-h-[75vh] overflow-y-auto p-5 shadow-2xl"
            >
              <div className="w-10 h-1 bg-gray-700 rounded-full mx-auto mb-4" />
              <DetailPanel target={detailTarget} turn={turn} onClose={closeDetail} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
