import type { Scenario } from "./turns";
import { scenarioResearch } from "./scenario-research";
import { scenarioOrganizer } from "./scenario-organizer";

export const SCENARIOS: Scenario[] = [scenarioResearch, scenarioOrganizer];
