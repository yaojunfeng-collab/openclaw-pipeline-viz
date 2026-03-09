import { useState, useCallback } from "react";
import { SCENARIOS } from "../data/scenarios";

export type DetailTarget =
  | { type: "stage"; stageId: string }
  | { type: "bootstrapFile"; fileName: string }
  | { type: "memory"; turnId: number }
  | { type: "toolCall"; turnId: number; toolIndex: number }
  | null;

export function useVizState() {
  const [scenarioIndex, setScenarioIndex] = useState(0);
  const [turnIndex, setTurnIndex] = useState(0);
  const [detailTarget, setDetailTarget] = useState<DetailTarget>(null);

  const scenario = SCENARIOS[scenarioIndex];
  const turn = scenario.turns[turnIndex];

  const switchScenario = useCallback((index: number) => {
    setScenarioIndex(index);
    setTurnIndex(0);
    setDetailTarget(null);
  }, []);

  const goToTurn = useCallback((index: number) => {
    if (index >= 0 && index < scenario.turns.length) {
      setTurnIndex(index);
      setDetailTarget(null);
    }
  }, [scenario.turns.length]);

  const openDetail = useCallback((target: DetailTarget) => {
    setDetailTarget(target);
  }, []);

  const closeDetail = useCallback(() => {
    setDetailTarget(null);
  }, []);

  return {
    scenario,
    scenarioIndex,
    switchScenario,
    turn,
    turnIndex,
    goToTurn,
    detailTarget,
    openDetail,
    closeDetail,
    totalScenarios: SCENARIOS.length,
  };
}
