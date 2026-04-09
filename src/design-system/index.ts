import * as auth from "./auth";
import * as components from "./components";
import { componentContracts } from "./contracts/components";
import { patternContracts } from "./contracts/patterns";
import * as patterns from "./patterns";
import {
  breakpoints,
  componentResponsiveBehavior,
  contentPriority,
  mediaQuery,
  navigationBehavior,
  responsiveLayout,
  responsiveStrategy,
} from "./responsive";
import { alias } from "./tokens/alias";
import { foundation } from "./tokens/foundation";
import { semantic } from "./tokens/semantic";

export {
  alias,
  auth,
  breakpoints,
  componentContracts,
  componentResponsiveBehavior,
  components,
  contentPriority,
  foundation,
  mediaQuery,
  navigationBehavior,
  patternContracts,
  patterns,
  responsiveLayout,
  responsiveStrategy,
  semantic,
};

export const stageZeroFoundation = {
  tokens: {
    foundation,
    semantic,
    alias,
  },
  responsive: {
    breakpoints,
    mediaQuery,
    responsiveLayout,
    navigationBehavior,
    componentResponsiveBehavior,
    contentPriority,
    responsiveStrategy,
  },
  contracts: {
    componentContracts,
    patternContracts,
  },
  components,
  patterns,
  auth,
} as const;

export * from "./auth";
export * from "./components";
export * from "./patterns";
