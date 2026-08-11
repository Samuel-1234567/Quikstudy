import type { Assessment } from './assessments'

export const PREP_QUIZZES: Record<string, Record<string, Assessment>> = {
  'amc8-counting': {
    'lists-cases': {
      title: 'Quiz: Lists & careful cases',
      questions: [
        {
          id: 'amc8-c-lc-1',
          prompt: 'How many 2-digit positive integers have distinct digits?',
          choices: ['81', '90', '72', '80'],
          correctIndex: 0,
          explanation:
            'Tens digit: 9 choices (1–9). Units digit: 9 remaining choices (0–9 except the tens digit) → 9 × 9 = 81.',
        },
        {
          id: 'amc8-c-lc-2',
          prompt:
            'A locker code uses 3 digits from 0–9 and digits may repeat. How many codes are possible?',
          choices: ['1000', '720', '900', '999'],
          correctIndex: 0,
          explanation: 'Each of 3 positions has 10 options → 10³ = 1000.',
        },
        {
          id: 'amc8-c-lc-3',
          prompt:
            'How many odd 2-digit numbers have distinct digits?',
          choices: ['45', '40', '36', '41'],
          correctIndex: 0,
          explanation:
            'Units digit: 5 choices (1,3,5,7,9). Tens digit: 9 choices from 1–9 except the units digit → 5 × 9 = 45.',
        },
        {
          id: 'amc8-c-lc-4',
          prompt:
            'From the letters in MATH, how many distinct 3-letter arrangements (no repeats) are there?',
          choices: ['24', '12', '64', '4'],
          correctIndex: 0,
          explanation: 'P(4,3) = 4 × 3 × 2 = 24.',
        },
        {
          id: 'amc8-c-lc-5',
          prompt:
            'A pizza shop offers 3 crusts and 4 toppings. You choose one crust and exactly two different toppings. How many pizzas?',
          choices: ['18', '12', '24', '7'],
          correctIndex: 0,
          explanation:
            'C(4,2) = 6 topping pairs, times 3 crusts → 18.',
        },
      ],
    },
    complement: {
      title: 'Quiz: Complementary counting',
      questions: [
        {
          id: 'amc8-c-co-1',
          prompt:
            'How many 3-digit numbers have at least one digit equal to 5?',
          choices: ['252', '271', '300', '243'],
          correctIndex: 0,
          explanation:
            'All 3-digit: 900. No digit 5: tens/hundreds-style — hundreds 8 (1–9 except 5), tens 9 (0–9 except 5), units 9 → 8×9×9 = 648. At least one 5: 900 − 648 = 252.',
        },
        {
          id: 'amc8-c-co-2',
          prompt:
            'A fair six-sided die is rolled twice. What is P(at least one 6)?',
          choices: ['11/36', '1/6', '1/3', '10/36'],
          correctIndex: 0,
          explanation:
            'Complement: no 6s → (5/6)² = 25/36. At least one 6: 1 − 25/36 = 11/36.',
        },
        {
          id: 'amc8-c-co-3',
          prompt:
            'How many subsets of {1,2,3,4,5} are nonempty?',
          choices: ['31', '32', '30', '16'],
          correctIndex: 0,
          explanation: '2⁵ = 32 subsets total; exclude empty → 31.',
        },
        {
          id: 'amc8-c-co-4',
          prompt:
            'Integers from 1 to 100 inclusive: how many are not divisible by 2 or 5?',
          choices: ['40', '50', '60', '45'],
          correctIndex: 0,
          explanation:
            'Divisible by 2: 50; by 5: 20; by 10: 10. Divisible by 2 or 5: 50+20−10=60. Not: 100−60=40.',
        },
        {
          id: 'amc8-c-co-5',
          prompt:
            'Passwords are length 2 using letters A,B,C (repeats allowed). How many use at least one A?',
          choices: ['5', '6', '3', '8'],
          correctIndex: 0,
          explanation:
            'Total 3² = 9. No A: 2² = 4. At least one A: 9 − 4 = 5.',
        },
      ],
    },
  },
  'amc8-number-sense': {
    'factors-multiples': {
      title: 'Quiz: Factors & multiples',
      questions: [
        {
          id: 'amc8-n-fm-1',
          prompt: 'How many positive divisors does 72 have?',
          choices: ['12', '8', '9', '16'],
          correctIndex: 0,
          explanation: '72 = 2³ × 3² → (3+1)(2+1) = 12.',
        },
        {
          id: 'amc8-n-fm-2',
          prompt: 'What is the least common multiple of 12 and 18?',
          choices: ['36', '72', '6', '54'],
          correctIndex: 0,
          explanation: '12 = 2²×3, 18 = 2×3² → LCM = 2²×3² = 36.',
        },
        {
          id: 'amc8-n-fm-3',
          prompt:
            'When 50 is divided by a positive integer d, the remainder is 8. Which could be d?',
          choices: ['14', '8', '25', '6'],
          correctIndex: 0,
          explanation:
            '50 = qd + 8 with 0 ≤ 8 < d, so d > 8 and d divides 42. Among choices, 14 > 8 and 42/14 = 3.',
        },
        {
          id: 'amc8-n-fm-4',
          prompt: 'GCF(48, 180) equals…',
          choices: ['12', '24', '6', '36'],
          correctIndex: 0,
          explanation: '48 = 2⁴×3, 180 = 2²×3²×5 → GCF = 2²×3 = 12.',
        },
        {
          id: 'amc8-n-fm-5',
          prompt: 'The smallest positive integer divisible by both 8 and 12 is…',
          choices: ['24', '48', '96', '16'],
          correctIndex: 0,
          explanation: 'LCM(8,12) = 24.',
        },
      ],
    },
    'smart-arithmetic': {
      title: 'Quiz: Smart arithmetic',
      questions: [
        {
          id: 'amc8-n-sa-1',
          prompt: 'Compute 15% of 80.',
          choices: ['12', '10', '15', '18'],
          correctIndex: 0,
          explanation: '0.15 × 80 = 12, or 10% is 8 and 5% is 4.',
        },
        {
          id: 'amc8-n-sa-2',
          prompt: 'What is 25 × 36?',
          choices: ['900', '800', '950', '850'],
          correctIndex: 0,
          explanation: '25 × 36 = 25 × (40 − 4) = 1000 − 100 = 900.',
        },
        {
          id: 'amc8-n-sa-3',
          prompt: 'Simplify: (3/4) ÷ (9/8)',
          choices: ['2/3', '27/32', '3/2', '8/9'],
          correctIndex: 0,
          explanation: '(3/4) × (8/9) = 24/36 = 2/3.',
        },
        {
          id: 'amc8-n-sa-4',
          prompt: 'If a jacket costs $80 after a 20% discount, what was the original price?',
          choices: ['$100', '$96', '$64', '$120'],
          correctIndex: 0,
          explanation: '80 is 80% of original → original = 80 / 0.8 = 100.',
        },
        {
          id: 'amc8-n-sa-5',
          prompt: 'Average of 12, 18, and 30 is…',
          choices: ['20', '18', '22', '15'],
          correctIndex: 0,
          explanation: '(12+18+30)/3 = 60/3 = 20.',
        },
      ],
    },
  },
  'amc10-algebra': {
    'equations-systems': {
      title: 'Quiz: Equations & systems',
      questions: [
        {
          id: 'amc10-a-es-1',
          prompt: 'If x + y = 9 and xy = 20, what is x² + y²?',
          choices: ['41', '29', '61', '81'],
          correctIndex: 0,
          explanation: 'x² + y² = (x+y)² − 2xy = 81 − 40 = 41.',
        },
        {
          id: 'amc10-a-es-2',
          prompt: 'Solve for x: 3(x − 2) = 2(x + 5) − 1',
          choices: ['15', '11', '9', '7'],
          correctIndex: 0,
          explanation:
            '3x − 6 = 2x + 9 → x = 15.',
        },
        {
          id: 'amc10-a-es-3',
          prompt: 'If 2a − b = 7 and a + 2b = 1, then a + b equals…',
          choices: ['2', '3', '4', '1'],
          correctIndex: 0,
          explanation:
            'From the first equation, b = 2a − 7. Substitute: a + 2(2a − 7) = 1 → 5a − 14 = 1 → a = 3, b = −1, so a + b = 2.',
        },
        {
          id: 'amc10-a-es-4',
          prompt: 'The positive solution to x² − 5x − 14 = 0 is…',
          choices: ['7', '2', '5', '14'],
          correctIndex: 0,
          explanation: '(x − 7)(x + 2) = 0 → x = 7 or x = −2.',
        },
        {
          id: 'amc10-a-es-5',
          prompt: 'If (x − 3)(x + 5) = (x − 3)(2x + 1), and x ≠ 3, then x = …',
          choices: ['4', '−5', '1', '0'],
          correctIndex: 0,
          explanation:
            'Cancel (x − 3): x + 5 = 2x + 1 → x = 4.',
        },
      ],
    },
    'functions-word': {
      title: 'Quiz: Functions & word problems',
      questions: [
        {
          id: 'amc10-a-fw-1',
          prompt: 'If f(x) = 3x − 4, then f(5) equals…',
          choices: ['11', '15', '7', '19'],
          correctIndex: 0,
          explanation: '3(5) − 4 = 11.',
        },
        {
          id: 'amc10-a-fw-2',
          prompt:
            'A number is tripled and then increased by 7 to get 34. What is the number?',
          choices: ['9', '7', '11', '8'],
          correctIndex: 0,
          explanation: '3n + 7 = 34 → 3n = 27 → n = 9.',
        },
        {
          id: 'amc10-a-fw-3',
          prompt: 'If g(x) = x² − 2x and g(a) = 8, which could be a?',
          choices: ['4', '1', '3', '0'],
          correctIndex: 0,
          explanation: 'a² − 2a = 8 → a² − 2a − 8 = 0 → (a−4)(a+2)=0 → a=4 or −2.',
        },
        {
          id: 'amc10-a-fw-4',
          prompt:
            'Tickets cost $8 for students and $12 for adults. 5 tickets total $48. How many adult tickets?',
          choices: ['2', '3', '1', '4'],
          correctIndex: 0,
          explanation:
            's + a = 5, 8s + 12a = 48. From first s = 5 − a → 8(5−a)+12a=48 → 40 − 8a + 12a = 48 → 4a = 8 → a = 2.',
        },
        {
          id: 'amc10-a-fw-5',
          prompt: 'If f(x) = 2x + 1 and f(g) = 15, then g equals…',
          choices: ['7', '8', '6', '14'],
          correctIndex: 0,
          explanation: '2g + 1 = 15 → g = 7.',
        },
      ],
    },
  },
  'amc10-geometry': {
    'angles-triangles': {
      title: 'Quiz: Angles & triangles',
      questions: [
        {
          id: 'amc10-g-at-1',
          prompt:
            'In triangle ABC, angle A is 50° and angle B is 60°. What is angle C?',
          choices: ['70°', '60°', '80°', '90°'],
          correctIndex: 0,
          explanation: 'Angles sum to 180° → C = 70°.',
        },
        {
          id: 'amc10-g-at-2',
          prompt:
            'An isosceles triangle has vertex angle 40°. Each base angle is…',
          choices: ['70°', '40°', '80°', '60°'],
          correctIndex: 0,
          explanation: '(180 − 40)/2 = 70°.',
        },
        {
          id: 'amc10-g-at-3',
          prompt:
            'Two parallel lines are cut by a transversal. An alternate interior angle to 110° measures…',
          choices: ['110°', '70°', '180°', '55°'],
          correctIndex: 0,
          explanation: 'Alternate interior angles are congruent → 110°.',
        },
        {
          id: 'amc10-g-at-4',
          prompt:
            'A right triangle has acute angles in the ratio 1:2. The smaller acute angle is…',
          choices: ['30°', '45°', '60°', '15°'],
          correctIndex: 0,
          explanation: 'x + 2x = 90 → x = 30°.',
        },
        {
          id: 'amc10-g-at-5',
          prompt:
            'Exterior angle of a triangle equals 100°. One remote interior angle is 35°. The other is…',
          choices: ['65°', '80°', '45°', '100°'],
          correctIndex: 0,
          explanation: 'Exterior = sum of remote interiors → 100 = 35 + x → x = 65°.',
        },
      ],
    },
    'area-length': {
      title: 'Quiz: Area & length',
      questions: [
        {
          id: 'amc10-g-al-1',
          prompt: 'Area of a triangle with base 14 and height 5 is…',
          choices: ['35', '70', '19', '28'],
          correctIndex: 0,
          explanation: '(1/2)×14×5 = 35.',
        },
        {
          id: 'amc10-g-al-2',
          prompt: 'A 6-8-10 triangle has area…',
          choices: ['24', '48', '30', '60'],
          correctIndex: 0,
          explanation: 'Right triangle (scaled 3-4-5): area (1/2)×6×8 = 24.',
        },
        {
          id: 'amc10-g-al-3',
          prompt:
            'Two triangles share the same height. Bases are 4 and 10. Ratio of areas (smaller:larger) is…',
          choices: ['2:5', '4:10', '1:2', '2:3'],
          correctIndex: 0,
          explanation: 'Same height → area ratio = base ratio = 4:10 = 2:5.',
        },
        {
          id: 'amc10-g-al-4',
          prompt: 'A square has diagonal 10. Its area is…',
          choices: ['50', '100', '25√2', '20'],
          correctIndex: 0,
          explanation: 'Diagonal s√2 = 10 → s² = 100/2 = 50.',
        },
        {
          id: 'amc10-g-al-5',
          prompt:
            'A rectangle is 12 by 5. Length of a diagonal is…',
          choices: ['13', '17', '√119', '10'],
          correctIndex: 0,
          explanation: '√(12² + 5²) = √(144+25) = √169 = 13.',
        },
      ],
    },
  },
  'amc12-algebra': {
    polynomials: {
      title: 'Quiz: Polynomials & roots',
      questions: [
        {
          id: 'amc12-a-p-1',
          prompt:
            'For x² − 7x + 10 = 0, the sum of the roots is…',
          choices: ['7', '10', '−7', '3'],
          correctIndex: 0,
          explanation: 'By Vieta, sum = 7.',
        },
        {
          id: 'amc12-a-p-2',
          prompt:
            'Product of roots of 2x² − 3x − 5 = 0 is…',
          choices: ['−5/2', '3/2', '5/2', '−3/2'],
          correctIndex: 0,
          explanation: 'Product = c/a = −5/2.',
        },
        {
          id: 'amc12-a-p-3',
          prompt: 'A possible rational root of 2x³ − x² − 7x + 6 is…',
          choices: ['1', '5', '4', '7'],
          correctIndex: 0,
          explanation:
            'By the rational root theorem, candidates are factors of 6 over factors of 2. Testing x = 1: 2 − 1 − 7 + 6 = 0.',
        },
        {
          id: 'amc12-a-p-4',
          prompt: 'If (x − 2) is a factor of x³ − 4x² + x + 6, the quotient’s constant term is…',
          choices: ['−3', '3', '−1', '1'],
          correctIndex: 0,
          explanation:
            'Synthetic division by 2: coeffs 1 | −4 | 1 | 6 → bring 1, 2, −4, −6 → quotient x² − 2x − 3, constant −3.',
        },
        {
          id: 'amc12-a-p-5',
          prompt: 'Sum of roots of x³ − 6x² + 11x − 6 = 0 is…',
          choices: ['6', '11', '−6', '1'],
          correctIndex: 0,
          explanation: 'For monic cubic, sum of roots = 6.',
        },
      ],
    },
    'exponentials-logs': {
      title: 'Quiz: Exponentials & logs',
      questions: [
        {
          id: 'amc12-a-el-1',
          prompt: 'Solve: 3^{x} = 81',
          choices: ['4', '3', '27', '5'],
          correctIndex: 0,
          explanation: '81 = 3⁴ → x = 4.',
        },
        {
          id: 'amc12-a-el-2',
          prompt: 'Solve: 2^{2x} = 2^{x+3}',
          choices: ['3', '2', '6', '1'],
          correctIndex: 0,
          explanation: '2x = x + 3 → x = 3.',
        },
        {
          id: 'amc12-a-el-3',
          prompt: 'log₁₀(1000) equals…',
          choices: ['3', '2', '4', '100'],
          correctIndex: 0,
          explanation: '10³ = 1000.',
        },
        {
          id: 'amc12-a-el-4',
          prompt: 'If 5^{x−1} = 25^{x−2}, then x equals…',
          choices: ['3', '2', '4', '1'],
          correctIndex: 0,
          explanation:
            '25 = 5² → 5^{x−1} = 5^{2(x−2)} → x − 1 = 2x − 4 → x = 3.',
        },
        {
          id: 'amc12-a-el-5',
          prompt: 'log₂(8) + log₂(4) equals…',
          choices: ['5', '6', '3', '4'],
          correctIndex: 0,
          explanation: '3 + 2 = 5, or log₂(32) = 5.',
        },
      ],
    },
  },
  'amc12-counting': {
    'permutations-combinations': {
      title: 'Quiz: Permutations & combinations',
      questions: [
        {
          id: 'amc12-c-pc-1',
          prompt: 'C(10, 2) equals…',
          choices: ['45', '90', '20', '55'],
          correctIndex: 0,
          explanation: '10×9/2 = 45.',
        },
        {
          id: 'amc12-c-pc-2',
          prompt: 'P(6, 3) equals…',
          choices: ['120', '20', '60', '720'],
          correctIndex: 0,
          explanation: '6×5×4 = 120.',
        },
        {
          id: 'amc12-c-pc-3',
          prompt:
            'Non-negative integer solutions to x + y + z = 5: how many?',
          choices: ['21', '15', '35', '10'],
          correctIndex: 0,
          explanation: 'Stars and bars: C(5+3−1, 3−1) = C(7,2) = 21.',
        },
        {
          id: 'amc12-c-pc-4',
          prompt:
            'How many ways to arrange the letters in LEVEL?',
          choices: ['30', '60', '120', '15'],
          correctIndex: 0,
          explanation: '5!/(2!2!) = 120/4 = 30 (L twice, E twice).',
        },
        {
          id: 'amc12-c-pc-5',
          prompt:
            'A committee of 4 from 9 people: how many committees include a specific person A?',
          choices: ['56', '126', '84', '36'],
          correctIndex: 0,
          explanation: 'Fix A, choose 3 more from 8: C(8,3) = 56.',
        },
      ],
    },
    probability: {
      title: 'Quiz: Probability',
      questions: [
        {
          id: 'amc12-c-pr-1',
          prompt: 'Two fair coins: P(exactly one head)?',
          choices: ['1/2', '1/4', '3/4', '1/3'],
          correctIndex: 0,
          explanation: 'HT, TH out of HH,HT,TH,TT → 2/4 = 1/2.',
        },
        {
          id: 'amc12-c-pr-2',
          prompt: 'Fair die: P(prime number)?',
          choices: ['1/2', '1/3', '2/3', '1/6'],
          correctIndex: 0,
          explanation: 'Primes on a die: 2,3,5 → 3/6 = 1/2.',
        },
        {
          id: 'amc12-c-pr-3',
          prompt:
            'Bag with 3 red and 2 blue marbles: P(both red) when drawing 2 without replacement?',
          choices: ['3/10', '9/25', '2/5', '3/5'],
          correctIndex: 0,
          explanation: 'C(3,2)/C(5,2) = 3/10.',
        },
        {
          id: 'amc12-c-pr-4',
          prompt:
            'Independent events A,B with P(A)=1/3, P(B)=1/4. P(A and B)?',
          choices: ['1/12', '7/12', '1/7', '1/2'],
          correctIndex: 0,
          explanation: '(1/3)(1/4) = 1/12.',
        },
        {
          id: 'amc12-c-pr-5',
          prompt:
            'Two fair dice: P(sum at least 11)?',
          choices: ['1/12', '1/6', '1/9', '1/18'],
          correctIndex: 0,
          explanation: 'Sums 11 or 12: (5,6),(6,5),(6,6) → 3/36 = 1/12.',
        },
      ],
    },
  },
}

export const PREP_EXAMS: Record<string, Assessment> = {
  'amc8-counting': {
    title: 'Final exam: Counting principles',
    questions: [
      {
        id: 'amc8-c-ex-1',
        prompt: 'How many even 2-digit numbers have distinct digits?',
        choices: ['41', '40', '45', '36'],
        correctIndex: 0,
        explanation:
          'Units: 0,2,4,6,8. If units=0: tens 9 choices (1–9). If units∈{2,4,6,8}: 4 choices, tens 8 choices from 1–9 except units → 9 + 32 = 41.',
      },
      {
        id: 'amc8-c-ex-2',
        prompt:
          'From 5 books, how many ways to choose 2 to take on a trip?',
        choices: ['10', '20', '5', '25'],
        correctIndex: 0,
        explanation: 'C(5,2) = 10.',
      },
      {
        id: 'amc8-c-ex-3',
        prompt:
          'How many 3-letter codes from A,B,C,D with no repeated letters?',
        choices: ['24', '64', '12', '4'],
        correctIndex: 0,
        explanation: '4×3×2 = 24.',
      },
      {
        id: 'amc8-c-ex-4',
        prompt:
          'Integers 1–20: how many are not multiples of 3?',
        choices: ['14', '13', '15', '7'],
        correctIndex: 0,
        explanation: 'Multiples of 3: 6. Not: 20 − 6 = 14.',
      },
      {
        id: 'amc8-c-ex-5',
        prompt:
          'A password is 2 characters from {1,2,3,4}, repeats allowed. How many include at least one 1?',
        choices: ['7', '8', '6', '9'],
        correctIndex: 0,
        explanation: 'Total 16. No 1: 9. At least one 1: 16 − 9 = 7.',
      },
      {
        id: 'amc8-c-ex-6',
        prompt:
          'How many ways to line up 3 of 5 students for a photo?',
        choices: ['60', '10', '120', '15'],
        correctIndex: 0,
        explanation: 'P(5,3) = 5×4×3 = 60.',
      },
    ],
  },
  'amc8-number-sense': {
    title: 'Final exam: Number sense & arithmetic',
    questions: [
      {
        id: 'amc8-n-ex-1',
        prompt: 'How many positive divisors does 100 have?',
        choices: ['9', '8', '10', '12'],
        correctIndex: 0,
        explanation: '100 = 2²×5² → (2+1)(2+1) = 9.',
      },
      {
        id: 'amc8-n-ex-2',
        prompt: 'LCM(10, 15) equals…',
        choices: ['30', '150', '5', '45'],
        correctIndex: 0,
        explanation: 'LCM = 30.',
      },
      {
        id: 'amc8-n-ex-3',
        prompt: '20% of 45 is…',
        choices: ['9', '8', '10', '11'],
        correctIndex: 0,
        explanation: '0.2 × 45 = 9.',
      },
      {
        id: 'amc8-n-ex-4',
        prompt: 'GCF(36, 60) equals…',
        choices: ['12', '6', '18', '24'],
        correctIndex: 0,
        explanation: 'GCF = 12.',
      },
      {
        id: 'amc8-n-ex-5',
        prompt: 'Simplify: 2/3 + 1/6',
        choices: ['5/6', '1/2', '3/6', '1'],
        correctIndex: 0,
        explanation: '4/6 + 1/6 = 5/6.',
      },
      {
        id: 'amc8-n-ex-6',
        prompt: 'A number leaves remainder 3 when divided by 7. Which could it be?',
        choices: ['24', '21', '14', '10'],
        correctIndex: 0,
        explanation: '24 = 3×7 + 3.',
      },
    ],
  },
  'amc10-algebra': {
    title: 'Final exam: Contest algebra',
    questions: [
      {
        id: 'amc10-a-ex-1',
        prompt: 'If x + y = 8 and xy = 15, then (x − y)² equals…',
        choices: ['4', '16', '49', '1'],
        correctIndex: 0,
        explanation: '(x+y)² − 4xy = 64 − 60 = 4.',
      },
      {
        id: 'amc10-a-ex-2',
        prompt: 'Solve: 4x − 3 = 2x + 9',
        choices: ['6', '3', '12', '−6'],
        correctIndex: 0,
        explanation: '2x = 12 → x = 6.',
      },
      {
        id: 'amc10-a-ex-3',
        prompt: 'If f(x) = 5 − 2x and f(b) = −1, then b equals…',
        choices: ['3', '2', '4', '−3'],
        correctIndex: 0,
        explanation: '5 − 2b = −1 → −2b = −6 → b = 3.',
      },
      {
        id: 'amc10-a-ex-4',
        prompt: 'Positive root of x² − x − 12 = 0 is…',
        choices: ['4', '3', '6', '2'],
        correctIndex: 0,
        explanation: '(x−4)(x+3)=0 → x=4.',
      },
      {
        id: 'amc10-a-ex-5',
        prompt: 'System: x + y = 5 and x − y = 1. Then x equals…',
        choices: ['3', '2', '4', '1'],
        correctIndex: 0,
        explanation: 'Add the equations: 2x = 6 → x = 3.',
      },
      {
        id: 'amc10-a-ex-6',
        prompt: 'If 2(m − 4) = 3m + 1, then m equals…',
        choices: ['−9', '−7', '9', '7'],
        correctIndex: 0,
        explanation: '2m − 8 = 3m + 1 → −8 − 1 = 3m − 2m → m = −9.',
      },
    ],
  },
  'amc10-geometry': {
    title: 'Final exam: Contest geometry',
    questions: [
      {
        id: 'amc10-g-ex-1',
        prompt: 'Triangle angles 2x, 3x, 4x. The largest angle is…',
        choices: ['80°', '60°', '90°', '72°'],
        correctIndex: 0,
        explanation: '9x = 180 → x = 20 → largest 80°.',
      },
      {
        id: 'amc10-g-ex-2',
        prompt: 'Area of a rectangle 9 by 4 is…',
        choices: ['36', '26', '18', '13'],
        correctIndex: 0,
        explanation: '9 × 4 = 36.',
      },
      {
        id: 'amc10-g-ex-3',
        prompt: 'A 5-12-13 triangle has area…',
        choices: ['30', '60', '32.5', '65'],
        correctIndex: 0,
        explanation: '(1/2)×5×12 = 30.',
      },
      {
        id: 'amc10-g-ex-4',
        prompt:
          'Similar triangles with scale factor 3:1. Ratio of areas is…',
        choices: ['9:1', '3:1', '6:1', '√3:1'],
        correctIndex: 0,
        explanation: 'Areas scale by the square of the scale factor.',
      },
      {
        id: 'amc10-g-ex-5',
        prompt: 'Square side 6: diagonal length is…',
        choices: ['6√2', '12', '3√2', '36'],
        correctIndex: 0,
        explanation: 's√2 = 6√2.',
      },
      {
        id: 'amc10-g-ex-6',
        prompt:
          'Isosceles triangle with base angles 55° each. Vertex angle is…',
        choices: ['70°', '55°', '110°', '75°'],
        correctIndex: 0,
        explanation: '180 − 110 = 70°.',
      },
    ],
  },
  'amc12-algebra': {
    title: 'Final exam: Advanced algebra',
    questions: [
      {
        id: 'amc12-a-ex-1',
        prompt: 'Sum of roots of x² − 9x + 14 = 0 is…',
        choices: ['9', '14', '−9', '5'],
        correctIndex: 0,
        explanation: 'Vieta: sum = 9.',
      },
      {
        id: 'amc12-a-ex-2',
        prompt: 'Solve: 4^x = 8',
        choices: ['3/2', '2', '3', '1/2'],
        correctIndex: 0,
        explanation: '(2²)^x = 2³ → 2^{2x} = 2³ → 2x = 3 → x = 3/2.',
      },
      {
        id: 'amc12-a-ex-3',
        prompt: 'Product of roots of x² + 5x − 6 = 0 is…',
        choices: ['−6', '5', '6', '−5'],
        correctIndex: 0,
        explanation: 'Product = −6.',
      },
      {
        id: 'amc12-a-ex-4',
        prompt: 'log₃(27) equals…',
        choices: ['3', '9', '2', '27'],
        correctIndex: 0,
        explanation: '3³ = 27.',
      },
      {
        id: 'amc12-a-ex-5',
        prompt: 'If 2^{x} · 2^{3} = 2^{7}, then x equals…',
        choices: ['4', '10', '3', '21'],
        correctIndex: 0,
        explanation: '2^{x+3} = 2^7 → x = 4.',
      },
      {
        id: 'amc12-a-ex-6',
        prompt: 'A root of x³ − 3x² − x + 3 = 0 is…',
        choices: ['1', '2', '0', '−1'],
        correctIndex: 0,
        explanation: 'x=1: 1 − 3 − 1 + 3 = 0.',
      },
    ],
  },
  'amc12-counting': {
    title: 'Final exam: Counting & probability',
    questions: [
      {
        id: 'amc12-c-ex-1',
        prompt: 'C(8, 3) equals…',
        choices: ['56', '336', '24', '28'],
        correctIndex: 0,
        explanation: '8×7×6 / 6 = 56.',
      },
      {
        id: 'amc12-c-ex-2',
        prompt: 'P(5, 2) equals…',
        choices: ['20', '10', '25', '60'],
        correctIndex: 0,
        explanation: '5×4 = 20.',
      },
      {
        id: 'amc12-c-ex-3',
        prompt:
          'Non-negative solutions to w + x + y = 4: how many?',
        choices: ['15', '12', '10', '35'],
        correctIndex: 0,
        explanation: 'C(4+3−1, 2) = C(6,2) = 15.',
      },
      {
        id: 'amc12-c-ex-4',
        prompt: 'Fair die twice: P(sum is 4)?',
        choices: ['1/12', '1/9', '1/6', '3/36'],
        correctIndex: 0,
        explanation: '(1,3),(2,2),(3,1) → 3/36 = 1/12.',
      },
      {
        id: 'amc12-c-ex-5',
        prompt:
          'Bag: 4 green, 2 yellow. Draw 2 without replacement. P(both green)?',
        choices: ['2/5', '4/9', '1/3', '4/6'],
        correctIndex: 0,
        explanation: 'C(4,2)/C(6,2) = 6/15 = 2/5.',
      },
      {
        id: 'amc12-c-ex-6',
        prompt: 'Arrangements of the letters in BOOK?',
        choices: ['12', '24', '6', '4'],
        correctIndex: 0,
        explanation: '4!/2! = 12 (O repeats).',
      },
    ],
  },
}
