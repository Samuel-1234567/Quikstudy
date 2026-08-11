import { PREP_COURSES } from './prep'

export type Subject = 'math' | 'english'

export type CourseStage = {
  id: string
  title: string
  description: string
  content: string[]
  example: string
  takeaway: string
}

export type Topic = {
  id: string
  title: string
  subject: Subject
  description: string
  stages: CourseStage[]
}

const CURRICULUM_TOPICS: Topic[] = [
  {
    id: 'algebra-expressions',
    title: 'Expressions & equations',
    subject: 'math',
    description: 'Write expressions and solve for unknowns.',
    stages: [
      {
        id: 'variables',
        title: 'Variables & expressions',
        description: 'Learn what variables mean and how to write expressions.',
        content: [
          'A variable is a symbol, usually a letter, that stands for a number we do not know yet—or a number that can change.',
          'An expression combines numbers, variables, and operations. For example, 3x + 2 means “three times a number, then add two.”',
          'When you simplify an expression, you rewrite it in a clearer form without changing its value.',
        ],
        example: 'If x = 4, then 3x + 2 = 3(4) + 2 = 14.',
        takeaway: 'Variables hold unknown or changing values; expressions show how to combine them.',
      },
      {
        id: 'equations',
        title: 'Solving equations',
        description: 'Isolate unknowns and check your solutions.',
        content: [
          'An equation says two expressions are equal. Your goal is to find the value that makes both sides match.',
          'Use inverse operations to isolate the variable: undo addition with subtraction, multiplication with division.',
          'Always check by substituting your answer back into the original equation.',
        ],
        example: 'Solve x + 5 = 12 → subtract 5 → x = 7. Check: 7 + 5 = 12.',
        takeaway: 'Solve by isolating the variable, then verify your answer.',
      },
    ],
  },
  {
    id: 'algebra-graphs',
    title: 'Inequalities & linear graphs',
    subject: 'math',
    description: 'Compare values and connect equations to graphs.',
    stages: [
      {
        id: 'inequalities',
        title: 'Inequalities',
        description: 'Compare values and graph solution sets.',
        content: [
          'Inequalities compare values with symbols like <, >, ≤, and ≥ instead of equals.',
          'Solving an inequality is a lot like solving an equation—except the answer is often a range of values.',
          'Remember: if you multiply or divide both sides by a negative number, flip the inequality sign.',
        ],
        example: 'x + 3 > 7 → x > 4. Any number greater than 4 works.',
        takeaway: 'Inequalities describe ranges; flip the sign when multiplying or dividing by a negative.',
      },
      {
        id: 'linear',
        title: 'Linear relationships',
        description: 'Connect equations to graphs and real patterns.',
        content: [
          'A linear relationship changes at a constant rate. On a graph, it looks like a straight line.',
          'The slope tells you how steep the line is—how much y changes when x increases by 1.',
          'The y-intercept is where the line crosses the y-axis, often the starting value in a real situation.',
        ],
        example: 'y = 2x + 1 has slope 2 and y-intercept 1.',
        takeaway: 'Linear patterns have constant rate of change—slope and intercept describe the line.',
      },
    ],
  },
  {
    id: 'geometry-figures',
    title: 'Shapes & angles',
    subject: 'math',
    description: 'Classify polygons and work with angle measures.',
    stages: [
      {
        id: 'shapes',
        title: 'Shapes & properties',
        description: 'Identify polygons and key geometric features.',
        content: [
          'Polygons are closed shapes made of straight sides. Triangles have 3, quadrilaterals have 4, and so on.',
          'Properties help you classify shapes: equal sides, parallel sides, right angles, and symmetry.',
          'Knowing a shape’s properties lets you predict measurements and relationships without measuring everything.',
        ],
        example: 'A square is a special rectangle: all sides equal and all angles 90°.',
        takeaway: 'Classify shapes by sides, angles, and symmetry—not just by how they look.',
      },
      {
        id: 'angles',
        title: 'Angles',
        description: 'Measure, classify, and combine angles.',
        content: [
          'An angle is formed by two rays that share an endpoint. We measure angles in degrees.',
          'Acute angles are less than 90°, right angles are exactly 90°, and obtuse angles are between 90° and 180°.',
          'Angles on a straight line add to 180°, and angles around a point add to 360°.',
        ],
        example: 'If one angle on a straight line is 110°, the adjacent angle is 70°.',
        takeaway: 'Angle types and angle sums help you find missing measures.',
      },
    ],
  },
  {
    id: 'geometry-measure',
    title: 'Area & spatial reasoning',
    subject: 'math',
    description: 'Calculate space and visualize transformations.',
    stages: [
      {
        id: 'area',
        title: 'Area & perimeter',
        description: 'Calculate space around and inside figures.',
        content: [
          'Perimeter is the distance around a shape. Area is the space inside it.',
          'Common formulas: rectangle area = length × width; triangle area = ½ × base × height.',
          'Keep units clear: perimeter uses length units, area uses square units.',
        ],
        example: 'A 6 by 4 rectangle has perimeter 20 and area 24.',
        takeaway: 'Perimeter measures around; area measures inside—use the matching formula.',
      },
      {
        id: 'reasoning',
        title: 'Spatial reasoning',
        description: 'Visualize transformations and 3D thinking.',
        content: [
          'Spatial reasoning means picturing shapes when they move, flip, or rotate.',
          'Translations slide, reflections flip, and rotations turn a figure around a point.',
          'Thinking in 3D helps you connect nets, views, and solid figures to real objects.',
        ],
        example: 'Reflecting a triangle over a vertical line creates a mirror image.',
        takeaway: 'Practice visualizing moves and 3D forms to strengthen geometry intuition.',
      },
    ],
  },
  {
    id: 'fractions-sense',
    title: 'Fraction sense',
    subject: 'math',
    description: 'Understand, compare, and order rational amounts.',
    stages: [
      {
        id: 'meaning',
        title: 'What fractions mean',
        description: 'Parts of a whole, number lines, and equivalence.',
        content: [
          'A fraction a/b means a equal parts out of b equal parts that make a whole.',
          'Equivalent fractions name the same amount with different numbers, like 1/2 and 2/4.',
          'On a number line, fractions sit between whole numbers and show exact positions.',
        ],
        example: '3/4 means three of four equal parts—the same value as 0.75.',
        takeaway: 'Fractions are amounts; equivalent fractions are different names for the same value.',
      },
      {
        id: 'compare',
        title: 'Comparing values',
        description: 'Order fractions and decimals with confidence.',
        content: [
          'To compare fractions, give them a common denominator or convert them to decimals.',
          'When denominators match, the larger numerator is the larger fraction.',
          'Benchmarks like 0, 1/2, and 1 help you estimate quickly before calculating.',
        ],
        example: '2/3 > 1/2 because 2/3 ≈ 0.67 and 1/2 = 0.5.',
        takeaway: 'Use common denominators, decimals, or benchmarks to compare accurately.',
      },
    ],
  },
  {
    id: 'fractions-compute',
    title: 'Fraction operations',
    subject: 'math',
    description: 'Compute with fractions and convert between forms.',
    stages: [
      {
        id: 'operations',
        title: 'Operations',
        description: 'Add, subtract, multiply, and divide step by step.',
        content: [
          'Add or subtract fractions only when denominators match; rewrite first if needed.',
          'Multiply fractions straight across: numerators together, denominators together.',
          'To divide by a fraction, multiply by its reciprocal (flip the second fraction).',
        ],
        example: '1/2 ÷ 1/4 = 1/2 × 4/1 = 2.',
        takeaway: 'Match denominators to add/subtract; multiply across; divide by multiplying by the reciprocal.',
      },
      {
        id: 'convert',
        title: 'Conversions',
        description: 'Move fluently between fractions, decimals, and percents.',
        content: [
          'Decimals are fractions with denominators of 10, 100, 1000, and so on.',
          'Percents are “out of 100.” So 25% = 25/100 = 1/4 = 0.25.',
          'Being able to convert freely helps you choose the easiest form for each problem.',
        ],
        example: '3/5 = 0.6 = 60%.',
        takeaway: 'Fractions, decimals, and percents are three languages for the same amount.',
      },
    ],
  },
  {
    id: 'grammar-structure',
    title: 'Sentence building',
    subject: 'english',
    description: 'Parts of speech and complete sentence structure.',
    stages: [
      {
        id: 'parts',
        title: 'Parts of speech',
        description: 'Nouns, verbs, adjectives, and how they work.',
        content: [
          'Nouns name people, places, things, or ideas. Verbs show actions or states of being.',
          'Adjectives describe nouns; adverbs describe verbs, adjectives, or other adverbs.',
          'Knowing the job of each word helps you build clearer, stronger sentences.',
        ],
        example: 'The quick fox jumps gracefully. (“quick” describes fox; “gracefully” describes jumps.)',
        takeaway: 'Each part of speech has a job—use the right tool for the meaning you want.',
      },
      {
        id: 'sentences',
        title: 'Sentence structure',
        description: 'Subjects, predicates, and clean clauses.',
        content: [
          'A complete sentence needs a subject (who/what) and a predicate (what happens).',
          'Independent clauses can stand alone; dependent clauses need to attach to a full sentence.',
          'Combine clauses carefully to avoid fragments and run-ons.',
        ],
        example: 'Because it rained (dependent) → Because it rained, we stayed inside (complete).',
        takeaway: 'Every sentence needs a clear subject and predicate—and complete thought.',
      },
    ],
  },
  {
    id: 'grammar-mechanics',
    title: 'Punctuation & clarity',
    subject: 'english',
    description: 'Polish punctuation and tighten wording.',
    stages: [
      {
        id: 'punctuation',
        title: 'Punctuation',
        description: 'Commas, apostrophes, and sentence endings.',
        content: [
          'End marks show whether a sentence is a statement, question, or exclamation.',
          'Commas separate items in a list and help set off introductory phrases or clauses.',
          'Apostrophes show possession (Maya’s book) or missing letters in contractions (don’t).',
        ],
        example: 'After lunch, we revised essays, checked spelling, and submitted.',
        takeaway: 'Punctuation guides the reader—use it to clarify pauses, ownership, and sentence type.',
      },
      {
        id: 'clarity',
        title: 'Clarity & style',
        description: 'Tighten wording and avoid common errors.',
        content: [
          'Clear writing prefers specific nouns and strong verbs over vague filler phrases.',
          'Watch for agreement: subjects and verbs should match in number.',
          'Read aloud to catch awkward rhythm, repeated words, and unclear pronouns.',
        ],
        example: 'Vague: “Things were done.” Clearer: “The team finished the draft.”',
        takeaway: 'Choose precise words and check agreement so every sentence earns its place.',
      },
    ],
  },
  {
    id: 'reading-focus',
    title: 'Main ideas & details',
    subject: 'english',
    description: 'Find the central point and the evidence that supports it.',
    stages: [
      {
        id: 'main-idea',
        title: 'Main ideas',
        description: 'Find the central claim and supporting points.',
        content: [
          'The main idea is the central point the author wants you to understand.',
          'Look at the title, topic sentences, and repeated ideas to locate it quickly.',
          'Supporting points explain, prove, or develop that main idea—they are not the main idea itself.',
        ],
        example: 'If most paragraphs explain why bees matter to crops, the main idea is about bees and food production.',
        takeaway: 'Ask: “What is this mostly about?” then separate that from smaller details.',
      },
      {
        id: 'details',
        title: 'Key details',
        description: 'Track evidence that builds the argument.',
        content: [
          'Key details are the facts, examples, and explanations that carry the author’s point.',
          'Not every detail matters equally—focus on details that answer how or why.',
          'Annotating or listing details as you read helps you remember what supports each claim.',
        ],
        example: 'A statistic about crop yields can be a key detail supporting a claim about pollination.',
        takeaway: 'Track the details that prove the point, not every interesting fact.',
      },
    ],
  },
  {
    id: 'reading-analysis',
    title: 'Inference & evidence',
    subject: 'english',
    description: 'Read between the lines and cite precise support.',
    stages: [
      {
        id: 'inference',
        title: 'Inference',
        description: 'Read between the lines with text clues.',
        content: [
          'An inference is a logical conclusion based on text clues plus what you already know.',
          'Authors do not always state everything directly—tone, word choice, and omissions matter.',
          'Strong inferences stay grounded in evidence; weak ones jump too far from the text.',
        ],
        example: 'If a character packs quickly and avoids eye contact, you may infer they are nervous—if the text supports it.',
        takeaway: 'Infer from clues + logic, then check that the text still supports your conclusion.',
      },
      {
        id: 'evidence',
        title: 'Citing evidence',
        description: 'Support answers with precise text references.',
        content: [
          'Good answers point to specific words, lines, or moments in the text.',
          'Quote briefly, then explain how the evidence connects to your claim.',
          'Evidence without explanation is incomplete; explanation without evidence is just opinion.',
        ],
        example: 'Claim + quote + “This shows…” is a reliable three-part answer pattern.',
        takeaway: 'Always pair a claim with precise text evidence and a clear explanation.',
      },
    ],
  },
  {
    id: 'writing-argument',
    title: 'Thesis & paragraphs',
    subject: 'english',
    description: 'Craft a clear claim and develop supporting paragraphs.',
    stages: [
      {
        id: 'thesis',
        title: 'Thesis & planning',
        description: 'Craft a clear claim and outline your path.',
        content: [
          'A thesis states your main argument in one clear sentence.',
          'Strong theses are specific and debatable—not just topics or facts.',
          'A short outline keeps your essay focused before you draft full paragraphs.',
        ],
        example: 'Weak: “School lunches.” Stronger: “Schools should offer more plant-based meals to improve student health.”',
        takeaway: 'Start with a specific claim and a simple plan for how you will prove it.',
      },
      {
        id: 'paragraphs',
        title: 'Body paragraphs',
        description: 'Build topic sentences, evidence, and analysis.',
        content: [
          'Each body paragraph should develop one idea that supports your thesis.',
          'Begin with a topic sentence, add evidence, then explain why that evidence matters.',
          'Analysis is where you show thinking—don’t stop after dropping in a quote or fact.',
        ],
        example: 'Topic sentence → example/evidence → explanation linking back to the thesis.',
        takeaway: 'One idea per paragraph: claim, evidence, and explanation working together.',
      },
    ],
  },
  {
    id: 'writing-refine',
    title: 'Flow & revision',
    subject: 'english',
    description: 'Connect ideas smoothly and polish your draft.',
    stages: [
      {
        id: 'transitions',
        title: 'Flow & transitions',
        description: 'Guide the reader from idea to idea.',
        content: [
          'Transitions show relationships: addition, contrast, cause, or sequence.',
          'You can transition with words (however, therefore) or by echoing key ideas across paragraphs.',
          'Smooth flow helps the reader follow your argument without getting lost.',
        ],
        example: '“Beyond cost, plant-based meals also improve nutrition…” connects two supporting points.',
        takeaway: 'Guide the reader with clear links between ideas, not abrupt jumps.',
      },
      {
        id: 'revise',
        title: 'Revise & polish',
        description: 'Edit for clarity, voice, and correctness.',
        content: [
          'Revision is more than fixing typos—first improve ideas, structure, and clarity.',
          'Cut repetition, sharpen verbs, and make sure every paragraph still supports the thesis.',
          'Save proofreading for last: spelling, punctuation, and formatting.',
        ],
        example: 'Read once for argument, once for clarity, and once for surface errors.',
        takeaway: 'Revise big-picture issues first, then polish language and correctness.',
      },
    ],
  },
]

export const TOPICS: Topic[] = [...CURRICULUM_TOPICS, ...PREP_COURSES]

export function getTopicById(id: string): Topic | undefined {
  return TOPICS.find((topic) => topic.id === id)
}

export function getStage(topicId: string, stageId: string) {
  const topic = getTopicById(topicId)
  if (!topic) return undefined
  const index = topic.stages.findIndex((stage) => stage.id === stageId)
  if (index === -1) return undefined
  return {
    topic,
    stage: topic.stages[index],
    index,
    prevStage: index > 0 ? topic.stages[index - 1] : undefined,
    nextStage: index < topic.stages.length - 1 ? topic.stages[index + 1] : undefined,
  }
}
