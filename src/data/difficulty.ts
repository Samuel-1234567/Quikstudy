import type { Assessment } from './assessments'
import type { Difficulty } from './grades'
import type { CourseStage } from './topics'

type LessonOverride = {
  content?: string[]
  example?: string
  takeaway?: string
  description?: string
}

const FOUNDATIONAL_OVERRIDES: Record<string, LessonOverride> = {
  'algebra-expressions:variables': {
    description: 'Meet variables with simple, friendly examples.',
    content: [
      'A variable is a letter that stands for a number. Think of it as a box that can hold different values.',
      'An expression like 2x means “2 times the number in the box.”',
    ],
    example: 'If x = 2, then 2x = 4. If x = 5, then 2x = 10.',
    takeaway: 'A variable is a letter that holds a number.',
  },
  'algebra-expressions:equations': {
    description: 'Solve one-step equations by undoing one operation.',
    content: [
      'An equation says two sides are equal, like a balanced scale.',
      'To solve, undo the operation on the variable’s side. Add to undo subtract; divide to undo multiply.',
    ],
    example: 'x + 3 = 8 → subtract 3 → x = 5.',
    takeaway: 'Undo one step at a time to find the variable.',
  },
  'algebra-graphs:inequalities': {
    description: 'Compare amounts with greater-than and less-than.',
    content: [
      'Inequalities use < and > to compare numbers.',
      'The solution can be many numbers, not just one.',
    ],
    example: 'x > 3 means numbers like 4, 5, and 10 all work.',
    takeaway: 'Inequalities describe a set of possible answers.',
  },
  'algebra-graphs:linear': {
    description: 'See how a steady change makes a straight-line pattern.',
    content: [
      'A linear pattern grows by the same amount each time.',
      'On a graph, that steady change looks like a straight line.',
    ],
    example: 'If you earn $2 each day, day 1 = $2, day 2 = $4, day 3 = $6.',
    takeaway: 'Steady change makes a straight line.',
  },
  'geometry-figures:shapes': {
    description: 'Name common shapes and count their sides.',
    example: 'A triangle has 3 sides. A square has 4 equal sides.',
  },
  'geometry-figures:angles': {
    description: 'Spot right angles and compare bigger/smaller angles.',
    example: 'A corner of a book is about 90°—a right angle.',
  },
  'geometry-measure:area': {
    description: 'Find the space inside and the distance around simple shapes.',
    example: 'A 2-by-3 rectangle has area 6 and perimeter 10.',
  },
  'geometry-measure:reasoning': {
    description: 'Picture slides and flips with simple shapes.',
    example: 'Sliding a triangle left is a translation.',
  },
  'fractions-sense:meaning': {
    description: 'See fractions as parts of a whole.',
    example: '1/2 of a pizza is one of two equal slices.',
  },
  'fractions-sense:compare': {
    description: 'Tell which fraction is bigger using pictures and halves.',
    example: '3/4 is more than 1/2 because three quarters beats two quarters.',
  },
  'fractions-compute:operations': {
    description: 'Multiply and divide friendly unit fractions.',
    example: '1/2 × 1/3 = 1/6.',
  },
  'fractions-compute:convert': {
    description: 'Connect easy fractions to decimals and percents.',
    example: '1/2 = 0.5 = 50%.',
  },
  'grammar-structure:parts': {
    description: 'Spot nouns and verbs in short sentences.',
    example: 'In “Birds fly,” birds is a noun and fly is a verb.',
  },
  'grammar-structure:sentences': {
    description: 'Build complete sentences with who + what happens.',
    example: '“The dog barked.” has a subject and an action.',
  },
  'grammar-mechanics:punctuation': {
    description: 'Use periods and basic commas in lists.',
    example: 'I packed apples, bread, and juice.',
  },
  'grammar-mechanics:clarity': {
    description: 'Replace vague words with clearer ones.',
    example: 'Say “finished the homework” instead of “did stuff.”',
  },
  'reading-focus:main-idea': {
    description: 'Find what a short text is mostly about.',
    example: 'If every sentence is about recycling, that is the main idea.',
  },
  'reading-focus:details': {
    description: 'Pick out facts that support the main point.',
    example: 'A number about plastic waste can support a recycling claim.',
  },
  'reading-analysis:inference': {
    description: 'Use clues to figure out what is not said directly.',
    example: 'If someone grabs an umbrella, you can infer it might rain.',
  },
  'reading-analysis:evidence': {
    description: 'Point to a sentence that proves your answer.',
    example: 'Quote a short line, then say what it shows.',
  },
  'writing-argument:thesis': {
    description: 'Write a clear one-sentence opinion.',
    example: '“Our school should start a garden.” is a clear claim.',
  },
  'writing-argument:paragraphs': {
    description: 'Write a paragraph with one idea and one example.',
    example: 'Topic sentence → example → why it matters.',
  },
  'writing-refine:transitions': {
    description: 'Connect ideas with simple linking words.',
    example: 'Use “also,” “but,” and “so” to connect sentences.',
  },
  'writing-refine:revise': {
    description: 'Reread and fix confusing or repeated words.',
    example: 'Replace “very very good” with “excellent.”',
  },
}

const ADVANCED_OVERRIDES: Record<string, LessonOverride> = {
  'algebra-expressions:variables': {
    description: 'Manipulate multi-term expressions and justify equivalence.',
    content: [
      'A variable is a symbol for an unknown or changing quantity. In advanced work, you treat expressions as objects you can rewrite while preserving value.',
      'Equivalent expressions name the same quantity for every allowed input—for example, 2(x + 3) and 2x + 6.',
      'Distribute, combine like terms, and factor to move fluently between forms.',
      'Challenge: prove two expressions are equivalent by expanding both to the same simplified form.',
    ],
    example:
      'Simplify 3(2x − 4) + 5x = 6x − 12 + 5x = 11x − 12. Then evaluate at x = −2.',
    takeaway:
      'Mastery means rewriting expressions strategically and checking equivalence.',
  },
  'algebra-expressions:equations': {
    description: 'Solve multi-step equations and justify each inverse operation.',
    content: [
      'Solving an equation is applying inverse operations to both sides to isolate the variable while preserving equality.',
      'With multi-step equations, decide an efficient order: simplify each side, then undo addition/subtraction, then multiplication/division.',
      'Check solutions in the original equation, especially when variables appear on both sides.',
      'Challenge: invent an equation with the solution x = −3 that requires at least three steps.',
    ],
    example: 'Solve 3(x − 2) = 2x + 5 → 3x − 6 = 2x + 5 → x = 11.',
    takeaway:
      'Choose an efficient solving path, then verify in the original equation.',
  },
  'algebra-graphs:inequalities': {
    description: 'Solve compound inequalities and describe solution sets precisely.',
    content: [
      'Inequality solutions are often infinite sets. Represent them with inequality notation and number-line thinking.',
      'Compound inequalities combine conditions with “and” (intersection) or “or” (union).',
      'Multiplying or dividing by a negative reverses the inequality—track that rule carefully in multi-step work.',
      'Challenge: write two different inequalities that describe the same solution set.',
    ],
    example: 'Solve −2x + 5 ≤ 11 → −2x ≤ 6 → x ≥ −3 (sign flips when dividing by −2).',
    takeaway:
      'Advanced inequality work is about solution sets, compound conditions, and careful sign flips.',
  },
  'algebra-graphs:linear': {
    description: 'Model situations with slope-intercept form and interpret parameters.',
    content: [
      'Linear relationships have constant rate of change. Slope is rise/run; intercept is the starting value when x = 0.',
      'In modeling, translate a real situation into y = mx + b, then interpret what m and b mean in context.',
      'Compare lines by slope steepness and intercept shifts.',
      'Challenge: write two different real-world stories that fit y = 1.5x + 4.',
    ],
    example:
      'A gym fee is $20 plus $3 per visit: y = 3x + 20. Slope 3 is cost per visit; 20 is the base fee.',
    takeaway:
      'Connect equation, graph, and context—slope and intercept should all tell the same story.',
  },
  'geometry-figures:shapes': {
    description: 'Classify polygons using necessary and sufficient properties.',
    example:
      'A rhombus has all sides equal; a square is a rhombus with four right angles—so every square is a rhombus, but not every rhombus is a square.',
    takeaway:
      'Use precise properties to classify and justify relationships between shapes.',
  },
  'geometry-figures:angles': {
    description: 'Solve multi-step angle problems with straight lines and vertical angles.',
    example:
      'If two lines intersect and one angle is 2x + 10 while the vertical angle is 70, then 2x + 10 = 70 and x = 30.',
  },
  'geometry-measure:area': {
    description: 'Compose and decompose figures to find area in multi-step problems.',
    example:
      'A shape made of a 6×4 rectangle and a triangle with base 6 and height 3 has area 24 + 9 = 33.',
  },
  'geometry-measure:reasoning': {
    description: 'Track orientation and congruence through sequences of transformations.',
    example:
      'Reflect over the y-axis, then translate up 2: (3, −1) → (−3, −1) → (−3, 1).',
  },
  'fractions-sense:meaning': {
    description: 'Use equivalence and number-line distance to reason about rational density.',
    example:
      'Show 5/6 > 3/4 by converting to 10/12 and 9/12, or by comparing decimal forms.',
  },
  'fractions-sense:compare': {
    description: 'Compare mixed strategies: benchmarks, cross-products, and decimals.',
    example:
      'Compare 5/7 and 3/4 using cross products: 5×4 = 20 and 3×7 = 21, so 5/7 < 3/4.',
  },
  'fractions-compute:operations': {
    description: 'Chain operations with mixed numbers and justify reciprocal division.',
    example: '2 1/3 ÷ 1/2 = 7/3 × 2/1 = 14/3 = 4 2/3.',
  },
  'fractions-compute:convert': {
    description: 'Convert fluently and estimate reasonableness across forms.',
    example:
      'Convert 7/8 to a percent: 7 ÷ 8 = 0.875 = 87.5%. Estimate first: near 100%, a bit less.',
  },
  'grammar-structure:parts': {
    description: 'Analyze modifiers and verbals that shift sentence meaning.',
    example:
      'In “Running quickly, Maya caught the bus,” “Running quickly” modifies Maya.',
  },
  'grammar-structure:sentences': {
    description: 'Control clause combination to avoid fragments, run-ons, and ambiguity.',
    example:
      'Revise “It rained we stayed inside” into “Because it rained, we stayed inside.”',
  },
  'grammar-mechanics:punctuation': {
    description: 'Use commas and apostrophes to resolve ambiguity in complex sentences.',
    example:
      'Contrast “Let’s eat, Grandma” with “Let’s eat Grandma”—punctuation changes meaning.',
  },
  'grammar-mechanics:clarity': {
    description: 'Tighten prose by cutting nominalizations and fixing agreement issues.',
    example:
      'Weak: “A decision was made by the committee.” Stronger: “The committee decided.”',
  },
  'reading-focus:main-idea': {
    description: 'Distinguish central claims from recurring details in denser passages.',
    example:
      'Repeated statistics about crop loss may support a main idea about climate risk—not “statistics” itself.',
  },
  'reading-focus:details': {
    description: 'Weigh which details are load-bearing for an author’s argument.',
    example:
      'A vivid anecdote may engage readers, while a controlled study may be the stronger support.',
  },
  'reading-analysis:inference': {
    description: 'Make layered inferences and reject overreach beyond the text.',
    example:
      'Tone words like “reluctantly” support an inference about attitude, not a full backstory.',
  },
  'reading-analysis:evidence': {
    description: 'Integrate concise quotation with analytical commentary.',
    example:
      'Claim + short quote + explanation of how wording proves the claim.',
  },
  'writing-argument:thesis': {
    description: 'Craft nuanced theses that preview line of reasoning without listing.',
    example:
      '“Although school gardens cost time, they improve nutrition education more sustainably than one-off workshops.”',
  },
  'writing-argument:paragraphs': {
    description: 'Build analytical paragraphs where commentary outweighs quotation.',
    example:
      'Use evidence briefly, then spend more sentences explaining significance for the thesis.',
  },
  'writing-refine:transitions': {
    description: 'Create conceptual bridges, not just transition-word stickers.',
    example:
      'Echo a key phrase from the previous paragraph to create a logical hinge.',
  },
  'writing-refine:revise': {
    description: 'Revise in passes: argument, clarity, then surface correctness.',
    example:
      'Cut a repeated reason, sharpen verbs, then proofread commas last.',
  },
}

function keyFor(topicId: string, stageId: string) {
  return `${topicId}:${stageId}`
}

export function adaptStageForDifficulty(
  topicId: string,
  stage: CourseStage,
  difficulty: Difficulty,
) {
  const key = keyFor(topicId, stage.id)
  const override =
    difficulty === 'foundational'
      ? FOUNDATIONAL_OVERRIDES[key]
      : difficulty === 'advanced'
        ? ADVANCED_OVERRIDES[key]
        : undefined

  if (difficulty === 'foundational') {
    return {
      description: override?.description ?? stage.description,
      content: override?.content ?? stage.content.slice(0, 2),
      example: override?.example ?? stage.example,
      takeaway: override?.takeaway ?? `Start here: ${stage.takeaway}`,
    }
  }

  if (difficulty === 'advanced') {
    return {
      description: override?.description ?? stage.description,
      content:
        override?.content ??
        [
          ...stage.content,
          'Push further: justify each step, then create a harder example of your own.',
        ],
      example: override?.example ?? stage.example,
      takeaway: override?.takeaway ?? `Mastery goal: ${stage.takeaway}`,
    }
  }

  return {
    description: stage.description,
    content: stage.content,
    example: stage.example,
    takeaway: stage.takeaway,
  }
}

export function getPassThreshold(difficulty: Difficulty) {
  if (difficulty === 'foundational') return 0.7
  if (difficulty === 'advanced') return 0.9
  return 0.8
}

export function scaleAssessment(
  assessment: Assessment,
  difficulty: Difficulty,
): Assessment {
  const label =
    difficulty === 'foundational'
      ? 'Foundational'
      : difficulty === 'advanced'
        ? 'Advanced'
        : 'Core'

  return {
    title: `${assessment.title} (${label})`,
    questions: assessment.questions,
  }
}
