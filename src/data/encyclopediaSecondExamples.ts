import type { ExamplePair } from './secondExamples/types'
import { PART_01 } from './secondExamples/part01'
import { PART_02 } from './secondExamples/part02'
import { PART_03 } from './secondExamples/part03'
import { PART_04 } from './secondExamples/part04'
import { PART_05 } from './secondExamples/part05'
import { PART_06 } from './secondExamples/part06'
import { PART_07 } from './secondExamples/part07'
import { PART_08 } from './secondExamples/part08'
import { PART_09 } from './secondExamples/part09'
import { PART_10 } from './secondExamples/part10'
import { PART_11 } from './secondExamples/part11'
import { PART_12 } from './secondExamples/part12'

/**
 * The depth pass for the 682 non-A1 entries that shipped with one example.
 * The A1 shelf keeps its own map in encyclopediaDepth.ts. Together they give
 * every encyclopedia entry at least two examples from different situations.
 */
export const SECOND_EXAMPLES: Record<string, ExamplePair> = {
  ...PART_01,
  ...PART_02,
  ...PART_03,
  ...PART_04,
  ...PART_05,
  ...PART_06,
  ...PART_07,
  ...PART_08,
  ...PART_09,
  ...PART_10,
  ...PART_11,
  ...PART_12,
}
