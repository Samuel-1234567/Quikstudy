import type { Assessment, Question } from './assessments'
import type { AmcExam } from './prep'
import { AMC_EXAM_LABELS } from './prep'

export type PrepMockExam = {
  id: AmcExam
  title: string
  description: string
  /** Official working time in minutes (AMC 8: 40; AMC 10/12: 75). */
  timeMinutes: number
  assessment: Assessment
}

function q(
  id: string,
  prompt: string,
  choices: string[],
  correctIndex: number,
  explanation: string,
): Question {
  return { id, prompt, choices, correctIndex, explanation }
}

const AMC8_QUESTIONS: Question[] = [
  q(
    'mock-amc8-1',
    'The product of three consecutive positive integers is 8 times their sum. What is the middle integer?',
    ['5', '4', '6', '7', '8'],
    0,
    'Let them be n−1, n, n+1. Then n(n²−1)=24n ⇒ n=5.',
  ),
  q(
    'mock-amc8-2',
    'A square is inscribed in a circle of radius 6. What is the area inside the circle but outside the square?',
    ['36π − 72', '36π − 36', '36π − 48', '18π − 72', '72π − 36'],
    0,
    'The square’s diagonal is 12, so its area is 72. Circle area is 36π.',
  ),
  q(
    'mock-amc8-3',
    'How many positive 3-digit integers have digits whose product is 24?',
    ['21', '18', '24', '27', '15'],
    0,
    'Ordered digit triples from 1–9 multiplying to 24: perms of (1,3,8), (1,4,6), (2,3,4), (2,2,6) → 21.',
  ),
  q(
    'mock-amc8-4',
    'A bag has 5 red, 4 blue, and 3 green marbles. Two are drawn without replacement. What is P(same color)?',
    ['19/66', '1/3', '17/66', '7/22', '5/18'],
    0,
    'C(12,2)=66. Same color: C(5,2)+C(4,2)+C(3,2)=19.',
  ),
  q(
    'mock-amc8-5',
    'What is the units digit of 7²⁰²³ − 3²⁰²³?',
    ['6', '4', '0', '8', '2'],
    0,
    'For exponents ≡3 (mod 4), 7ⁿ ends in 3 and 3ⁿ ends in 7, so the difference ends in 6.',
  ),
  q(
    'mock-amc8-6',
    'How many positive integers ≤ 1000 are divisible by 2, 3, or 5?',
    ['734', '700', '766', '800', '667'],
    0,
    'Inclusion–exclusion: 500+333+200 − 166−100−66 + 33 = 734.',
  ),
  q(
    'mock-amc8-7',
    'What is the measure of the angle between the hour and minute hands at 3:40?',
    ['130°', '120°', '135°', '150°', '110°'],
    0,
    'Hour hand at 110°, minute hand at 240°, difference 130°.',
  ),
  q(
    'mock-amc8-8',
    'What is the sum of all odd positive divisors of 360?',
    ['78', '60', '90', '45', '120'],
    0,
    'Odd divisors come from 3²·5: 1,3,9,5,15,45. Sum = 78.',
  ),
  q(
    'mock-amc8-9',
    'Evaluate 1 / (1 + 1/(2 + 1/(3 + 1/4))).',
    ['30/43', '4/7', '3/4', '24/35', '5/7'],
    0,
    'The continued fraction simplifies to 30/43.',
  ),
  q(
    'mock-amc8-10',
    'Using only 4-cent and 7-cent stamps, what is the largest postage that cannot be made exactly?',
    ['17', '13', '19', '23', '11'],
    0,
    'Frobenius number for coprime 4 and 7 is 4·7 − 4 − 7 = 17.',
  ),
  q(
    'mock-amc8-11',
    'A 5×5 grid of unit squares is drawn. How many rectangles of any size appear?',
    ['225', '150', '100', '200', '250'],
    0,
    'Choose 2 of 6 horizontal and 2 of 6 vertical lines: C(6,2)² = 225.',
  ),
  q(
    'mock-amc8-12',
    'A triangle has side lengths 13, 14, and 15. What is its area?',
    ['84', '90', '96', '78', '105'],
    0,
    'Heron with s=21: √(21·8·7·6)=84.',
  ),
  q(
    'mock-amc8-13',
    'How many positive integers less than 1000 have digit sum 9?',
    ['55', '45', '54', '66', '36'],
    0,
    'Nonnegative digit solutions to a+b+c=9 (leading zeros allowed): C(11,2)=55, all corresponding to integers 1–999.',
  ),
  q(
    'mock-amc8-14',
    'An isosceles triangle has base 10 and equal sides 13. What is its area?',
    ['60', '65', '55', '50', '72'],
    0,
    'Altitude √(169−25)=12; area = 60.',
  ),
  q(
    'mock-amc8-15',
    'How many squares can be formed using four points from a 3×3 lattice as vertices?',
    ['9', '6', '5', '8', '4'],
    0,
    'Five axis-aligned squares and four tilted side-√2 squares.',
  ),
  q(
    'mock-amc8-16',
    'What is the median of the first 11 prime numbers?',
    ['13', '11', '17', '12', '19'],
    0,
    'The sixth prime in 2,3,5,7,11,13,… is 13.',
  ),
  q(
    'mock-amc8-17',
    'A sequence satisfies a₁=1, a₂=2, and aₙ=aₙ₋₁+2aₙ₋₂ for n≥3. What is a₆?',
    ['32', '16', '24', '20', '28'],
    0,
    'a₃=4, a₄=8, a₅=16, a₆=32.',
  ),
  q(
    'mock-amc8-18',
    'Two fair dice are rolled. What is P(the product of the faces is a perfect square)?',
    ['2/9', '1/4', '7/36', '5/18', '1/3'],
    0,
    '8 favorable outcomes out of 36.',
  ),
  q(
    'mock-amc8-19',
    'How many positive divisors n of 120 also satisfy that n+1 divides 120?',
    ['5', '4', '6', '3', '7'],
    0,
    'Consecutive divisor pairs: (1,2),(2,3),(3,4),(4,5),(5,6).',
  ),
  q(
    'mock-amc8-20',
    'What is the remainder when 1!+2!+⋯+10! is divided by 10?',
    ['3', '0', '1', '5', '7'],
    0,
    'n! for n≥5 ends in 0; units come from 1!+2!+3!+4!=33.',
  ),
  q(
    'mock-amc8-21',
    'Ana and Ben run opposite ways on a 400 m track at 5 m/s and 3 m/s from the same point. After how many seconds do they meet for the third time?',
    ['150', '100', '120', '200', '80'],
    0,
    'Relative speed 8 m/s; third meeting after 1200 m → 150 s.',
  ),
  q(
    'mock-amc8-22',
    'How many ordered pairs of positive integers (x,y) satisfy x² + y² = 50?',
    ['3', '2', '4', '1', '5'],
    0,
    '(1,7), (5,5), and (7,1).',
  ),
  q(
    'mock-amc8-23',
    'How many integers from 1 to 100 leave remainder 1 when divided by 4 and remainder 2 when divided by 5?',
    ['5', '4', '6', '3', '8'],
    0,
    'Such integers are 17,37,57,77,97.',
  ),
  q(
    'mock-amc8-24',
    'A 3×3×3 cube is painted on the outside and cut into 27 unit cubes. How many unit cubes have paint on exactly two faces?',
    ['12', '8', '6', '18', '24'],
    0,
    'One edge-center cube on each of 12 edges.',
  ),
  q(
    'mock-amc8-25',
    'Evaluate 1/(1·2) + 1/(2·3) + ⋯ + 1/(9·10).',
    ['9/10', '1', '4/5', '5/6', '11/12'],
    0,
    'Telescoping: (1−1/2)+(1/2−1/3)+⋯+(1/9−1/10)=1−1/10=9/10.',
  ),
]

const AMC10_QUESTIONS: Question[] = [
  q(
    'mock-amc10-1',
    'If x + y = 12 and xy = 32, what is x² + y²?',
    ['80', '144', '64', '96', '112'],
    0,
    '(x+y)² − 2xy = 144 − 64 = 80.',
  ),
  q(
    'mock-amc10-2',
    'How many positive integers n ≤ 100 satisfy gcd(n,100)=1?',
    ['40', '50', '36', '60', '25'],
    0,
    'φ(100)=100·(1−1/2)·(1−1/5)=40.',
  ),
  q(
    'mock-amc10-3',
    'A right triangle has legs 9 and 12. What is the altitude to the hypotenuse?',
    ['7.2', '6', '5.4', '10.8', '15'],
    0,
    'Hypotenuse 15; area 54 = (1/2)·15·h ⇒ h=7.2.',
  ),
  q(
    'mock-amc10-4',
    'Solve 2^{x+1} = 8^{x−1}.',
    ['2', '3', '1', '4', '0'],
    0,
    '2^{x+1}=2^{3x−3} ⇒ x+1=3x−3 ⇒ x=2.',
  ),
  q(
    'mock-amc10-5',
    'How many subsets of {1,2,3,4,5,6} have even element-sum?',
    ['32', '31', '16', '30', '64'],
    0,
    'Exactly half of the 64 subsets have even sum: 32.',
  ),
  q(
    'mock-amc10-6',
    'In △ABC with AB=AC and ∠BAC=40°, point D on BC makes AD the angle bisector. What is ∠ADB?',
    ['90°', '70°', '80°', '100°', '110°'],
    0,
    'Base angles are 70°. In △ABD the angles are 20°, 70°, and 90°.',
  ),
  q(
    'mock-amc10-7',
    'How many ordered pairs of integers (x,y) satisfy |x| + |y| = 5?',
    ['20', '16', '24', '12', '25'],
    0,
    'On each of 4 rays from an axis intercept there are 5 nonzero steps, totaling 20.',
  ),
  q(
    'mock-amc10-8',
    'What is the remainder when 2¹⁰⁰ is divided by 13?',
    ['3', '1', '2', '4', '8'],
    0,
    'Order of 2 mod 13 is 12, and 100 ≡ 4 (mod 12), so 2⁴ ≡ 3.',
  ),
  q(
    'mock-amc10-9',
    'A circle has circumference 20π. What is its area?',
    ['100π', '20π', '400π', '10π', '40π'],
    0,
    'Radius 10 ⇒ area 100π.',
  ),
  q(
    'mock-amc10-10',
    'Quadratic with roots 2+√3 and 2−√3 is x² − 4x + 1 = 0. What is x₁² + x₂²?',
    ['14', '16', '12', '10', '8'],
    0,
    '(x₁+x₂)² − 2x₁x₂ = 16 − 2 = 14.',
  ),
  q(
    'mock-amc10-11',
    'Two fair dice are rolled. What is P(sum is 8)?',
    ['5/36', '1/6', '7/36', '1/8', '1/9'],
    0,
    'Five outcomes: (2,6),(3,5),(4,4),(5,3),(6,2).',
  ),
  q(
    'mock-amc10-12',
    'Lines y=2x+1 and y=−x+7 intersect at (a,b). What is a+b?',
    ['7', '5', '9', '3', '6'],
    0,
    'Intersection (2,5); sum 7.',
  ),
  q(
    'mock-amc10-13',
    'How many positive 3-digit integers are divisible by 9 but not by 6?',
    ['50', '100', '45', '33', '55'],
    0,
    '100 multiples of 9; 50 of those are multiples of 18. Difference 50.',
  ),
  q(
    'mock-amc10-14',
    'Sequence a₁=3, aₙ₊₁=2aₙ−1. What is a₄?',
    ['17', '11', '9', '23', '15'],
    0,
    'a₂=5, a₃=9, a₄=17.',
  ),
  q(
    'mock-amc10-15',
    'How many positive integers n ≤ 1000 have exactly three positive divisors?',
    ['11', '10', '12', '9', '15'],
    0,
    'Exactly three divisors iff n=p² for prime p. Primes p with p²≤1000: eleven values.',
  ),
  q(
    'mock-amc10-16',
    'How many positive integers less than 200 are divisible by 15?',
    ['13', '12', '14', '15', '10'],
    0,
    '⌊199/15⌋=13.',
  ),
  q(
    'mock-amc10-17',
    'If (x−4)(x+1)=(x−4)(3−x) and x≠4, what is x?',
    ['1', '2', '3', '−1', '0'],
    0,
    'Cancel: x+1=3−x ⇒ x=1.',
  ),
  q(
    'mock-amc10-18',
    'A regular hexagon has side length 6. What is its area?',
    ['54√3', '36√3', '72√3', '108', '36'],
    0,
    'Area = (3√3/2)s² = 54√3.',
  ),
  q(
    'mock-amc10-19',
    'What is P(a randomly chosen positive divisor of 60 is even)?',
    ['2/3', '3/4', '1/2', '5/6', '4/5'],
    0,
    '60 has 12 divisors, 4 odd ⇒ 8 even ⇒ 8/12=2/3.',
  ),
  q(
    'mock-amc10-20',
    'Solve |2x−5|=9. The product of the solutions is…',
    ['−14', '14', '−7', '7', '0'],
    0,
    'x=7 or x=−2; product −14.',
  ),
  q(
    'mock-amc10-21',
    'Five consecutive integers have mean 23. What is the largest?',
    ['25', '27', '24', '26', '23'],
    0,
    'The middle integer is 23, so the integers are 21 through 25.',
  ),
  q(
    'mock-amc10-22',
    'How many distinct rearrangements of the letters in BOOK exist?',
    ['12', '24', '6', '4', '8'],
    0,
    '4!/2!=12.',
  ),
  q(
    'mock-amc10-23',
    'If 3ˣ=81, what is 9^{x/2}?',
    ['81', '9', '27', '3', '243'],
    0,
    'x=4 and 9²=81.',
  ),
  q(
    'mock-amc10-24',
    'A 5-12-13 triangle: length of the altitude to the side of length 13?',
    ['60/13', '5', '6', '12/5', '30/13'],
    0,
    'Area 30 = (1/2)·13·h ⇒ h=60/13.',
  ),
  q(
    'mock-amc10-25',
    '∑_{k=1}^{n} k·C(n,k) for n=6 equals…',
    ['192', '64', '128', '256', '96'],
    0,
    'Identity: n·2^{n−1}=6·32=192.',
  ),
]

const AMC12_QUESTIONS: Question[] = [
  q(
    'mock-amc12-1',
    'For x²−5x+6=0, the product of the roots is…',
    ['6', '5', '−6', '1', '−5'],
    0,
    'By Vieta, product = 6.',
  ),
  q(
    'mock-amc12-2',
    'How many positive divisors does 840 have?',
    ['32', '24', '28', '36', '16'],
    0,
    '840=2³·3·5·7 ⇒ (3+1)(1+1)³=32.',
  ),
  q(
    'mock-amc12-3',
    'Solve log₂(x−1)+log₂(x+1)=3 for x>1.',
    ['3', '√8', '2', '4', '√7'],
    0,
    'log₂(x²−1)=3 ⇒ x²−1=8 ⇒ x=3.',
  ),
  q(
    'mock-amc12-4',
    'Number of injective functions from a 4-element set to a 6-element set?',
    ['360', '720', '15', '1296', '24'],
    0,
    'P(6,4)=6·5·4·3=360.',
  ),
  q(
    'mock-amc12-5',
    'If i=√(−1), then i²⁰ + i²¹ equals…',
    ['1 + i', '0', '−1', 'i', '1 − i'],
    0,
    'i²⁰=1 and i²¹=i.',
  ),
  q(
    'mock-amc12-6',
    'Geometric sequence with first term 5 and ratio 2: 6th term?',
    ['160', '80', '320', '64', '100'],
    0,
    '5·2⁵=160.',
  ),
  q(
    'mock-amc12-7',
    'Remainder when x³−2x+4 is divided by x−1?',
    ['3', '1', '5', '−1', '2'],
    0,
    'Remainder theorem: 1−2+4=3.',
  ),
  q(
    'mock-amc12-8',
    'Two fair coins: given at least one heads, P(both heads)?',
    ['1/3', '1/2', '1/4', '2/3', '1'],
    0,
    'Condition on {HH,HT,TH}: probability of HH is 1/3.',
  ),
  q(
    'mock-amc12-9',
    'Sum of infinite geometric series with first term 6 and ratio 1/3?',
    ['9', '8', '12', '18', '6'],
    0,
    'S=a/(1−r)=9.',
  ),
  q(
    'mock-amc12-10',
    'Nonnegative integer solutions to x+y+z=10?',
    ['66', '45', '55', '36', '120'],
    0,
    'Stars and bars: C(12,2)=66.',
  ),
  q(
    'mock-amc12-11',
    'If sinθ=3/5 in quadrant I, cosθ equals…',
    ['4/5', '3/4', '5/4', '√2/2', '1/5'],
    0,
    '3-4-5 triangle.',
  ),
  q(
    'mock-amc12-12',
    'Inverse of f(x)=2x−7 is…',
    ['(x + 7)/2', '(x − 7)/2', '2x + 7', '7 − 2x', 'x/2 + 7'],
    0,
    'Solve y=2x−7 for x.',
  ),
  q(
    'mock-amc12-13',
    'How many trailing zeros does 100! have?',
    ['24', '20', '22', '25', '18'],
    0,
    '⌊100/5⌋+⌊100/25⌋=20+4=24.',
  ),
  q(
    'mock-amc12-14',
    'Ellipse x²/25 + y²/9 = 1 has eccentricity…',
    ['4/5', '3/5', '5/4', '9/25', '√2/2'],
    0,
    'c²=16 ⇒ e=c/a=4/5.',
  ),
  q(
    'mock-amc12-15',
    '∑_{k=1}^{5} k² equals…',
    ['55', '30', '45', '25', '60'],
    0,
    'n(n+1)(2n+1)/6 at n=5 equals 55.',
  ),
  q(
    'mock-amc12-16',
    'If sinθ + cosθ = 1/2, then sinθ·cosθ equals…',
    ['−3/8', '−1/4', '1/8', '−1/8', '3/8'],
    0,
    '(sin+cos)²=1/4=1+2sin cos ⇒ sin cos = −3/8.',
  ),
  q(
    'mock-amc12-17',
    'f(x)=x³−3x+1. What is f′(2)?',
    ['9', '7', '12', '5', '1'],
    0,
    'f′(x)=3x²−3 ⇒ f′(2)=9.',
  ),
  q(
    'mock-amc12-18',
    'Sum of 1 + 1/2 + 1/4 + 1/8 + ⋯ equals…',
    ['2', '1', '3/2', '4', '∞'],
    0,
    'Geometric series with ratio 1/2 sums to 2.',
  ),
  q(
    'mock-amc12-19',
    'Determinant of [[2,3],[1,4]]?',
    ['5', '8', '11', '−1', '2'],
    0,
    '2·4−3·1=5.',
  ),
  q(
    'mock-amc12-20',
    'If cosθ=−3/5 in quadrant II, sinθ equals…',
    ['4/5', '−4/5', '3/5', '−3/5', '5/4'],
    0,
    'sin is positive in QII: 4/5.',
  ),
  q(
    'mock-amc12-21',
    'Committees of 4 from 9 people where two fixed people are not both included?',
    ['105', '126', '70', '84', '56'],
    0,
    'C(9,4)−C(7,2)=126−21=105.',
  ),
  q(
    'mock-amc12-22',
    'Solve log₃(x)+log₃(x−2)=1 for x>2.',
    ['3', '2', '1', '9', '√3'],
    0,
    'x(x−2)=3 ⇒ x=3.',
  ),
  q(
    'mock-amc12-23',
    '(1+i)⁶ equals…',
    ['−8i', '8i', '−8', '8', '4i'],
    0,
    'Polar form: magnitude 8 at angle 270° ⇒ −8i.',
  ),
  q(
    'mock-amc12-24',
    'Line through (0,4) perpendicular to y=2x−1 has equation…',
    ['y = −(1/2)x + 4', 'y = 2x + 4', 'y = −2x + 4', 'y = (1/2)x + 4', 'y = −x + 4'],
    0,
    'Perpendicular slope −1/2.',
  ),
  q(
    'mock-amc12-25',
    'Coefficient of x³ in (1 + x + x²)³?',
    ['7', '6', '10', '9', '3'],
    0,
    'Number of ordered triples (i,j,k)∈{0,1,2}³ with i+j+k=3 is 7.',
  ),
]

export const PREP_MOCK_EXAMS: PrepMockExam[] = [
  {
    id: 'amc8',
    title: 'AMC 8 Mock Exam',
    description:
      'A full-length 25-question contest mock — multi-step AMC 8 difficulty, 40 minutes.',
    timeMinutes: 40,
    assessment: {
      title: 'AMC 8 Mock Exam',
      questions: AMC8_QUESTIONS,
    },
  },
  {
    id: 'amc10',
    title: 'AMC 10 Mock Exam',
    description:
      'A full-length 25-question contest mock — AMC 10 difficulty, 75 minutes.',
    timeMinutes: 75,
    assessment: {
      title: 'AMC 10 Mock Exam',
      questions: AMC10_QUESTIONS,
    },
  },
  {
    id: 'amc12',
    title: 'AMC 12 Mock Exam',
    description:
      'A full-length 25-question contest mock — AMC 12 difficulty, 75 minutes.',
    timeMinutes: 75,
    assessment: {
      title: 'AMC 12 Mock Exam',
      questions: AMC12_QUESTIONS,
    },
  },
]

export function getPrepMockExam(id: string): PrepMockExam | undefined {
  return PREP_MOCK_EXAMS.find((exam) => exam.id === id)
}

export function getPrepMockExams(filter: AmcExam | 'all' = 'all'): PrepMockExam[] {
  if (filter === 'all') return PREP_MOCK_EXAMS
  return PREP_MOCK_EXAMS.filter((exam) => exam.id === filter)
}

export function prepMockProgressId(examId: AmcExam): string {
  return `prep-mock-${examId}`
}

export function prepMockExamLabel(examId: AmcExam): string {
  return AMC_EXAM_LABELS[examId]
}
