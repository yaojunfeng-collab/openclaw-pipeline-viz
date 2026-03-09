import { SCENARIOS } from "../data/scenarios";

interface Props {
  scenarioIndex: number;
  onSelect: (index: number) => void;
}

export default function ScenarioSelector({ scenarioIndex, onSelect }: Props) {
  return (
    <div className="mb-6">
      <label className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2.5 block">
        场景
      </label>
      <div className="space-y-1.5">
        {SCENARIOS.map((s, i) => (
          <button
            key={s.id}
            onClick={() => onSelect(i)}
            className={`w-full text-left px-3 py-2.5 rounded-lg text-sm transition-colors ${
              i === scenarioIndex
                ? "bg-indigo-600/20 text-indigo-200 border border-indigo-500/30"
                : "text-gray-300 hover:bg-gray-800/60 hover:text-gray-200 border border-transparent"
            }`}
          >
            <div className="font-medium">{s.title}</div>
            <div className="text-[11px] text-gray-400 mt-0.5 leading-tight">
              {s.description}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
