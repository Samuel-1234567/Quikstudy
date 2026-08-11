import type { Topic } from './topics'

export type AmcExam = 'amc8' | 'amc10' | 'amc12'

export type PrepCourse = Topic & {
  exam: AmcExam
}

export const AMC_EXAM_FILTERS: { id: AmcExam | 'all'; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'amc8', label: 'AMC 8' },
  { id: 'amc10', label: 'AMC 10' },
  { id: 'amc12', label: 'AMC 12' },
]

export const AMC_EXAM_LABELS: Record<AmcExam, string> = {
  amc8: 'AMC 8',
  amc10: 'AMC 10',
  amc12: 'AMC 12',
}

export const PREP_COURSES: PrepCourse[] = [
  {
    id: 'amc8-counting',
    title: 'Counting principles',
    subject: 'math',
    exam: 'amc8',
    description:
      'Lists, cases, and complementary counting for AMC 8-style problems.',
    stages: [
      {
        id: 'lists-cases',
        title: 'Lists & careful cases',
        description: 'Organize outcomes so you neither miss nor double-count.',
        content: [
          'Many AMC 8 counting problems are easiest when you list outcomes in a fixed order—by size, by first digit, or by category.',
          'Break a problem into non-overlapping cases that cover every possibility. Check that cases do not overlap and that nothing is left out.',
          'When order does not matter, count ordered arrangements first, then divide by how many times each group was counted.',
        ],
        example:
          'How many 2-digit numbers have distinct digits? Tens: 9 choices (1–9). Units: 9 left (0–9 except the tens digit) → 9 × 9 = 81.',
        takeaway:
          'Choose an order, split into clean cases, and watch for overcounting.',
      },
      {
        id: 'complement',
        title: 'Complementary counting',
        description: 'Count what you do not want, then subtract from the total.',
        content: [
          'Complementary counting asks: total possibilities minus the ones that fail the condition.',
          'It shines when “at least one” or “not all the same” would otherwise need many cases.',
          'Always define the universe clearly (for example, all 3-digit numbers) before subtracting.',
        ],
        example:
          '3-digit numbers with at least one digit 7: all 3-digit numbers (900) minus those with no 7s (8 × 9 × 9 = 648) → 252.',
        takeaway:
          'When direct cases get messy, count the complement instead.',
      },
    ],
  },
  {
    id: 'amc8-number-sense',
    title: 'Number sense & arithmetic',
    subject: 'math',
    exam: 'amc8',
    description:
      'Factors, remainders, and smart arithmetic shortcuts for AMC 8.',
    stages: [
      {
        id: 'factors-multiples',
        title: 'Factors & multiples',
        description: 'Use divisibility and prime factors to unlock AMC 8 number problems.',
        content: [
          'Writing a number as a product of primes makes GCF, LCM, and divisor-count problems routine.',
          'If n = p^a × q^b × …, then n has (a+1)(b+1)… positive divisors.',
          'Remainders connect to divisibility: “leaves remainder r when divided by m” means the number is of the form mq + r.',
        ],
        example:
          'Positive divisors of 60 = 2² × 3 × 5: (2+1)(1+1)(1+1) = 12 divisors.',
        takeaway:
          'Prime factorization turns divisor and multiple questions into counting exponents.',
      },
      {
        id: 'smart-arithmetic',
        title: 'Smart arithmetic',
        description: 'Rewrite expressions to compute faster and avoid errors.',
        content: [
          'Look for factoring, distributing, or pairing before you grind through large products.',
          'Percents, ratios, and unit rates are often the same idea in different clothes—convert to a single fraction when stuck.',
          'Estimate to check answer choices: on multiple choice, rough bounds can eliminate three options quickly.',
        ],
        example:
          '25 × 48 = 25 × (50 − 2) = 1250 − 50 = 1200.',
        takeaway:
          'Rewrite first, compute second, and estimate to confirm.',
      },
    ],
  },
  {
    id: 'amc10-algebra',
    title: 'Contest algebra',
    subject: 'math',
    exam: 'amc10',
    description:
      'Equations, systems, and algebraic identities that show up on AMC 10.',
    stages: [
      {
        id: 'equations-systems',
        title: 'Equations & systems',
        description: 'Solve contest equations with substitution, symmetry, and clever rewrites.',
        content: [
          'AMC 10 algebra often rewards rewriting before expanding—factor, complete a square, or set a temporary variable.',
          'For systems, look for addition/subtraction that cancels a variable, or substitute a repeated expression.',
          'When a problem asks for x + y or xy instead of x and y separately, work directly with those combinations.',
        ],
        example:
          'If x + y = 10 and xy = 21, then (x − y)² = (x + y)² − 4xy = 100 − 84 = 16, so |x − y| = 4.',
        takeaway:
          'Target the combination you need; avoid solving for every variable when you do not have to.',
      },
      {
        id: 'functions-word',
        title: 'Functions & word problems',
        description: 'Translate stories into equations and reason about function values.',
        content: [
          'Define variables that match the question’s language, then write one equation per constraint.',
          'Function problems on AMC 10 often hinge on composition, inverses of linear functions, or evaluating at clever inputs.',
          'Watch units and “per” language—rates turn into products or quotients.',
        ],
        example:
          'If f(x) = 2x − 3 and f(a) = 11, then 2a − 3 = 11 → a = 7.',
        takeaway:
          'Name quantities clearly, translate each sentence, then solve.',
      },
    ],
  },
  {
    id: 'amc10-geometry',
    title: 'Contest geometry',
    subject: 'math',
    exam: 'amc10',
    description:
      'Angles, similar triangles, and area strategies for AMC 10.',
    stages: [
      {
        id: 'angles-triangles',
        title: 'Angles & triangles',
        description: 'Chase angles and use triangle relationships under contest time pressure.',
        content: [
          'Mark every equal angle and parallel line on the diagram—most AMC 10 geometry is angle-chasing plus one key theorem.',
          'Similar triangles appear when parallel lines create matching angles, or when a shared angle sits in two triangles.',
          'Isosceles triangles and circle theorems (inscribed angles, radii perpendicular to tangents) are frequent guests.',
        ],
        example:
          'A triangle with angles 40° and 60° has third angle 80°. An isosceles triangle with vertex 80° has base angles 50° each.',
        takeaway:
          'Fill in angles first; similarity and congruence follow from matching marks.',
      },
      {
        id: 'area-length',
        title: 'Area & length',
        description: 'Find lengths and areas with ratios, altitude tricks, and dissection.',
        content: [
          'Same height → area ratio equals base ratio. Same base → area ratio equals height ratio.',
          'Dissect unusual shapes into rectangles and triangles, or subtract a missing piece from a larger figure.',
          'Pythagorean triples (3-4-5, 5-12-13, 8-15-17) save time on right triangles.',
        ],
        example:
          'A triangle with base 10 and height 6 has area (1/2)×10×6 = 30. A similar triangle with scale 1/2 has area scaled by 1/4 → 7.5.',
        takeaway:
          'Use ratios and dissection before coordinates or heavy algebra.',
      },
    ],
  },
  {
    id: 'amc12-algebra',
    title: 'Advanced algebra',
    subject: 'math',
    exam: 'amc12',
    description:
      'Polynomials, exponentials, and functional equations for AMC 12.',
    stages: [
      {
        id: 'polynomials',
        title: 'Polynomials & roots',
        description: 'Use Vieta, factoring, and root properties on contest polynomials.',
        content: [
          'Vieta’s formulas connect coefficients to sums and products of roots—often faster than finding each root.',
          'If a polynomial has rational roots, the rational root theorem narrows candidates; synthetic division finishes the job.',
          'For higher-degree expressions, factor by grouping or substitute u for a repeated chunk.',
        ],
        example:
          'For x² − 5x + 6 = 0, roots sum to 5 and product to 6, so roots are 2 and 3.',
        takeaway:
          'Prefer root-sum/product relations over expanding everything.',
      },
      {
        id: 'exponentials-logs',
        title: 'Exponentials & logs',
        description: 'Manipulate exponential and logarithmic equations contest-style.',
        content: [
          'Rewrite every exponential with a common base when possible; logarithms convert products into sums.',
          'Exponential growth problems often reduce to comparing exponents once bases match.',
          'Check for extraneous solutions after squaring or after applying log (domain: arguments must be positive).',
        ],
        example:
          '2^{x+1} = 8^{x−1} → 2^{x+1} = (2^3)^{x−1} = 2^{3x−3} → x + 1 = 3x − 3 → x = 2.',
        takeaway:
          'Match bases, solve exponents, then verify the domain.',
      },
    ],
  },
  {
    id: 'amc12-counting',
    title: 'Counting & probability',
    subject: 'math',
    exam: 'amc12',
    description:
      'Permutations, combinations, and probability for AMC 12.',
    stages: [
      {
        id: 'permutations-combinations',
        title: 'Permutations & combinations',
        description: 'Choose the right counting tool when order does or does not matter.',
        content: [
          'Permutations count ordered selections; combinations count unordered groups. Dividing by k! turns P into C when order was overcounted.',
          'Stars and bars counts non-negative integer solutions to x₁ + … + xₖ = n: C(n + k − 1, k − 1).',
          'When restrictions appear (“no two adjacent”), place the unrestricted objects first, then choose gaps.',
        ],
        example:
          'Ways to choose 3 students from 10: C(10,3) = 120. Ways to line up 3 of 10 for photos: P(10,3) = 720.',
        takeaway:
          'Decide whether order matters, then apply P, C, or a constructive placement.',
      },
      {
        id: 'probability',
        title: 'Probability',
        description: 'Build sample spaces and use complementary or conditional ideas.',
        content: [
          'Probability = favorable / total when outcomes are equally likely—count both carefully with the same method.',
          'Complementary probability (“at least one”) often beats listing messy unions.',
          'For sequential events, multiply along a path; add across mutually exclusive paths.',
        ],
        example:
          'Two fair dice: P(sum is 7) = 6/36 = 1/6. P(at least one 6) = 1 − (5/6)² = 11/36 for two independent rolls of a single die.',
        takeaway:
          'Define the sample space, then favor complements and path multiplication.',
      },
    ],
  },
]

export function isPrepTopicId(id: string): boolean {
  return PREP_COURSES.some((course) => course.id === id)
}

export function getPrepCourses(exam: AmcExam | 'all' = 'all'): PrepCourse[] {
  if (exam === 'all') return PREP_COURSES
  return PREP_COURSES.filter((course) => course.exam === exam)
}

export function getPrepCourseById(id: string): PrepCourse | undefined {
  return PREP_COURSES.find((course) => course.id === id)
}
