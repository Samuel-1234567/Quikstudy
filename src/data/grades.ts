import { TOPICS, type Topic } from './topics'

export type GradeLevel = 6 | 7 | 8 | 9 | 10

export type Difficulty = 'foundational' | 'core' | 'advanced'

export type GradeTopicMaterial = {
  description: string
  difficulty: Difficulty
}

export const GRADE_LEVELS: { value: GradeLevel; label: string }[] = [
  { value: 6, label: 'Grade 6' },
  { value: 7, label: 'Grade 7' },
  { value: 8, label: 'Grade 8' },
  { value: 9, label: 'Grade 9' },
  { value: 10, label: 'Grade 10' },
]

export const DIFFICULTY_LABELS: Record<Difficulty, string> = {
  foundational: 'Foundational',
  core: 'Core',
  advanced: 'Advanced',
}

const TOPIC_GRADE_MATERIAL: Record<
  string,
  Partial<Record<GradeLevel, GradeTopicMaterial>>
> = {
  'algebra-expressions': {
    7: {
      description: 'Gentle intro to variables and simple one-step equations.',
      difficulty: 'foundational',
    },
    8: {
      description: 'Build fluency with expressions and multi-step equations.',
      difficulty: 'core',
    },
    9: {
      description: 'Strengthen equation solving and algebraic rewriting.',
      difficulty: 'advanced',
    },
    10: {
      description: 'Challenge-level expressions and multi-step equation work.',
      difficulty: 'advanced',
    },
  },
  'algebra-graphs': {
    7: {
      description: 'Compare amounts with inequalities and simple patterns.',
      difficulty: 'foundational',
    },
    8: {
      description: 'Connect inequalities to graphs and steady change.',
      difficulty: 'core',
    },
    9: {
      description: 'Model linear situations with slope and intercept.',
      difficulty: 'advanced',
    },
    10: {
      description: 'Deeper linear modeling, inequalities, and graph reasoning.',
      difficulty: 'advanced',
    },
  },
  'geometry-figures': {
    6: {
      description: 'Explore common shapes and basic angle ideas.',
      difficulty: 'foundational',
    },
    7: {
      description: 'Connect polygon properties with angle relationships.',
      difficulty: 'core',
    },
    8: {
      description: 'Apply shape properties in multi-step angle problems.',
      difficulty: 'core',
    },
    9: {
      description: 'Reason carefully through complex figures and angle chains.',
      difficulty: 'advanced',
    },
  },
  'geometry-measure': {
    6: {
      description: 'Find perimeter and area of simple figures.',
      difficulty: 'foundational',
    },
    7: {
      description: 'Use area formulas and practice simple spatial moves.',
      difficulty: 'core',
    },
    8: {
      description: 'Solve multi-step area problems and visualize flips/slides.',
      difficulty: 'core',
    },
    9: {
      description: 'Compose figures and track transformations precisely.',
      difficulty: 'advanced',
    },
  },
  'fractions-sense': {
    6: {
      description: 'Understand parts of a whole and compare simple fractions.',
      difficulty: 'foundational',
    },
    7: {
      description: 'Compare fractions with benchmarks and common denominators.',
      difficulty: 'core',
    },
    8: {
      description: 'Order rational numbers with flexible comparison strategies.',
      difficulty: 'advanced',
    },
  },
  'fractions-compute': {
    6: {
      description: 'Practice friendly fraction operations and easy conversions.',
      difficulty: 'foundational',
    },
    7: {
      description: 'Operate with fractions and connect them to decimals.',
      difficulty: 'core',
    },
    8: {
      description: 'Fluent conversions and multi-step rational-number problems.',
      difficulty: 'advanced',
    },
  },
  'grammar-structure': {
    6: {
      description: 'Learn core parts of speech and complete sentences.',
      difficulty: 'foundational',
    },
    7: {
      description: 'Strengthen sentence structure in everyday writing.',
      difficulty: 'core',
    },
    8: {
      description: 'Control clauses to avoid fragments and run-ons.',
      difficulty: 'core',
    },
    9: {
      description: 'Analyze modifiers and craft precise sentence structures.',
      difficulty: 'advanced',
    },
  },
  'grammar-mechanics': {
    6: {
      description: 'Use periods, basic commas, and clearer word choices.',
      difficulty: 'foundational',
    },
    7: {
      description: 'Strengthen everyday punctuation and wording.',
      difficulty: 'core',
    },
    8: {
      description: 'Refine commas, apostrophes, and clearer sentences.',
      difficulty: 'core',
    },
    9: {
      description: 'Polish style, agreement, and precise sentence craft.',
      difficulty: 'advanced',
    },
  },
  'reading-focus': {
    6: {
      description: 'Find main ideas and important supporting details.',
      difficulty: 'foundational',
    },
    7: {
      description: 'Track evidence that builds an author’s main point.',
      difficulty: 'core',
    },
    8: {
      description: 'Separate central claims from supporting details.',
      difficulty: 'core',
    },
    9: {
      description: 'Weigh load-bearing details in denser passages.',
      difficulty: 'advanced',
    },
    10: {
      description: 'Advanced close reading of central claims and support.',
      difficulty: 'advanced',
    },
  },
  'reading-analysis': {
    6: {
      description: 'Use clues to infer meaning and point to proof.',
      difficulty: 'foundational',
    },
    7: {
      description: 'Make supported inferences and cite short evidence.',
      difficulty: 'core',
    },
    8: {
      description: 'Analyze claims with stronger text evidence.',
      difficulty: 'core',
    },
    9: {
      description: 'Interpret complex passages and cite precise support.',
      difficulty: 'advanced',
    },
    10: {
      description: 'Advanced inference, tone, and evidence integration.',
      difficulty: 'advanced',
    },
  },
  'writing-argument': {
    7: {
      description: 'Plan a clear claim and organize simple paragraphs.',
      difficulty: 'foundational',
    },
    8: {
      description: 'Develop body paragraphs with evidence and explanation.',
      difficulty: 'core',
    },
    9: {
      description: 'Sharpen theses and analytical paragraph structure.',
      difficulty: 'core',
    },
    10: {
      description: 'Craft nuanced claims and tightly argued paragraphs.',
      difficulty: 'advanced',
    },
  },
  'writing-refine': {
    7: {
      description: 'Connect ideas with simple links and basic edits.',
      difficulty: 'foundational',
    },
    8: {
      description: 'Improve flow, transitions, and revision habits.',
      difficulty: 'core',
    },
    9: {
      description: 'Build smoother conceptual bridges while revising.',
      difficulty: 'core',
    },
    10: {
      description: 'Polish analytical essays through deliberate revision passes.',
      difficulty: 'advanced',
    },
  },
}

export type GradedTopic = Topic & {
  gradeMaterial: GradeTopicMaterial
}

export function isGradeLevel(value: unknown): value is GradeLevel {
  return (
    typeof value === 'number' &&
    GRADE_LEVELS.some((grade) => grade.value === value)
  )
}

export function getTopicMaterial(
  topicId: string,
  grade: GradeLevel,
): GradeTopicMaterial | undefined {
  return TOPIC_GRADE_MATERIAL[topicId]?.[grade]
}

export function getTopicsForGrade(grade: GradeLevel): GradedTopic[] {
  return TOPICS.flatMap((topic) => {
    const gradeMaterial = getTopicMaterial(topic.id, grade)
    if (!gradeMaterial) return []
    return [{ ...topic, description: gradeMaterial.description, gradeMaterial }]
  })
}
