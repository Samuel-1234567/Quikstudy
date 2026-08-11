import { PREP_EXAMS, PREP_QUIZZES } from './prepAssessments'

export type Question = {
  id: string
  prompt: string
  choices: string[]
  correctIndex: number
  explanation: string
}

export type Assessment = {
  title: string
  questions: Question[]
}

/** Quizzes shown after completing the given stage (between stages). */
export const QUIZZES: Record<string, Record<string, Assessment>> = {
  "algebra-expressions": {
    "variables": {
          title: "Quiz: Variables & expressions",
          questions: [
            {
              id: "alg-v-1",
              prompt: "If a = 3b + 2, b = 2c − 5, and c = 4, what is the value of (a − 2b)² + c?",
              choices: [
                "29",
                "25",
                "33",
                "16",
              ],
              correctIndex: 0,
              explanation: "Substitute inward: c = 4 → b = 3 → a = 11. Then (a − 2b)² + c = (11 − 6)² + 4 = 25 + 4 = 29. Stopping at (a − 2b)² alone yields 25.",
            },
            {
              id: "alg-v-2",
              prompt: "Simplify: 3[2(x − 4) − 5] − 2[3 − 4(x + 1)]",
              choices: [
                "14x − 37",
                "14x − 41",
                "6x − 37",
                "14x − 35",
              ],
              correctIndex: 0,
              explanation: "Innermost first: 2(x − 4) − 5 = 2x − 13 and 3 − 4(x + 1) = −1 − 4x. Then 3(2x − 13) − 2(−1 − 4x) = 6x − 39 + 2 + 8x = 14x − 37. Forgetting to distribute the outer −2 across (−1 − 4x) often yields 6x − 37 or 14x − 41.",
            },
            {
              id: "alg-v-3",
              prompt: "Which expression is equivalent to 4(x − 3) − 2(2x + 1) + 5?",
              choices: [
                "−9",
                "−7",
                "x − 9",
                "−x − 9",
              ],
              correctIndex: 0,
              explanation: "4x − 12 − 4x − 2 + 5 = −9. The x terms cancel. Mishandling −2(2x + 1) as −4x + 2 leaves a nonzero x term or the constant −7.",
            },
            {
              id: "alg-v-4",
              prompt: "If n is an odd integer, which expression is always divisible by 8?",
              choices: [
                "n² − 1",
                "n² + 1",
                "2n + 2",
                "n(n + 2)",
              ],
              correctIndex: 0,
              explanation: "Odd n = 2k + 1 ⇒ n² − 1 = (n − 1)(n + 1) = 2k(2k + 2) = 4k(k + 1). Among any two consecutive integers k and k + 1, one is even, so the product is divisible by 8. n² + 1 is only guaranteed even; 2(n + 1) is divisible by 4 but not always by 8; n(n + 2) multiplies two odds.",
            },
            {
              id: "alg-v-5",
              prompt: "Evaluate 3x² − 2x(x − 5) + 4 when x = −3.",
              choices: [
                "−17",
                "−7",
                "13",
                "31",
              ],
              correctIndex: 0,
              explanation: "3(9) − 2(−3)(−8) + 4 = 27 − 48 + 4 = −17. The product (−3)(−8) = +24, then −2 · 24 = −48. Sign errors on that product commonly produce −7 or 31.",
            },
          ],
        },
    "equations": {
          title: "Quiz: Solving equations",
          questions: [
            {
              id: "alg-e-1",
              prompt: "Solve: 3(2x − 5) + 4 = 2(4x + 1) − 3",
              choices: [
                "x = −5",
                "x = −3",
                "x = 5",
                "x = 3",
              ],
              correctIndex: 0,
              explanation: "6x − 15 + 4 = 8x + 2 − 3 → 6x − 11 = 8x − 1 → −10 = 2x → x = −5. Dropping a sign when distributing often yields x = 3 or x = 5.",
            },
            {
              id: "alg-e-2",
              prompt: "Solve: (2x − 3)/5 = (x + 4)/3",
              choices: [
                "x = 29",
                "x = 23",
                "x = 17",
                "x = 11",
              ],
              correctIndex: 0,
              explanation: "Cross-multiply: 3(2x − 3) = 5(x + 4) → 6x − 9 = 5x + 20 → x = 29. Swapping the multipliers produces nearby wrong roots.",
            },
            {
              id: "alg-e-3",
              prompt: "Solve: 4(x + 2) − 3(2x − 1) = x + 17",
              choices: [
                "x = −2",
                "x = 2",
                "x = −4",
                "x = 0",
              ],
              correctIndex: 0,
              explanation: "4x + 8 − 6x + 3 = x + 17 → −2x + 11 = x + 17 → −3x = 6 → x = −2. Treating −3(2x − 1) as −6x − 3 prevents correct cancellation.",
            },
            {
              id: "alg-e-4",
              prompt: "Solve: 1/(x − 2) = 3/(2x + 1), where x ≠ 2 and 2x + 1 ≠ 0.",
              choices: [
                "x = 7",
                "x = −7",
                "x = 5",
                "x = 1",
              ],
              correctIndex: 0,
              explanation: "Cross-multiply: 2x + 1 = 3(x − 2) → 2x + 1 = 3x − 6 → x = 7. Solving 2x + 1 = 3(x + 2) instead yields a wrong root near the distractors.",
            },
            {
              id: "alg-e-5",
              prompt: "If 3x − 5 = 2x + 9, which substitution correctly verifies the solution in the original equation?",
              choices: [
                "3(14) − 5 = 2(14) + 9",
                "3(4) − 5 = 2(4) + 9",
                "3(14) − 5 = 2(14) − 9",
                "3(−14) − 5 = 2(−14) + 9",
              ],
              correctIndex: 0,
              explanation: "3x − 5 = 2x + 9 → x = 14. Only substituting x = 14 into both sides confirms 37 = 37.",
            },
          ],
        }
  },
  "algebra-graphs": {
    "inequalities": {
          title: "Quiz: Inequalities",
          questions: [
            {
              id: "alg-i-1",
              prompt: "Solve: 3 − 2(4 − x) ≤ 5x + 1",
              choices: [
                "x ≥ −2",
                "x ≤ −2",
                "x ≥ 2",
                "x ≤ 2",
              ],
              correctIndex: 0,
              explanation: "3 − 8 + 2x ≤ 5x + 1 → −5 + 2x ≤ 5x + 1 → −6 ≤ 3x → x ≥ −2. Distributing −2 as −8 − 2x flips the variable side and reverses the solution.",
            },
            {
              id: "alg-i-2",
              prompt: "Which compound describes numbers that satisfy both x > −3 and x ≤ 4?",
              choices: [
                "−3 < x ≤ 4",
                "−3 ≤ x < 4",
                "x < −3 or x ≥ 4",
                "−3 ≤ x ≤ 4",
              ],
              correctIndex: 0,
              explanation: "Both conditions must hold simultaneously: strictly greater than −3 and at most 4, written −3 < x ≤ 4.",
            },
            {
              id: "alg-i-3",
              prompt: "Solve: −3(2x + 1) > 4x − 15",
              choices: [
                "x < 12/7",
                "x > 12/7",
                "x < −12/7",
                "x > −12/7",
              ],
              correctIndex: 0,
              explanation: "−6x − 3 > 4x − 15 → −7x > −12. Divide by −7 and reverse: x < 12/7. Forgetting to reverse after dividing by a negative yields x > 12/7.",
            },
            {
              id: "alg-i-4",
              prompt: "Which value is a solution of −3x + 6 ≤ 15 but not of −3x + 6 < 15?",
              choices: [
                "x = −3",
                "x = −2",
                "x = 3",
                "x = 0",
              ],
              correctIndex: 0,
              explanation: "−3x + 6 = 15 → −3x = 9 → x = −3. Equality is allowed by ≤ but excluded by <.",
            },
            {
              id: "alg-i-5",
              prompt: "A shop charges a $5 setup fee plus $0.20 per page. You can spend at most $11. Which statement is correct?",
              choices: [
                "5 + 0.20p ≤ 11, so the greatest whole number of pages is 30",
                "5 + 0.20p < 11, so the greatest whole number of pages is 30",
                "5 + 0.20p ≤ 11, so the greatest whole number of pages is 29",
                "0.20p − 5 ≤ 11, so the greatest whole number of pages is 80",
              ],
              correctIndex: 0,
              explanation: "“At most $11” means ≤: 5 + 0.20p ≤ 11 → p ≤ 30. Using a strict inequality wrongly excludes spending exactly $11.",
            },
          ],
        }
  },
  "geometry-figures": {
    "shapes": {
          title: "Quiz: Shapes & properties",
          questions: [
            {
              id: "geo-s-1",
              prompt: "A parallelogram has adjacent sides 7 and 10. Which statement must be true?",
              choices: [
                "Opposite sides are congruent and parallel",
                "Its diagonals are congruent",
                "All angles are right angles",
                "Its diagonals are always perpendicular",
              ],
              correctIndex: 0,
              explanation: "By definition, opposite sides of a parallelogram are congruent and parallel. Congruent diagonals require a rectangle; perpendicular diagonals require a rhombus; right angles require a rectangle.",
            },
            {
              id: "geo-s-2",
              prompt: "Which statement is always true?",
              choices: [
                "Every square is a rhombus and a rectangle",
                "Every rectangle is a rhombus",
                "Every rhombus is a square",
                "Every parallelogram is a square",
              ],
              correctIndex: 0,
              explanation: "A square has four equal sides (rhombus) and four right angles (rectangle). The converses are false.",
            },
            {
              id: "geo-s-3",
              prompt: "A regular hexagon has side length 6. A second regular hexagon has area equal to 1/4 of the first. What is the second hexagon’s side length?",
              choices: [
                "3",
                "2",
                "1.5",
                "4",
              ],
              correctIndex: 0,
              explanation: "For similar figures, area scales with the square of the side ratio. Area ratio 1/4 ⇒ side ratio 1/2 ⇒ side 3. Taking one-fourth of the side (instead of the square root of the area ratio) yields 1.5.",
            },
            {
              id: "geo-s-4",
              prompt: "Triangle ABC is isosceles with AB = AC. If ∠B = 72°, what is ∠A?",
              choices: [
                "36°",
                "72°",
                "54°",
                "108°",
              ],
              correctIndex: 0,
              explanation: "Base angles are equal, so ∠C = 72° and ∠A = 180 − 144 = 36°. Treating ∠A as a base angle misreads AB = AC.",
            },
            {
              id: "geo-s-5",
              prompt: "Which quadrilateral always has perpendicular diagonals but does not always have four right angles?",
              choices: [
                "Rhombus that is not a square",
                "Rectangle that is not a square",
                "Isosceles trapezoid",
                "Parallelogram that is not a rhombus",
              ],
              correctIndex: 0,
              explanation: "Every rhombus has perpendicular diagonals; a non-square rhombus lacks four right angles.",
            },
          ],
        },
    "angles": {
          title: "Quiz: Angles",
          questions: [
            {
              id: "geo-a-1",
              prompt: "Two complementary angles are in the ratio 4 : 5. What is the measure of the larger angle?",
              choices: [
                "50°",
                "40°",
                "72°",
                "100°",
              ],
              correctIndex: 0,
              explanation: "4k + 5k = 90 → 9k = 90 → k = 10 → larger = 50°. Using 180° (supplementary) yields the distractor 100°.",
            },
            {
              id: "geo-a-2",
              prompt: "Angles on a straight line measure (4x + 5)° and (5x − 14)°. Find x.",
              choices: [
                "21",
                "19",
                "23",
                "25",
              ],
              correctIndex: 0,
              explanation: "(4x + 5) + (5x − 14) = 180 → 9x − 9 = 180 → 9x = 189 → x = 21.",
            },
            {
              id: "geo-a-3",
              prompt: "In △ABC, ∠A = 2∠B and ∠C = 50°. Find ∠B.",
              choices: [
                "130°/3",
                "40°",
                "65°",
                "50°",
              ],
              correctIndex: 0,
              explanation: "2B + B + 50 = 180 → 3B = 130 → B = 130/3°. Setting ∠A = ∠C yields 65°.",
            },
            {
              id: "geo-a-4",
              prompt: "Three angles around a point measure (6x)°, (3x + 12)°, and (x − 12)°. Find x.",
              choices: [
                "36",
                "30",
                "32",
                "40",
              ],
              correctIndex: 0,
              explanation: "6x + 3x + 12 + x − 12 = 360 → 10x = 360 → x = 36. Summing to 180° instead of 360° produces x = 18.",
            },
            {
              id: "geo-a-5",
              prompt: "Vertical angles measure (7x − 15)° and (3x + 25)°. What is the measure of each angle?",
              choices: [
                "55°",
                "70°",
                "65°",
                "45°",
              ],
              correctIndex: 0,
              explanation: "7x − 15 = 3x + 25 → 4x = 40 → x = 10 → angle = 55°. Setting them supplementary produces a different incorrect solution near 70°.",
            },
          ],
        }
  },
  "geometry-measure": {
    "area": {
          title: "Quiz: Area & perimeter",
          questions: [
            {
              id: "geo-ar-1",
              prompt: "A rectangle’s length is 1 more than twice its width. If the perimeter is 50, what is its area?",
              choices: [
                "136",
                "120",
                "144",
                "160",
              ],
              correctIndex: 0,
              explanation: "Let width = w and length = 2w + 1. Then 2(3w + 1) = 50 → 3w + 1 = 25 → w = 8, length = 17, area = 136. Solving 2w + 1 + w = 50 (forgetting the factor of 2) yields wrong dimensions.",
            },
            {
              id: "geo-ar-2",
              prompt: "A triangle has base 15 and area 60. What is its height?",
              choices: [
                "8",
                "4",
                "16",
                "7.5",
              ],
              correctIndex: 0,
              explanation: "½ × 15 × h = 60 → 7.5h = 60 → h = 8. Forgetting the ½ yields h = 4.",
            },
            {
              id: "geo-ar-3",
              prompt: "A square and a rectangle have equal areas. The square’s side is 8; the rectangle’s length is 16. What is the rectangle’s width?",
              choices: [
                "4",
                "8",
                "2",
                "6",
              ],
              correctIndex: 0,
              explanation: "Square area = 64 → 16w = 64 → w = 4. Equating perimeters instead of areas yields a different width.",
            },
            {
              id: "geo-ar-4",
              prompt: "An L-shaped figure is made from a 15 × 10 rectangle with a 6 × 4 rectangle cut from one corner. What is the remaining area?",
              choices: [
                "126",
                "150",
                "96",
                "134",
              ],
              correctIndex: 0,
              explanation: "15 × 10 − 6 × 4 = 150 − 24 = 126.",
            },
            {
              id: "geo-ar-5",
              prompt: "A rectangle is 5 times as long as it is wide. If its perimeter is 72, what is its area?",
              choices: [
                "180",
                "150",
                "216",
                "120",
              ],
              correctIndex: 0,
              explanation: "Width w, length 5w: 2(6w) = 72 → w = 6, length = 30 → area = 180. Forgetting the factor of 2 in the perimeter formula yields wrong dimensions.",
            },
          ],
        }
  },
  "fractions-sense": {
    "meaning": {
          title: "Quiz: What fractions mean",
          questions: [
            {
              id: "fr-m-1",
              prompt: "A pizza is cut into 15 equal slices. You eat 4 and a friend eats 2/5 of what remains. How much of the whole pizza did your friend eat?",
              choices: [
                "22/75",
                "11/15",
                "2/5",
                "8/75",
              ],
              correctIndex: 0,
              explanation: "Remaining = 11/15. Friend eats (2/5)(11/15) = 22/75 of the whole. Choosing 11/15 confuses “of what remains” with “of the whole.”",
            },
            {
              id: "fr-m-2",
              prompt: "Which pair is equivalent?",
              choices: [
                "21/28 and 3/4",
                "21/28 and 2/3",
                "16/24 and 3/5",
                "18/24 and 2/3",
              ],
              correctIndex: 0,
              explanation: "21/28 ÷ 7 = 3/4. Meanwhile 16/24 = 2/3 (not 3/5), and 18/24 = 3/4 (not 2/3).",
            },
            {
              id: "fr-m-3",
              prompt: "On a number line from 0 to 1 marked in twelfths, which point is exactly halfway between 5/12 and 11/12?",
              choices: [
                "2/3",
                "1/2",
                "3/4",
                "7/12",
              ],
              correctIndex: 0,
              explanation: "Midpoint = (5/12 + 11/12)/2 = (16/12)/2 = 8/12 = 2/3. Averaging 0 and 1 yields 1/2; picking a point closer to 5/12 yields 7/12.",
            },
            {
              id: "fr-m-4",
              prompt: "A tank is 5/8 full. After removing 1/3 of the tank’s total capacity, what fraction of the tank remains filled?",
              choices: [
                "7/24",
                "23/24",
                "5/24",
                "15/24",
              ],
              correctIndex: 0,
              explanation: "5/8 − 1/3 = 15/24 − 8/24 = 7/24. Adding instead of subtracting yields 23/24; leaving 15/24 unsubtracted is a common incomplete step.",
            },
            {
              id: "fr-m-5",
              prompt: "A ribbon is 5/6 meter long. You use 3/4 of the ribbon for a project. How many meters of ribbon did you use?",
              choices: [
                "5/8 m",
                "3/4 m",
                "1/8 m",
                "5/6 m",
              ],
              correctIndex: 0,
              explanation: "(3/4)×(5/6) = 15/24 = 5/8 m. Choosing 3/4 ignores the ribbon’s length; subtracting instead of multiplying yields 1/8.",
            },
          ],
        },
    "compare": {
          title: "Quiz: Comparing values",
          questions: [
            {
              id: "fr-c-1",
              prompt: "Which is greatest: 8/13, 5/8, or 11/17?",
              choices: [
                "11/17",
                "8/13",
                "5/8",
                "They are equal",
              ],
              correctIndex: 0,
              explanation: "8/13 ≈ 0.615, 5/8 = 0.625, 11/17 ≈ 0.647, so 11/17 is greatest. Cross-check 5/8 vs 11/17: 5×17 = 85 vs 11×8 = 88.",
            },
            {
              id: "fr-c-2",
              prompt: "Compare 7/12 and 8/13 using cross products. Which is larger?",
              choices: [
                "8/13",
                "7/12",
                "Equal",
                "Cannot tell without decimals",
              ],
              correctIndex: 0,
              explanation: "7×13 = 91 and 8×12 = 96, so 8/13 > 7/12.",
            },
            {
              id: "fr-c-3",
              prompt: "Which list is in order from least to greatest?",
              choices: [
                "3/7, 0.45, 5/11, 11/24",
                "0.45, 3/7, 5/11, 11/24",
                "3/7, 5/11, 0.45, 11/24",
                "5/11, 3/7, 0.45, 11/24",
              ],
              correctIndex: 0,
              explanation: "3/7 ≈ 0.429, 0.45, 5/11 ≈ 0.455, 11/24 ≈ 0.458.",
            },
            {
              id: "fr-c-4",
              prompt: "Which is closer to 1: 13/15 or 17/20?",
              choices: [
                "13/15",
                "17/20",
                "Equally close",
                "Cannot compare",
              ],
              correctIndex: 0,
              explanation: "1 − 13/15 = 2/15 ≈ 0.133 and 1 − 17/20 = 3/20 = 0.15; since 2/15 < 3/20, 13/15 is closer.",
            },
            {
              id: "fr-c-5",
              prompt: "Runner A finishes 7/9 of a race; Runner B finishes 0.76 of the same race. Who is farther along?",
              choices: [
                "Runner A (7/9)",
                "Runner B (0.76)",
                "They are equally far",
                "Cannot tell",
              ],
              correctIndex: 0,
              explanation: "7/9 ≈ 0.778 > 0.76. Comparing 7/9 with 19/25 (0.76): 7×25 = 175 > 19×9 = 171.",
            },
          ],
        }
  },
  "fractions-compute": {
    "operations": {
          title: "Quiz: Operations",
          questions: [
            {
              id: "fr-o-1",
              prompt: "Compute: 5/6 ÷ 3/4 × 2/5",
              choices: [
                "4/9",
                "1/2",
                "5/9",
                "1/4",
              ],
              correctIndex: 0,
              explanation: "Left to right: (5/6)×(4/3)×(2/5) = 40/90 = 4/9. Multiplying without reciprocating for division yields 1/4; flipping the wrong fraction often yields 5/9.",
            },
            {
              id: "fr-o-2",
              prompt: "Compute: 3 1/5 − 1 7/10",
              choices: [
                "1 1/2",
                "1 3/10",
                "2 1/10",
                "1 9/10",
              ],
              correctIndex: 0,
              explanation: "16/5 − 17/10 = 32/10 − 17/10 = 15/10 = 3/2 = 1 1/2. Subtracting only the fractional parts incorrectly can yield 1 3/10.",
            },
            {
              id: "fr-o-3",
              prompt: "Simplify: (4/5) × (15/16) ÷ (3/8)",
              choices: [
                "1",
                "2/5",
                "3/4",
                "8/15",
              ],
              correctIndex: 0,
              explanation: "(4/5)×(15/16)×(8/3) = 1. Flipping 15/16 instead of 3/8 yields 2/5.",
            },
            {
              id: "fr-o-4",
              prompt: "What is 7/9 + 5/12 − 1/3?",
              choices: [
                "31/36",
                "17/18",
                "23/36",
                "7/9",
              ],
              correctIndex: 0,
              explanation: "LCD 36: 28/36 + 15/36 − 12/36 = 31/36. Treating 1/3 as 18/36 by mistake yields related wrong numerators such as 23/36.",
            },
            {
              id: "fr-o-5",
              prompt: "A recipe needs 3/5 cup of sugar. You make 2 1/2 times the recipe. How much sugar do you need?",
              choices: [
                "1 1/2 cups",
                "1 1/10 cups",
                "6/5 cups",
                "11/10 cups",
              ],
              correctIndex: 0,
              explanation: "(3/5)×(5/2) = 3/2 = 1 1/2 cups. Multiplying by 2 instead of 5/2 yields 6/5; adding 1/2 to 3/5 yields 11/10.",
            },
          ],
        }
  },
  "grammar-structure": {
    "parts": {
          title: "Quiz: Parts of speech",
          questions: [
            {
              id: "gr-p-1",
              prompt: "In “The committee’s sudden decision surprised nearly everyone present,” which word functions as an adverb of degree?",
              choices: [
                "nearly",
                "sudden",
                "surprised",
                "present",
              ],
              correctIndex: 0,
              explanation: "“Nearly” modifies “everyone” by degree. “Sudden” is an adjective; “surprised” is the verb; “present” is an adjective modifying “everyone.”",
            },
            {
              id: "gr-p-2",
              prompt: "In “After the storm, the streets remained unusually quiet for hours,” what is “unusually”?",
              choices: [
                "Adverb modifying quiet",
                "Adjective modifying streets",
                "Noun",
                "Preposition",
              ],
              correctIndex: 0,
              explanation: "“Unusually” modifies the adjective “quiet,” so it is an adverb.",
            },
            {
              id: "gr-p-3",
              prompt: "Which sentence uses “hard” as an adverb?",
              choices: [
                "She worked hard through the night.",
                "The hard exam discouraged them.",
                "Hard candy filled the jar.",
                "His hard decision shocked us.",
              ],
              correctIndex: 0,
              explanation: "In “worked hard,” hard modifies the verb. In the others, hard modifies a noun and is an adjective.",
            },
            {
              id: "gr-p-4",
              prompt: "Identify the prepositional phrase that acts as an adjective: “The report on the desk belongs to Jordan.”",
              choices: [
                "on the desk",
                "belongs to Jordan",
                "The report",
                "belongs",
              ],
              correctIndex: 0,
              explanation: "“On the desk” answers “which report?” and modifies “report.” “To Jordan” modifies the verb “belongs,” so it is adverbial.",
            },
            {
              id: "gr-p-5",
              prompt: "In “Designing careful experiments requires patience,” the word “Designing” is best classified as…",
              choices: [
                "A gerund functioning as (part of) the subject",
                "A finite verb that alone is the main predicate",
                "An adjective modifying experiments",
                "A coordinating conjunction",
              ],
              correctIndex: 0,
              explanation: "“Designing careful experiments” is a gerund phrase serving as the subject of “requires.” The finite verb is “requires,” not “Designing.”",
            },
          ],
        },
    "sentences": {
          title: "Quiz: Sentence structure",
          questions: [
            {
              id: "gr-s-1",
              prompt: "Which option correctly revises the run-on without changing the causal meaning: “The trial stalled the key witness refused to testify.”?",
              choices: [
                "The trial stalled because the key witness refused to testify.",
                "The trial stalled, the key witness refused to testify.",
                "The trial stalled the key witness, refused to testify.",
                "Because the trial stalled the key witness refused to testify.",
              ],
              correctIndex: 0,
              explanation: "A comma splice is still a run-on. “Because” correctly states cause. The last option reverses (or muddles) the causal relationship.",
            },
            {
              id: "gr-s-2",
              prompt: "Which is a sentence fragment?",
              choices: [
                "Although the preliminary results looked promising.",
                "Although the preliminary results looked promising, the team delayed publication.",
                "The team delayed publication.",
                "Results looked promising, so the team celebrated.",
              ],
              correctIndex: 0,
              explanation: "A dependent clause beginning with “Although” cannot stand alone.",
            },
            {
              id: "gr-s-3",
              prompt: "Which sentence is complex (one independent + at least one dependent clause)?",
              choices: [
                "She arrived early so that she could calibrate the instruments.",
                "She arrived early and calibrated the instruments.",
                "She arrived early; she calibrated the instruments.",
                "She arrived early, calibrated the instruments, and waited.",
              ],
              correctIndex: 0,
              explanation: "“So that she could calibrate the instruments” is a dependent clause attached to an independent clause.",
            },
            {
              id: "gr-s-4",
              prompt: "Choose the best correction of the comma splice: “The sample was contaminated, we discarded the batch.”",
              choices: [
                "The sample was contaminated; we discarded the batch.",
                "The sample was contaminated, we discarded the batch.",
                "The sample was contaminated we discarded the batch.",
                "The sample was contaminated; and we discarded the batch.",
              ],
              correctIndex: 0,
              explanation: "A semicolon correctly joins related independent clauses. “; and” is redundant.",
            },
            {
              id: "gr-s-5",
              prompt: "Which sentence has a dangling modifier?",
              choices: [
                "Having reviewed the data, the conclusion seemed obvious.",
                "Having reviewed the data, the analysts found the conclusion obvious.",
                "After reviewing the data, the analysts found the conclusion obvious.",
                "The analysts, having reviewed the data, found the conclusion obvious.",
              ],
              correctIndex: 0,
              explanation: "“Having reviewed the data” wrongly seems to modify “the conclusion,” which cannot review data.",
            },
          ],
        }
  },
  "grammar-mechanics": {
    "punctuation": {
          title: "Quiz: Punctuation",
          questions: [
            {
              id: "gr-pu-1",
              prompt: "Choose the correctly punctuated sentence (plural possessive).",
              choices: [
                "The researchers’ findings were published Monday.",
                "The researchers findings were published Monday.",
                "The researcher’s findings was published Monday.",
                "The researchers findings’ were published Monday.",
              ],
              correctIndex: 0,
              explanation: "Plural “researchers” takes researchers’ for possession. “Researcher’s” is singular; “findings’” misplaces the apostrophe.",
            },
            {
              id: "gr-pu-2",
              prompt: "Which sentence uses commas correctly with a nonrestrictive clause?",
              choices: [
                "My advisor, who studied in Kyoto, recommended the archive.",
                "My advisor who studied in Kyoto recommended the archive.",
                "My advisor who studied in Kyoto, recommended the archive.",
                "My advisor, who studied in Kyoto recommended the archive.",
              ],
              correctIndex: 0,
              explanation: "Nonessential information is set off with a pair of commas.",
            },
            {
              id: "gr-pu-3",
              prompt: "Select the correctly punctuated compound sentence.",
              choices: [
                "The hearing ended, and the committee recessed.",
                "The hearing ended and, the committee recessed.",
                "The hearing ended and the committee, recessed.",
                "The hearing, ended and the committee recessed.",
              ],
              correctIndex: 0,
              explanation: "Use a comma before a coordinating conjunction joining two independent clauses.",
            },
            {
              id: "gr-pu-4",
              prompt: "Which is correct?",
              choices: [
                "It’s unclear whether the device lost its charge.",
                "Its unclear whether the device lost it’s charge.",
                "Its unclear whether the device lost its’ charge.",
                "It’s unclear whether the device lost it’s charge.",
              ],
              correctIndex: 0,
              explanation: "It’s = it is; its = possessive. There is no standard its’.",
            },
            {
              id: "gr-pu-5",
              prompt: "Choose the correctly punctuated interrupted quotation.",
              choices: [
                "“Wait,” he murmured, “until the signal clears.”",
                "“Wait,” he murmured “until the signal clears.”",
                "“Wait” he murmured, “until the signal clears.”",
                "“Wait,” he murmured “until the signal clears”.",
              ],
              correctIndex: 0,
              explanation: "Interrupted dialogue needs commas around the attribution; the period stays inside the closing quotation marks.",
            },
          ],
        }
  },
  "reading-focus": {
    "main-idea": {
          title: "Quiz: Main ideas",
          questions: [
            {
              id: "rd-m-1",
              prompt: "Passage: “City planners once widened roads to reduce congestion, yet each expansion invited more driving, recreating the same delays within a few years. Researchers now argue that expanding transit and pricing scarce road space change demand itself, not merely temporarily absorb it.” What is the main idea?",
              choices: [
                "Reducing congestion requires changing travel demand, not only adding lanes.",
                "Road widening permanently solves congestion.",
                "Researchers oppose all urban development.",
                "Transit projects always have lower upfront costs than roads.",
              ],
              correctIndex: 0,
              explanation: "The passage contrasts failed widenings with strategies that alter demand—that contrast is the central claim.",
            },
            {
              id: "rd-m-2",
              prompt: "Passage: “Although the museum’s new wing drew headlines for its glass facade, the curator emphasizes quieter changes: revised labels, bilingual guides, and evening hours that tripled weekday attendance among local families.” The author’s primary focus is…",
              choices: [
                "How accessibility and programming, not spectacle alone, drove community attendance",
                "Architecture as the sole reason for success",
                "That evening hours reduced attendance",
                "That bilingual guides are unrelated to visitation",
              ],
              correctIndex: 0,
              explanation: "The “although…” contrast subordinates the facade and elevates operational changes tied to attendance.",
            },
            {
              id: "rd-m-3",
              prompt: "A paragraph’s topic sentence claims school gardens improve nutrition education. Which detail most strongly supports that main idea?",
              choices: [
                "Students who grew vegetables later chose salad more often in cafeteria surveys.",
                "Gardens require watering schedules in summer.",
                "The garden fence matches the school colors.",
                "Some parents prefer athletic clubs after school.",
              ],
              correctIndex: 0,
              explanation: "Behavior change linked to the garden directly supports the nutrition-education claim.",
            },
            {
              id: "rd-m-4",
              prompt: "Passage: “Critics call the novel slow; admirers call it deliberate. Both agree the plot withholds answers until the final chapter, forcing readers to sit with uncertainty.” Which statement best captures the main idea?",
              choices: [
                "The novel’s pacing intentionally sustains uncertainty until late revelation.",
                "The novel is objectively poorly written.",
                "All critics dislike the ending specifically.",
                "The book contains no plot events at all.",
              ],
              correctIndex: 0,
              explanation: "Despite disagreement on evaluative labels, the shared structural point—deliberate withholding—is central.",
            },
            {
              id: "rd-m-5",
              prompt: "If a text’s title, opening sentence, and closing sentence all stress that sleep debt impairs decision-making, a paragraph ranking mattress brands by price most likely…",
              choices: [
                "Is peripheral unless it is explicitly tied to decision-making evidence",
                "Is automatically the main idea of the text",
                "Disproves the cognitive claim by itself",
                "Must serve as the thesis statement",
              ],
              correctIndex: 0,
              explanation: "Brand rankings are secondary unless they specifically support the cognitive claim the text repeats.",
            },
          ],
        },
    "details": {
          title: "Quiz: Key details",
          questions: [
            {
              id: "rd-d-1",
              prompt: "Claim: “Early literacy tutoring works best when sessions are frequent and brief.” Which detail is most load-bearing?",
              choices: [
                "Students receiving 20-minute sessions four times weekly gained more words than peers in one long weekly hour.",
                "Tutors wore matching shirts.",
                "The school building opened in 1998.",
                "Some tutors prefer morning schedules for personal reasons.",
              ],
              correctIndex: 0,
              explanation: "The comparison directly tests frequency/brevity against an alternative schedule.",
            },
            {
              id: "rd-d-2",
              prompt: "Passage notes: (1) rainfall fell 30% below average, (2) reservoir levels hit a 40-year low, (3) the mayor trains for marathons. For a claim about drought risk to water supply, which detail is least relevant?",
              choices: [
                "The mayor’s training hobby",
                "The rainfall shortfall",
                "The reservoir low",
                "The combination of rainfall and reservoir data",
              ],
              correctIndex: 0,
              explanation: "Personal hobbies do not explain water-supply risk; the hydrologic details do.",
            },
            {
              id: "rd-d-3",
              prompt: "An author claims a new bus lane cut commute times. Which detail best strengthens the causal case?",
              choices: [
                "Average trip times fell 12 minutes after the lane opened, with similar weather and school calendars as the prior year.",
                "Some riders dislike the lane’s paint color.",
                "A local celebrity rode the bus once.",
                "Fares remained unchanged after the lane opened.",
              ],
              correctIndex: 0,
              explanation: "A before/after comparison that holds obvious confounds roughly constant supports causation better than anecdotes or unrelated constants.",
            },
            {
              id: "rd-d-4",
              prompt: "When annotating, which note best isolates a key detail?",
              choices: [
                "“Stat: 18% drop in ER visits after clinic hours expanded — supports access claim.”",
                "“Interesting sentence.”",
                "“Somewhere on page 4.”",
                "“Author uses many commas.”",
              ],
              correctIndex: 0,
              explanation: "Effective annotation links specific evidence to the claim it serves.",
            },
            {
              id: "rd-d-5",
              prompt: "Two details: A) “Volunteers planted 200 trees.” B) “Neighborhood summer temperatures fell 1.2°C in shaded blocks versus unshaded ones.” For an urban-heat thesis, why is B stronger?",
              choices: [
                "It connects the intervention context to a measured comparative outcome",
                "It uses more words than A",
                "Tree counts can never support environmental claims",
                "Temperature change is unrelated to heat",
              ],
              correctIndex: 0,
              explanation: "B provides comparative outcome evidence; A alone does not show heat reduction.",
            },
          ],
        }
  },
  "reading-analysis": {
    "inference": {
          title: "Quiz: Inference",
          questions: [
            {
              id: "rd-i-1",
              prompt: "“Mara stacked the chairs, locked both doors, then checked the stove twice before leaving.” The most supportable inference is that Mara…",
              choices: [
                "Is careful about securing the space",
                "Is fleeing after committing a crime",
                "Dislikes the furniture",
                "Intends never to return",
              ],
              correctIndex: 0,
              explanation: "Repeated checking and locking support caution; guilt or permanence overreach the clues.",
            },
            {
              id: "rd-i-2",
              prompt: "A review says a documentary “lingers on empty classrooms and muted hallways after enrollment collapsed.” What can you reasonably infer about the filmmaker’s emphasis?",
              choices: [
                "The film treats decline as atmospheric and human, not only statistical",
                "Enrollment actually increased during filming",
                "The film contains no spoken narration of any kind",
                "The classrooms had never been used historically",
              ],
              correctIndex: 0,
              explanation: "Lingering on emptied spaces suggests mood and human absence beyond raw numbers.",
            },
            {
              id: "rd-i-3",
              prompt: "Which inference is weakest relative to the evidence “The coach shortened practice and added rest days after three players reported dizziness”?",
              choices: [
                "The team will therefore win the championship",
                "The staff responded to health symptoms",
                "Player welfare influenced scheduling",
                "Practices had been demanding enough to raise concern",
              ],
              correctIndex: 0,
              explanation: "Championship success is not supported by the health-and-schedule clues.",
            },
            {
              id: "rd-i-4",
              prompt: "“He laughed too quickly at the joke, then glanced at the door.” A careful inference is that he may be…",
              choices: [
                "Uneasy or eager to leave",
                "Definitely planning a criminal escape",
                "The original author of the joke",
                "Unable to hear the punchline",
              ],
              correctIndex: 0,
              explanation: "Forced laughter plus attention to the exit suggests discomfort; stronger claims invent motives.",
            },
            {
              id: "rd-i-5",
              prompt: "A historian writes that a treaty was “celebrated in capitals and resented in border towns that lost grazing land.” What does this contrast imply?",
              choices: [
                "Costs and benefits were distributed unevenly across places",
                "All citizens shared the same reaction",
                "Border towns gained grazing land",
                "Treaties never have local consequences",
              ],
              correctIndex: 0,
              explanation: "Divergent reactions imply uneven impacts across places.",
            },
          ],
        }
  },
  "writing-argument": {
    "thesis": {
          title: "Quiz: Thesis & planning",
          questions: [
            {
              id: "wr-t-1",
              prompt: "Which thesis is strongest for a persuasive essay?",
              choices: [
                "High schools should delay social-media access on campus Wi-Fi until after lunch to protect attention during core classes.",
                "Social media exists in modern life.",
                "Social media affects teenagers somehow.",
                "I personally use social media daily.",
              ],
              correctIndex: 0,
              explanation: "It states a specific, debatable policy claim with a clear rationale—not a topic label.",
            },
            {
              id: "wr-t-2",
              prompt: "A student writes: “This paper is about renewable energy.” The best revision is…",
              choices: [
                "Our city should expand rooftop solar incentives because they cut household bills faster than waiting for a single new power plant.",
                "Renewable energy is important overall.",
                "Renewable energy.",
                "There are many kinds of energy sources.",
              ],
              correctIndex: 0,
              explanation: "Replace a topic announcement with a precise, arguable claim.",
            },
            {
              id: "wr-t-3",
              prompt: "Which outline best supports the thesis “School start times should move later”?",
              choices: [
                "Sleep-science evidence → attendance data → counterargument about buses → rebuttal",
                "Opening joke → unrelated quotation → abrupt conclusion",
                "Title page only, with no supporting sections",
                "A list of unrelated athletic scores",
              ],
              correctIndex: 0,
              explanation: "Evidence pillars plus addressing a realistic objection keeps the argument focused.",
            },
            {
              id: "wr-t-4",
              prompt: "Which thesis is too absolute to defend well in a short essay?",
              choices: [
                "No student anywhere ever benefits from homework.",
                "Homework should be capped at 60 minutes on weeknights for ninth graders.",
                "Optional review packets should replace weekend homework in STEM courses.",
                "Teachers should coordinate major deadlines within a grade level.",
              ],
              correctIndex: 0,
              explanation: "Universal absolutes (“no student…ever”) are nearly impossible to support and easy to refute.",
            },
            {
              id: "wr-t-5",
              prompt: "Why is “Libraries matter” a weak thesis?",
              choices: [
                "It is a vague value claim without a clear policy or mechanism to argue",
                "It is excessively specific for an essay",
                "It is grammatically incomplete as a sentence",
                "It already embeds quantitative evidence",
              ],
              correctIndex: 0,
              explanation: "Readers need a sharper claim about what should change and why.",
            },
          ],
        },
    "paragraphs": {
          title: "Quiz: Body paragraphs",
          questions: [
            {
              id: "wr-p-1",
              prompt: "Which body paragraph structure is strongest?",
              choices: [
                "Topic sentence → evidence → analysis linking evidence to thesis → brief wrap",
                "Quotation → new unrelated claim → abrupt end",
                "Three quotations with no commentary",
                "The thesis restated in every sentence",
              ],
              correctIndex: 0,
              explanation: "Claim, support, and explanation keep the paragraph purposeful.",
            },
            {
              id: "wr-p-2",
              prompt: "A paragraph’s topic sentence promises to discuss bus reliability, but the evidence is only about cafeteria prices. The main problem is…",
              choices: [
                "Unity: evidence does not develop the announced idea",
                "Excessive analysis of the evidence",
                "Incorrect parallel structure in the topic sentence",
                "Missing title capitalization",
              ],
              correctIndex: 0,
              explanation: "Every sentence should develop the paragraph’s single supporting idea.",
            },
            {
              id: "wr-p-3",
              prompt: "Which sentence is effective analysis after the evidence “Late buses rose 22% last semester”?",
              choices: [
                "That increase shows students cannot depend on arriving ready to learn, which undermines any attendance policy that ignores transit.",
                "Late buses are vehicles that run behind schedule.",
                "22% is a percentage formed from a ratio.",
                "A semester contains multiple months of school.",
              ],
              correctIndex: 0,
              explanation: "Analysis interprets the statistic and connects it to the larger argument.",
            },
            {
              id: "wr-p-4",
              prompt: "Why is dropping a long quotation without commentary a weak move?",
              choices: [
                "Readers must be told how the evidence advances your claim",
                "Quotations are prohibited in academic writing",
                "Long quotations always prove the thesis by themselves",
                "Commentary removes the need for any sources",
              ],
              correctIndex: 0,
              explanation: "Evidence does not speak for itself; writers must explain the logical link.",
            },
            {
              id: "wr-p-5",
              prompt: "Which topic sentence best fits a paragraph supporting school gardens for nutrition education?",
              choices: [
                "Hands-on harvesting gives students concrete practice identifying healthy foods, reinforcing classroom lessons.",
                "Gardens contain plants that are typically green.",
                "Many schools exist in the district.",
                "Soil contains minerals and organic matter.",
              ],
              correctIndex: 0,
              explanation: "It stakes one clear supporting claim aligned with the thesis.",
            },
          ],
        }
  },
  "writing-refine": {
    "transitions": {
          title: "Quiz: Flow & transitions",
          questions: [
            {
              id: "wr-tr-1",
              prompt: "Which transition best bridges: “Attendance improved after later start times.” → “Transportation budgets rose.”?",
              choices: [
                "However,",
                "For example,",
                "In other words,",
                "Likewise,",
              ],
              correctIndex: 0,
              explanation: "The second sentence introduces a trade-off/contrast, so “However” fits.",
            },
            {
              id: "wr-tr-2",
              prompt: "Choose the most precise transition: “The pilot cut wait times. ____ clinics in two other counties copied the triage protocol.”",
              choices: [
                "Consequently,",
                "Nevertheless,",
                "In contrast,",
                "On the other hand,",
              ],
              correctIndex: 0,
              explanation: "Copying followed as a result—cause/effect, not contrast.",
            },
            {
              id: "wr-tr-3",
              prompt: "Which strategy creates cohesion without a stock transition word?",
              choices: [
                "Repeat or echo a key noun from the prior paragraph in a new claim",
                "Start every sentence with “Also”",
                "Delete all topic sentences",
                "Switch topics abruptly to keep readers alert",
              ],
              correctIndex: 0,
              explanation: "Conceptual echoes guide readers as effectively as signal words.",
            },
            {
              id: "wr-tr-4",
              prompt: "“____ the budget is tight, the library should still extend weekend hours because demand peaks then.” Which transition fits?",
              choices: [
                "Although",
                "Therefore",
                "Likewise",
                "Meanwhile",
              ],
              correctIndex: 0,
              explanation: "“Although” sets up concession before the main claim.",
            },
            {
              id: "wr-tr-5",
              prompt: "A student uses “Furthermore” to introduce a sentence that contradicts the previous point. What should they do?",
              choices: [
                "Replace it with a contrast transition such as “Still” or “Even so”",
                "Keep it, because “furthermore” works for any relationship",
                "Remove all punctuation from the sentence",
                "Add additional “Furthermore”s for emphasis",
              ],
              correctIndex: 0,
              explanation: "Transition words must match the logical relationship; additive words mislead when the idea contrasts.",
            },
          ],
        }
  }
}

export const EXAMS: Record<string, Assessment> = {
  "algebra-expressions": {
    title: "Final exam: Expressions & equations",
    questions: [
      {
              id: "alg-ex-1",
              prompt: "If 2(a − 3) = 3(a + 1) − 11, then a = …",
              choices: [
                "2",
                "4",
                "−2",
                "0",
              ],
              correctIndex: 0,
              explanation: "2a − 6 = 3a − 8 → 2 = a.",
            },
      {
              id: "alg-ex-2",
              prompt: "Simplify: 5x − 2(3 − 4x) + 7",
              choices: [
                "13x + 1",
                "−3x + 1",
                "13x − 13",
                "5x + 1",
              ],
              correctIndex: 0,
              explanation: "5x − 6 + 8x + 7 = 13x + 1. Treating −2(3 − 4x) as −6 − 8x yields −3x + 1.",
            },
      {
              id: "alg-ex-3",
              prompt: "Solve: (2x + 1)/3 − (x − 4)/4 = 2",
              choices: [
                "x = 8/5",
                "x = 2",
                "x = 4/5",
                "x = 5/2",
              ],
              correctIndex: 0,
              explanation: "Multiply by 12: 4(2x + 1) − 3(x − 4) = 24 → 8x + 4 − 3x + 12 = 24 → 5x + 16 = 24 → x = 8/5.",
            },
      {
              id: "alg-ex-4",
              prompt: "In the line y = −(2/3)x + 5, which statement is true?",
              choices: [
                "Slope is −2/3 and y-intercept is 5",
                "Slope is 2/3 and y-intercept is −5",
                "Slope is −3/2 and y-intercept is 5",
                "Slope is 5 and y-intercept is −2/3",
              ],
              correctIndex: 0,
              explanation: "In y = mx + b, m = −2/3 and b = 5.",
            },
      {
              id: "alg-ex-5",
              prompt: "If f(x) = 3x − 7 and f(a) = 8, then a = …",
              choices: [
                "5",
                "1",
                "−1",
                "15",
              ],
              correctIndex: 0,
              explanation: "3a − 7 = 8 → a = 5.",
            },
      {
              id: "alg-ex-6",
              prompt: "Solve: 6 − 2(x + 1) = 3x − 1",
              choices: [
                "x = 1",
                "x = −1",
                "x = 2",
                "x = 0",
              ],
              correctIndex: 0,
              explanation: "4 − 2x = 3x − 1 → 5 = 5x → x = 1.",
            },
      {
              id: "alg-ex-7",
              prompt: "Which point lies on the graph of 2x − 3y = 12?",
              choices: [
                "(9, 2)",
                "(3, 2)",
                "(6, 1)",
                "(0, 4)",
              ],
              correctIndex: 0,
              explanation: "2(9) − 3(2) = 12.",
            },
      {
              id: "alg-ex-8",
              prompt: "Combine and simplify: 2(x − 5) − 3(2 − x) + 4",
              choices: [
                "5x − 12",
                "5x − 16",
                "−x − 12",
                "5x + 4",
              ],
              correctIndex: 0,
              explanation: "2x − 10 − 6 + 3x + 4 = 5x − 12.",
            },
      {
              id: "alg-ex-9",
              prompt: "Solve the inequality −2(x + 4) > 6",
              choices: [
                "x < −7",
                "x > −7",
                "x < −1",
                "x > −1",
              ],
              correctIndex: 0,
              explanation: "−2x − 8 > 6 → −2x > 14 → x < −7.",
            },
      {
              id: "alg-ex-10",
              prompt: "If 5x + 2 = 3x − 8, then 2x + 1 = …",
              choices: [
                "−9",
                "−11",
                "−5",
                "9",
              ],
              correctIndex: 0,
              explanation: "x = −5 → 2x + 1 = −9. Choosing x itself (−5) is a common incomplete step.",
            }
    ],
  },
  "algebra-graphs": {
    title: "Final exam: Inequalities & linear graphs",
    questions: [
      {
              id: "alg-ex-11",
              prompt: "Evaluate 2a² − ab when a = −3 and b = 4.",
              choices: [
                "30",
                "6",
                "18",
                "−6",
              ],
              correctIndex: 0,
              explanation: "2(9) − (−3)(4) = 18 + 12 = 30.",
            },
      {
              id: "alg-ex-12",
              prompt: "Solve: 3(x − 4) = 2(2x + 1) − 5",
              choices: [
                "x = −9",
                "x = −5",
                "x = 5",
                "x = 9",
              ],
              correctIndex: 0,
              explanation: "3x − 12 = 4x − 3 → x = −9.",
            },
      {
              id: "alg-ex-13",
              prompt: "Which inequality represents “five less than twice a number is at most 11”?",
              choices: [
                "2n − 5 ≤ 11",
                "2n − 5 < 11",
                "5 − 2n ≤ 11",
                "2(n − 5) ≤ 11",
              ],
              correctIndex: 0,
              explanation: "2n − 5 ≤ 11 matches “five less than twice” and “at most.”",
            },
      {
              id: "alg-ex-14",
              prompt: "The slope between (−2, 5) and (4, −1) is…",
              choices: [
                "−1",
                "1",
                "−1/2",
                "2",
              ],
              correctIndex: 0,
              explanation: "(−1 − 5)/(4 − (−2)) = (−6)/6 = −1. Dropping a sign yields 1.",
            },
      {
              id: "alg-ex-15",
              prompt: "Solve: 0.3(x − 4) = 0.5x − 1.6",
              choices: [
                "x = 2",
                "x = 3",
                "x = 4",
                "x = 1",
              ],
              correctIndex: 0,
              explanation: "Multiply by 10: 3(x − 4) = 5x − 16 → 3x − 12 = 5x − 16 → x = 2.",
            },
      {
              id: "alg-ex-16",
              prompt: "If y varies linearly through (0, 4) and (3, −2), then y when x = 6 is…",
              choices: [
                "−8",
                "−10",
                "2",
                "10",
              ],
              correctIndex: 0,
              explanation: "Slope −2; y = −2x + 4; at x = 6, y = −8.",
            },
      {
              id: "alg-ex-17",
              prompt: "Solve: |3x − 5| = 2|x + 1|",
              choices: [
                "x = 7 or x = 3/5",
                "x = 7 only",
                "x = −7 or x = 3/5",
                "x = 7 or x = −3/5",
              ],
              correctIndex: 0,
              explanation: "Case 1: 3x − 5 = 2(x + 1) → x = 7. Case 2: 3x − 5 = −2(x + 1) → 5x = 3 → x = 3/5. Absolute-value equations require both cases.",
            },
      {
              id: "alg-ex-18",
              prompt: "Simplify: 4(x + 1) − 2(2x − 3) − x",
              choices: [
                "−x + 10",
                "x + 10",
                "x + 2",
                "10 − 3x",
              ],
              correctIndex: 0,
              explanation: "4x + 4 − 4x + 6 − x = 10 − x = −x + 10.",
            },
      {
              id: "alg-ex-19",
              prompt: "If 2x + 3y = 16 and x − y = 3, then 3x − y = …",
              choices: [
                "13",
                "11",
                "15",
                "7",
              ],
              correctIndex: 0,
              explanation: "From x − y = 3, x = y + 3. Substitute: 2(y + 3) + 3y = 16 → 5y = 10 → y = 2, x = 5. Then 3x − y = 15 − 2 = 13.",
            },
      {
              id: "alg-ex-20",
              prompt: "Which describes the solution set of −3x ≥ 12?",
              choices: [
                "x ≤ −4",
                "x ≥ −4",
                "x ≤ 4",
                "x ≥ 4",
              ],
              correctIndex: 0,
              explanation: "Divide by −3 and reverse: x ≤ −4.",
            }
    ],
  },
  "geometry-figures": {
    title: "Final exam: Shapes & angles",
    questions: [
      {
              id: "geo-ex-1",
              prompt: "A parallelogram’s consecutive angles are (3x + 8)° and (2x + 12)°. Find x.",
              choices: [
                "32",
                "28",
                "36",
                "40",
              ],
              correctIndex: 0,
              explanation: "Consecutive angles are supplementary: 5x + 20 = 180 → x = 32.",
            },
      {
              id: "geo-ex-2",
              prompt: "An exterior angle of a triangle equals 100°. One remote interior angle is 35°. The other remote interior angle is…",
              choices: [
                "65°",
                "70°",
                "55°",
                "135°",
              ],
              correctIndex: 0,
              explanation: "Exterior = sum of remote interiors: 35 + x = 100 → x = 65°.",
            },
      {
              id: "geo-ex-3",
              prompt: "A triangle has base 16 and area 48. Its height is…",
              choices: [
                "6",
                "3",
                "12",
                "8",
              ],
              correctIndex: 0,
              explanation: "½ × 16 × h = 48 → 8h = 48 → h = 6. Forgetting ½ yields h = 3.",
            },
      {
              id: "geo-ex-4",
              prompt: "Point A is reflected over the x-axis from (5, −3). The image is…",
              choices: [
                "(5, 3)",
                "(−5, −3)",
                "(−5, 3)",
                "(3, 5)",
              ],
              correctIndex: 0,
              explanation: "Reflecting over the x-axis negates y: (5, 3). Negating x is reflection over the y-axis.",
            },
      {
              id: "geo-ex-5",
              prompt: "In an equilateral triangle with side 12, a similar equilateral triangle has perimeter 18. Its side length is…",
              choices: [
                "6",
                "9",
                "3",
                "4",
              ],
              correctIndex: 0,
              explanation: "Original perimeter 36; scale factor 18/36 = 1/2 → side 6.",
            },
      {
              id: "geo-ex-6",
              prompt: "Two complementary angles differ by 24°. The smaller measures…",
              choices: [
                "33°",
                "57°",
                "78°",
                "45°",
              ],
              correctIndex: 0,
              explanation: "x + (x + 24) = 90 → 2x = 66 → x = 33°. Selecting the larger angle yields 57°.",
            },
      {
              id: "geo-ex-7",
              prompt: "A square has diagonal 6√2. Its area is…",
              choices: [
                "36",
                "18",
                "72",
                "12",
              ],
              correctIndex: 0,
              explanation: "Diagonal s√2 = 6√2 → s = 6 → area = 36. Using (diagonal)²/4 = 18 is a common half-error.",
            },
      {
              id: "geo-ex-8",
              prompt: "A rectangle is 9 by 6. A similar rectangle has shorter side 8. Its longer side is…",
              choices: [
                "12",
                "10",
                "11",
                "16",
              ],
              correctIndex: 0,
              explanation: "Scale factor 8/6 = 4/3 → longer side 9 × 4/3 = 12.",
            },
      {
              id: "geo-ex-9",
              prompt: "Angles (6x − 4)° and (4x + 18)° are vertical. Find the angle measure.",
              choices: [
                "62°",
                "58°",
                "70°",
                "54°",
              ],
              correctIndex: 0,
              explanation: "6x − 4 = 4x + 18 → 2x = 22 → x = 11 → angle = 62°.",
            },
      {
              id: "geo-ex-10",
              prompt: "Translating (5, −2) by ⟨−4, 7⟩ yields…",
              choices: [
                "(1, 5)",
                "(9, 5)",
                "(1, −9)",
                "(−4, 7)",
              ],
              correctIndex: 0,
              explanation: "(5 − 4, −2 + 7) = (1, 5).",
            }
    ],
  },
  "geometry-measure": {
    title: "Final exam: Area & spatial reasoning",
    questions: [
      {
              id: "geo-ex-11",
              prompt: "In △ABC, ∠A = 40° and AB = AC. Find ∠B.",
              choices: [
                "70°",
                "40°",
                "80°",
                "50°",
              ],
              correctIndex: 0,
              explanation: "Base angles equal: (180 − 40)/2 = 70°.",
            },
      {
              id: "geo-ex-12",
              prompt: "A regular nonagon has side length 4. Perimeter is…",
              choices: [
                "36",
                "32",
                "40",
                "28",
              ],
              correctIndex: 0,
              explanation: "9 × 4 = 36. Using 8 sides (octagon confusion) yields 32.",
            },
      {
              id: "geo-ex-13",
              prompt: "A right triangle has legs 9 and 12. Its area is…",
              choices: [
                "54",
                "108",
                "21",
                "15",
              ],
              correctIndex: 0,
              explanation: "½ × 9 × 12 = 54. The hypotenuse 15 is irrelevant to area; omitting ½ yields 108.",
            },
      {
              id: "geo-ex-14",
              prompt: "Three angles around a point are 88°, 125°, and k°. Find k.",
              choices: [
                "147°",
                "137°",
                "157°",
                "123°",
              ],
              correctIndex: 0,
              explanation: "360 − 213 = 147°.",
            },
      {
              id: "geo-ex-15",
              prompt: "Which statement is true?",
              choices: [
                "Every square is a rectangle",
                "Every rectangle is a rhombus",
                "Every parallelogram is a rectangle",
                "Every rhombus is a square",
              ],
              correctIndex: 0,
              explanation: "Squares meet the definition of rectangles; the other inclusions fail.",
            },
      {
              id: "geo-ex-16",
              prompt: "Adjacent angles on a line measure (6x + 4)° and (3x + 14)°. Find the larger angle.",
              choices: [
                "112°",
                "100°",
                "68°",
                "120°",
              ],
              correctIndex: 0,
              explanation: "9x + 18 = 180 → x = 18 → angles 112° and 68°.",
            },
      {
              id: "geo-ex-17",
              prompt: "A 10 × 8 rectangle has a 4 × 3 rectangle removed from a corner. Remaining area is…",
              choices: [
                "68",
                "80",
                "56",
                "72",
              ],
              correctIndex: 0,
              explanation: "80 − 12 = 68.",
            },
      {
              id: "geo-ex-18",
              prompt: "Rotating (0, 3) 90° counterclockwise about the origin yields…",
              choices: [
                "(−3, 0)",
                "(3, 0)",
                "(0, −3)",
                "(3, 3)",
              ],
              correctIndex: 0,
              explanation: "90° CCW: (x, y) → (−y, x) → (−3, 0). Clockwise yields (3, 0).",
            },
      {
              id: "geo-ex-19",
              prompt: "An isosceles triangle has vertex angle 50°. Each base angle is…",
              choices: [
                "65°",
                "50°",
                "80°",
                "60°",
              ],
              correctIndex: 0,
              explanation: "(180 − 50)/2 = 65°.",
            },
      {
              id: "geo-ex-20",
              prompt: "A circle’s radius is 8. The area of a sector with central angle 45° is…",
              choices: [
                "8π",
                "16π",
                "4π",
                "64π",
              ],
              correctIndex: 0,
              explanation: "(45/360)·π·64 = 8π.",
            }
    ],
  },
  "fractions-sense": {
    title: "Final exam: Fraction sense",
    questions: [
      {
              id: "fr-ex-1",
              prompt: "Express 5/6 − 1/4 as a decimal.",
              choices: [
                "0.583…",
                "0.5",
                "0.416…",
                "0.75",
              ],
              correctIndex: 0,
              explanation: "10/12 − 3/12 = 7/12 ≈ 0.5833….",
            },
      {
              id: "fr-ex-2",
              prompt: "Which is largest: 7/9, 5/7, or 0.76?",
              choices: [
                "7/9",
                "5/7",
                "0.76",
                "All equal",
              ],
              correctIndex: 0,
              explanation: "7/9 ≈ 0.778; 5/7 ≈ 0.714; 0.76. So 7/9 is largest.",
            },
      {
              id: "fr-ex-3",
              prompt: "Compute (5/6) × (9/10) ÷ (3/4).",
              choices: [
                "1",
                "2/3",
                "27/40",
                "5/8",
              ],
              correctIndex: 0,
              explanation: "(5/6)×(9/10)×(4/3) = 1.",
            },
      {
              id: "fr-ex-4",
              prompt: "45% as a fraction in lowest terms is…",
              choices: [
                "9/20",
                "45/100",
                "4/9",
                "5/11",
              ],
              correctIndex: 0,
              explanation: "45/100 = 9/20.",
            },
      {
              id: "fr-ex-5",
              prompt: "A jug holds 7/8 liter. You pour out 2/5 of a liter. How much remains?",
              choices: [
                "19/40 L",
                "9/40 L",
                "23/40 L",
                "3/8 L",
              ],
              correctIndex: 0,
              explanation: "7/8 − 2/5 = 35/40 − 16/40 = 19/40.",
            },
      {
              id: "fr-ex-6",
              prompt: "Which fraction is equivalent to 0.625?",
              choices: [
                "5/8",
                "5/7",
                "62/100",
                "3/5",
              ],
              correctIndex: 0,
              explanation: "0.625 = 625/1000 = 5/8.",
            },
      {
              id: "fr-ex-7",
              prompt: "Compute 3 3/4 ÷ 5/6.",
              choices: [
                "4 1/2",
                "3 1/8",
                "45/24",
                "25/24",
              ],
              correctIndex: 0,
              explanation: "(15/4)×(6/5) = 9/2 = 4 1/2. Multiplying without reciprocating yields 25/24.",
            },
      {
              id: "fr-ex-8",
              prompt: "Compute 7/8 + 5/12.",
              choices: [
                "31/24",
                "12/20",
                "17/24",
                "35/24",
              ],
              correctIndex: 0,
              explanation: "LCD 24: 21/24 + 10/24 = 31/24.",
            },
      {
              id: "fr-ex-9",
              prompt: "0.04 as a fraction in lowest terms is…",
              choices: [
                "1/25",
                "4/100",
                "2/5",
                "4/10",
              ],
              correctIndex: 0,
              explanation: "4/100 = 1/25.",
            },
      {
              id: "fr-ex-10",
              prompt: "Order least to greatest: 5/8, 0.61, 8/13",
              choices: [
                "0.61, 8/13, 5/8",
                "8/13, 0.61, 5/8",
                "0.61, 5/8, 8/13",
                "5/8, 0.61, 8/13",
              ],
              correctIndex: 0,
              explanation: "0.61; 8/13 ≈ 0.615; 5/8 = 0.625.",
            }
    ],
  },
  "fractions-compute": {
    title: "Final exam: Fraction operations",
    questions: [
      {
              id: "fr-ex-11",
              prompt: "Simplify: 5/6 × 9/10 × 4/15",
              choices: [
                "1/5",
                "2/5",
                "1/3",
                "3/10",
              ],
              correctIndex: 0,
              explanation: "(5×9×4)/(6×10×15) = 180/900 = 1/5.",
            },
      {
              id: "fr-ex-12",
              prompt: "37.5% equals…",
              choices: [
                "3/8",
                "3/7",
                "5/16",
                "3/5",
              ],
              correctIndex: 0,
              explanation: "37.5/100 = 3/8.",
            },
      {
              id: "fr-ex-13",
              prompt: "Compare 9/14 and 5/8. Which is larger?",
              choices: [
                "9/14",
                "5/8",
                "Equal",
                "Cannot tell",
              ],
              correctIndex: 0,
              explanation: "9×8 = 72 > 5×14 = 70, so 9/14 > 5/8.",
            },
      {
              id: "fr-ex-14",
              prompt: "Compute 2 1/3 − 5/6.",
              choices: [
                "1 1/2",
                "1 1/3",
                "1 1/6",
                "2/3",
              ],
              correctIndex: 0,
              explanation: "7/3 − 5/6 = 14/6 − 5/6 = 9/6 = 3/2 = 1 1/2.",
            },
      {
              id: "fr-ex-15",
              prompt: "The reciprocal of −5/8 is…",
              choices: [
                "−8/5",
                "8/5",
                "−5/8",
                "5/8",
              ],
              correctIndex: 0,
              explanation: "Flip and keep the sign: −8/5.",
            },
      {
              id: "fr-ex-16",
              prompt: "0.875 as a percent is…",
              choices: [
                "87.5%",
                "8.75%",
                "875%",
                "0.875%",
              ],
              correctIndex: 0,
              explanation: "0.875 × 100% = 87.5%.",
            },
      {
              id: "fr-ex-17",
              prompt: "Which is least: 5/7, 8/11, 0.72, 3/4?",
              choices: [
                "5/7",
                "8/11",
                "0.72",
                "3/4",
              ],
              correctIndex: 0,
              explanation: "5/7 ≈ 0.714; 0.72; 8/11 ≈ 0.727; 3/4 = 0.75. So 5/7 is least.",
            },
      {
              id: "fr-ex-18",
              prompt: "Compute 4 1/5 ÷ 7/10.",
              choices: [
                "6",
                "4 7/50",
                "42/5",
                "3",
              ],
              correctIndex: 0,
              explanation: "(21/5)×(10/7) = 6.",
            },
      {
              id: "fr-ex-19",
              prompt: "13/20 as a percent is…",
              choices: [
                "65%",
                "13%",
                "6.5%",
                "130%",
              ],
              correctIndex: 0,
              explanation: "13 ÷ 20 = 0.65 = 65%.",
            },
      {
              id: "fr-ex-20",
              prompt: "Compute 3/7 + 2/5 − 1/4.",
              choices: [
                "81/140",
                "71/140",
                "11/20",
                "1/2",
              ],
              correctIndex: 0,
              explanation: "LCD 140: 60/140 + 56/140 − 35/140 = 81/140.",
            }
    ],
  },
  "grammar-structure": {
    title: "Final exam: Sentence building",
    questions: [
      {
              id: "gr-ex-1",
              prompt: "In “The nearly silent room unsettled the new intern,” nearly is…",
              choices: [
                "An adverb modifying silent",
                "An adjective modifying room",
                "A noun",
                "A coordinating conjunction",
              ],
              correctIndex: 0,
              explanation: "Nearly modifies the adjective silent.",
            },
      {
              id: "gr-ex-2",
              prompt: "Which is a complete complex sentence?",
              choices: [
                "When the sensors failed, the backup system engaged.",
                "When the sensors failed.",
                "The sensors failed the backup system engaged.",
                "Failing sensors and backups.",
              ],
              correctIndex: 0,
              explanation: "Dependent clause + independent clause, properly joined.",
            },
      {
              id: "gr-ex-3",
              prompt: "Choose the correct possessive for several witnesses:",
              choices: [
                "the witnesses’ testimony",
                "the witness’s testimony (one witness)",
                "the witnesses’s testimony",
                "the witness testimony’",
              ],
              correctIndex: 0,
              explanation: "Plural witnesses already ends in s; add only an apostrophe: witnesses’.",
            },
      {
              id: "gr-ex-4",
              prompt: "Which sentence is clearest and most precise?",
              choices: [
                "The principal expanded tutoring hours after reviewing midterm failure rates.",
                "Improvements were implemented by leadership regarding things.",
                "Outcomes improved somehow later on.",
                "It was decided that changes would occur.",
              ],
              correctIndex: 0,
              explanation: "Specific actor, action, and reason beat vague passives.",
            },
      {
              id: "gr-ex-5",
              prompt: "In “She became a skilled negotiator,” became is a…",
              choices: [
                "Linking verb connecting subject to a noun complement",
                "Action verb taking a direct object negotiator",
                "Preposition",
                "Interjection",
              ],
              correctIndex: 0,
              explanation: "Linking verbs connect subjects to complements; negotiator renames she.",
            },
      {
              id: "gr-ex-6",
              prompt: "Which word is used as an adjective?",
              choices: [
                "The late train delayed us.",
                "They arrived late.",
                "She worked late.",
                "Late, they apologized.",
              ],
              correctIndex: 0,
              explanation: "In “late train,” late modifies the noun train.",
            },
      {
              id: "gr-ex-7",
              prompt: "Which contains only a dependent clause (fragment)?",
              choices: [
                "Because the committee adjourned without a vote.",
                "The committee adjourned.",
                "The committee adjourned, and members left.",
                "Members left after the vote.",
              ],
              correctIndex: 0,
              explanation: "“Because…” creates dependence; it cannot stand alone.",
            },
      {
              id: "gr-ex-8",
              prompt: "Choose correct contraction/possessive usage:",
              choices: [
                "Whose book is this, and who’s coming?",
                "Who’s book is this, and whose coming?",
                "Who’s book is this, and who’s coming?",
                "Whose book is this, and whose coming?",
              ],
              correctIndex: 0,
              explanation: "Whose = possessive; who’s = who is.",
            },
      {
              id: "gr-ex-9",
              prompt: "Choose correct subject–verb agreement:",
              choices: [
                "The pair of scissors is on the table.",
                "The pair of scissors are on the table.",
                "The pair of scissor are on the table.",
                "The pairs of scissors is on the table.",
              ],
              correctIndex: 0,
              explanation: "The subject “pair” is singular.",
            },
      {
              id: "gr-ex-10",
              prompt: "Which list uses serial commas correctly?",
              choices: [
                "We packed maps, water purification tablets, and spare batteries.",
                "We packed maps, water purification tablets and spare batteries",
                "We packed maps water, purification tablets, and spare batteries.",
                "We packed maps; water purification tablets and, spare batteries.",
              ],
              correctIndex: 0,
              explanation: "Commas separate items; the final comma before and is standard in formal academic style here.",
            }
    ],
  },
  "grammar-mechanics": {
    title: "Final exam: Punctuation & clarity",
    questions: [
      {
              id: "gr-ex-11",
              prompt: "Which is a dangling modifier?",
              choices: [
                "To win the grant, the budget was revised overnight.",
                "To win the grant, the team revised the budget overnight.",
                "Revising overnight, the team improved the budget.",
                "The team revised the budget overnight to win the grant.",
              ],
              correctIndex: 0,
              explanation: "The infinitive phrase wrongly attaches to “the budget,” which cannot win a grant.",
            },
      {
              id: "gr-ex-12",
              prompt: "Best clarity revision of “Utilization of the device was achieved by participants.”:",
              choices: [
                "Participants used the device.",
                "Utilization happened.",
                "The device was utilized via participants’ utilization.",
                "Achieved utilization occurred.",
              ],
              correctIndex: 0,
              explanation: "Prefer concrete subject + strong verb.",
            },
      {
              id: "gr-ex-13",
              prompt: "In “She spoke more confidently after practice,” more confidently is…",
              choices: [
                "An adverb phrase modifying spoke",
                "An adjective phrase",
                "A noun phrase",
                "A preposition",
              ],
              correctIndex: 0,
              explanation: "It tells how she spoke—modifying the verb.",
            },
      {
              id: "gr-ex-14",
              prompt: "Which is punctuated correctly?",
              choices: [
                "Did you submit the form?",
                "Did you submit the form.",
                "Did you submit the form!",
                "Did you submit the form,",
              ],
              correctIndex: 0,
              explanation: "Direct questions end with a question mark.",
            },
      {
              id: "gr-ex-15",
              prompt: "Which is a run-on?",
              choices: [
                "The model failed engineers redesigned it.",
                "The model failed; engineers redesigned it.",
                "Because the model failed, engineers redesigned it.",
                "The model failed. Engineers redesigned it.",
              ],
              correctIndex: 0,
              explanation: "Two independent clauses fused without punctuation or conjunction.",
            },
      {
              id: "gr-ex-16",
              prompt: "“They’re reviewing their notes over there.” How many distinct words that sound like “there” are used correctly?",
              choices: [
                "Three",
                "One",
                "Two",
                "None",
              ],
              correctIndex: 0,
              explanation: "They’re, their, and there—all three correctly.",
            },
      {
              id: "gr-ex-17",
              prompt: "Neither the coaches nor the captain ____ ready.",
              choices: [
                "is",
                "are",
                "were",
                "be",
              ],
              correctIndex: 0,
              explanation: "With neither…nor, the verb agrees with the nearer subject “captain” (singular).",
            },
      {
              id: "gr-ex-18",
              prompt: "Which word functions as a noun in “Her writing improved after feedback.”?",
              choices: [
                "writing",
                "Her",
                "improved",
                "after",
              ],
              correctIndex: 0,
              explanation: "“Writing” is a gerund/noun naming the activity that improved.",
            },
      {
              id: "gr-ex-19",
              prompt: "Choose the correctly punctuated address:",
              choices: [
                "Yes, sir, we can begin.",
                "Yes sir we can begin.",
                "Yes sir, we can begin.",
                "Yes, sir we can begin.",
              ],
              correctIndex: 0,
              explanation: "Set off the noun of direct address with commas.",
            },
      {
              id: "gr-ex-20",
              prompt: "Clear academic prose most often prefers…",
              choices: [
                "Specific agents and precise verbs",
                "Nominalizations and vague subjects",
                "Avoiding verbs entirely",
                "Maximum passive voice always",
              ],
              correctIndex: 0,
              explanation: "Readable claims name who did what.",
            }
    ],
  },
  "reading-focus": {
    title: "Final exam: Main ideas & details",
    questions: [
      {
              id: "rd-ex-1",
              prompt: "Passage: “Building taller seawalls can delay flooding, but it may also encourage denser development behind the barrier, raising the cost of an eventual overtopping.” Main idea?",
              choices: [
                "Seawalls can create a false sense of security that increases future damages.",
                "Seawalls permanently eliminate flood risk.",
                "Coastal development never occurs behind barriers.",
                "Overtopping cannot happen once a seawall exists.",
              ],
              correctIndex: 0,
              explanation: "The passage’s point is the unintended risk increase, not unconditional safety.",
            },
      {
              id: "rd-ex-2",
              prompt: "For the claim “After-school STEM clubs increase girls’ persistence in science electives,” which detail is strongest?",
              choices: [
                "Enrollment of girls in subsequent science electives rose 18% among club participants versus matched non-participants.",
                "Club T-shirts used a blue design.",
                "The school campus includes a gymnasium.",
                "Some clubs occasionally serve snacks.",
              ],
              correctIndex: 0,
              explanation: "Comparative outcome data tied to the claim is load-bearing evidence.",
            },
      {
              id: "rd-ex-3",
              prompt: "“He folded the letter twice, slipped it under the door, and left without knocking.” A grounded inference is that he may want to…",
              choices: [
                "Avoid a face-to-face encounter",
                "Destroy the building",
                "Prove the recipient guilty in court",
                "Abolish the postal service",
              ],
              correctIndex: 0,
              explanation: "Leaving without knocking suggests avoiding interaction; stronger plots invent facts.",
            },
      {
              id: "rd-ex-4",
              prompt: "A strong short-answer structure is…",
              choices: [
                "Claim + brief evidence + explanation of the link",
                "Opinion only, without textual support",
                "A quotation alone, without commentary",
                "A summary of the author’s biography",
              ],
              correctIndex: 0,
              explanation: "Defensible responses show reasoning connecting evidence to a claim.",
            },
      {
              id: "rd-ex-5",
              prompt: "If every paragraph returns to how microplastics enter seafood, the main idea is most likely about…",
              choices: [
                "Contamination pathways affecting food",
                "Restaurant interior lighting",
                "Typography choices in the chapter",
                "The author’s personal biography",
              ],
              correctIndex: 0,
              explanation: "Recurring focus signals the central idea.",
            },
      {
              id: "rd-ex-6",
              prompt: "Supporting points should…",
              choices: [
                "Develop, qualify, or prove the central claim",
                "Replace the thesis with unrelated trivia",
                "Contradict the claim without any purpose",
                "Ignore key definitions the claim depends on",
              ],
              correctIndex: 0,
              explanation: "Support exists to advance the main idea.",
            },
      {
              id: "rd-ex-7",
              prompt: "Best annotation for a key statistic is…",
              choices: [
                "“−22% ER visits after extended clinic hours → supports access-reduces-crisis claim”",
                "“Number!”",
                "“Page?”",
                "“Author likes commas”",
              ],
              correctIndex: 0,
              explanation: "Link the detail to the argumentative job it does.",
            },
      {
              id: "rd-ex-8",
              prompt: "Which inference overreaches: “Attendance fell after the transit strike”?",
              choices: [
                "The strike proves teachers caused the absences intentionally",
                "Transit disruption likely affected attendance",
                "Some students may have lacked reliable alternatives",
                "Schools depending on buses were vulnerable",
              ],
              correctIndex: 0,
              explanation: "Blaming teachers’ intent is unsupported.",
            },
      {
              id: "rd-ex-9",
              prompt: "Which detail best supports “heat waves threaten outdoor-worker safety”?",
              choices: [
                "A recorded rise in heat-illness incidents among construction crews during peak-temperature weeks",
                "The mayor’s favorite dessert",
                "Stadium seating color schemes",
                "Average indoor office temperatures in winter",
              ],
              correctIndex: 0,
              explanation: "Incident data during heat peaks is relevant evidence.",
            },
      {
              id: "rd-ex-10",
              prompt: "Words like “grimly,” “reluctantly,” and “wearily” primarily help readers infer…",
              choices: [
                "Tone/attitude",
                "Publication date",
                "Exact page count",
                "The book’s ISBN",
              ],
              correctIndex: 0,
              explanation: "Tone vocabulary signals attitude or mood.",
            }
    ],
  },
  "reading-analysis": {
    title: "Final exam: Inference & evidence",
    questions: [
      {
              id: "rd-ex-11",
              prompt: "Evidence without explanation is weak because…",
              choices: [
                "Readers may not see how it supports the claim",
                "Quotations are forbidden in analysis",
                "All statistics are inherently false",
                "Titles can replace analysis entirely",
              ],
              correctIndex: 0,
              explanation: "Writers must articulate the logical link.",
            },
      {
              id: "rd-ex-12",
              prompt: "Passage repeatedly contrasts “short-term stock gains” with “long-term watershed damage” from a mine. Main idea leans toward…",
              choices: [
                "Economic benefits should be weighed against lasting environmental costs",
                "Mining has exclusively beneficial effects",
                "Watersheds are unrelated to mining",
                "Stock prices never fluctuate",
              ],
              correctIndex: 0,
              explanation: "Sustained contrast frames a cost–benefit critique.",
            },
      {
              id: "rd-ex-13",
              prompt: "Key details most often answer…",
              choices: [
                "How/why the claim holds",
                "Decorative font questions",
                "Only the author’s middle name",
                "Glossary alphabetization order",
              ],
              correctIndex: 0,
              explanation: "Causal and explanatory details carry arguments.",
            },
      {
              id: "rd-ex-14",
              prompt: "“She paused at every photograph, then closed the album without speaking.” A careful inference is…",
              choices: [
                "The photos may have stirred strong emotion",
                "She definitely destroyed legal evidence",
                "The passage has no narrator",
                "The album cannot exist in fiction",
              ],
              correctIndex: 0,
              explanation: "Lingering then silence supports emotional impact without inventing a crime.",
            },
      {
              id: "rd-ex-15",
              prompt: "Best response pattern on a reading exam:",
              choices: [
                "Claim, evidence, explanation",
                "Claim alone",
                "Evidence alone",
                "Personal anecdote alone",
              ],
              correctIndex: 0,
              explanation: "All three pieces make the answer defensible.",
            },
      {
              id: "rd-ex-16",
              prompt: "A crop-loss percentage in a climate passage is usually…",
              choices: [
                "A supporting detail for a broader risk claim",
                "The entire main idea by itself",
                "Irrelevant decoration",
                "A complete thesis statement",
              ],
              correctIndex: 0,
              explanation: "Numbers typically support a larger central claim.",
            },
      {
              id: "rd-ex-17",
              prompt: "Most credible support for a medical claim is often…",
              choices: [
                "A peer-reviewed study with clear methods",
                "An anonymous rumor",
                "A marketing slogan",
                "A celebrity quote with no data",
              ],
              correctIndex: 0,
              explanation: "Methodologically clear research outweighs anecdotes.",
            },
      {
              id: "rd-ex-18",
              prompt: "“Hesitates, checks the exit, speaks softly” most carefully suggests…",
              choices: [
                "Possible anxiety or caution",
                "Certain criminal guilt",
                "That the text must be nonfiction",
                "That no audience could exist",
              ],
              correctIndex: 0,
              explanation: "Behavior cues anxiety; certainty about guilt overreaches.",
            },
      {
              id: "rd-ex-19",
              prompt: "When using textual evidence, prefer…",
              choices: [
                "Brief quotation or paraphrase plus explanation",
                "Pasting entire chapters without comment",
                "Never citing the text",
                "Only citing the title repeatedly",
              ],
              correctIndex: 0,
              explanation: "Short evidence paired with analysis is effective.",
            },
      {
              id: "rd-ex-20",
              prompt: "If a passage’s claim is that drought threatens food prices, a statistic about failed harvests most likely…",
              choices: [
                "Functions as supporting evidence for price pressure",
                "Is unrelated trivia",
                "Is the author’s biography",
                "Replaces the need to read the passage",
              ],
              correctIndex: 0,
              explanation: "Harvest failure connects drought to supply and prices.",
            }
    ],
  },
  "writing-argument": {
    title: "Final exam: Thesis & paragraphs",
    questions: [
      {
              id: "wr-ex-1",
              prompt: "Which thesis is strongest?",
              choices: [
                "Districts should cap weeknight homework at 90 minutes for middle schoolers to protect sleep and retention.",
                "Homework.",
                "Homework is a thing students do.",
                "I dislike homework personally.",
              ],
              correctIndex: 0,
              explanation: "Specific policy + rationale = arguable thesis.",
            },
      {
              id: "wr-ex-2",
              prompt: "A topic sentence should…",
              choices: [
                "State the paragraph’s one supporting claim",
                "List every source in the paper",
                "End the essay immediately",
                "Avoid mentioning the thesis topic",
              ],
              correctIndex: 0,
              explanation: "It announces the paragraph’s job.",
            },
      {
              id: "wr-ex-3",
              prompt: "In revision, prioritize first…",
              choices: [
                "Thesis clarity, paragraph unity, and logic",
                "Kerning and decorative fonts",
                "Only comma hunting",
                "Adding unrelated anecdotes",
              ],
              correctIndex: 0,
              explanation: "Big-picture argument quality before surface polish.",
            },
      {
              id: "wr-ex-4",
              prompt: "Transitions matter because they…",
              choices: [
                "Make logical relationships visible to readers",
                "Hide missing evidence successfully",
                "Replace the need for a thesis",
                "Guarantee a high grade without claims",
              ],
              correctIndex: 0,
              explanation: "They signal how ideas connect.",
            },
      {
              id: "wr-ex-5",
              prompt: "A strong thesis is primarily…",
              choices: [
                "A specific, contestable claim",
                "A broad subject label",
                "A works-cited list",
                "A decorative title",
              ],
              correctIndex: 0,
              explanation: "Argument, not topic naming.",
            },
      {
              id: "wr-ex-6",
              prompt: "Outlining before drafting mainly helps you…",
              choices: [
                "Stay aligned with the thesis and avoid digressions",
                "Avoid using evidence",
                "Skip body paragraphs",
                "Remove structure intentionally",
              ],
              correctIndex: 0,
              explanation: "A plan preserves focus.",
            },
      {
              id: "wr-ex-7",
              prompt: "Each body paragraph should develop…",
              choices: [
                "One supporting idea thoroughly",
                "The entire essay’s every claim at once",
                "Only counterexamples with no claim",
                "Only the essay title",
              ],
              correctIndex: 0,
              explanation: "Unity beats sprawl.",
            },
      {
              id: "wr-ex-8",
              prompt: "After presenting evidence, next write…",
              choices: [
                "Analysis explaining how it advances the claim",
                "Nothing—evidence is self-explanatory",
                "A brand-new thesis in every sentence",
                "Only evaluative adjectives",
              ],
              correctIndex: 0,
              explanation: "Commentary is required.",
            },
      {
              id: "wr-ex-9",
              prompt: "Best transition for contrast:",
              choices: [
                "However",
                "Similarly",
                "Furthermore",
                "In addition",
              ],
              correctIndex: 0,
              explanation: "However signals opposition or qualification.",
            },
      {
              id: "wr-ex-10",
              prompt: "Most sophisticated thesis:",
              choices: [
                "Although park construction is costly, expanding shaded public green space reduces heat-island risk more sustainably than one-time misting events.",
                "Parks are nice places.",
                "Cities need parks in general.",
                "I like grass and trees.",
              ],
              correctIndex: 0,
              explanation: "It concedes a cost while staking a comparative policy claim.",
            }
    ],
  },
  "writing-refine": {
    title: "Final exam: Flow & revision",
    questions: [
      {
              id: "wr-ex-11",
              prompt: "A weak paragraph often…",
              choices: [
                "Inserts a quotation without showing its relevance",
                "Explains evidence carefully",
                "Maintains one clear focus",
                "Returns to the thesis",
              ],
              correctIndex: 0,
              explanation: "Unanalyzed quotes leave the logic unfinished.",
            },
      {
              id: "wr-ex-12",
              prompt: "First revision pass should emphasize…",
              choices: [
                "Whether claims, order, and paragraph logic hold",
                "Decorative fonts",
                "Only apostrophes",
                "Synonym stuffing",
              ],
              correctIndex: 0,
              explanation: "Structure and argument first.",
            },
      {
              id: "wr-ex-13",
              prompt: "“Therefore” most often signals…",
              choices: [
                "Result/conclusion",
                "Contrast",
                "Mere example",
                "A title",
              ],
              correctIndex: 0,
              explanation: "It marks consequence.",
            },
      {
              id: "wr-ex-14",
              prompt: "Cohesion without a stock transition word can come from…",
              choices: [
                "Echoing a key concept from the prior paragraph",
                "Deleting claims",
                "Removing evidence",
                "Random topic jumps",
              ],
              correctIndex: 0,
              explanation: "Conceptual bridges guide readers.",
            },
      {
              id: "wr-ex-15",
              prompt: "Proofreading for typos should usually happen…",
              choices: [
                "After larger structural revisions",
                "Before you know your thesis",
                "Instead of drafting",
                "Never, if ideas are strong",
              ],
              correctIndex: 0,
              explanation: "Polish last so you do not fix sentences you will cut.",
            },
      {
              id: "wr-ex-16",
              prompt: "A body paragraph fails if it…",
              choices: [
                "Drops evidence without commentary",
                "Includes analysis",
                "Uses a clear topic sentence",
                "Supports the thesis",
              ],
              correctIndex: 0,
              explanation: "Missing explanation breaks the argument chain.",
            },
      {
              id: "wr-ex-17",
              prompt: "Which is too broad to be a thesis?",
              choices: [
                "Technology.",
                "Our district should fund device-free advisory periods twice weekly.",
                "Phones should stay in pouches during exams.",
                "Teachers should post homework by 4 p.m.",
              ],
              correctIndex: 0,
              explanation: "A solitary noun is a topic, not a claim.",
            },
      {
              id: "wr-ex-18",
              prompt: "Strongest internal paragraph order:",
              choices: [
                "Topic sentence → evidence → explanation",
                "Quote → silence → new topic",
                "Anecdote → thesis → nowhere",
                "Conclusion → evidence → topic sentence",
              ],
              correctIndex: 0,
              explanation: "Claim–support–analysis is the reliable pattern.",
            },
      {
              id: "wr-ex-19",
              prompt: "Revision is more than spellcheck because you should also…",
              choices: [
                "Improve ideas, evidence use, and clarity",
                "Only change fonts",
                "Delete the thesis on principle",
                "Add unrelated stories",
              ],
              correctIndex: 0,
              explanation: "Substantive improvement is the point of revising.",
            },
      {
              id: "wr-ex-20",
              prompt: "A thesis should not be merely…",
              choices: [
                "A topic label with no arguable stance",
                "A debatable claim",
                "Specific",
                "Clear",
              ],
              correctIndex: 0,
              explanation: "Topics alone do not argue.",
            }
    ],
  }
}

Object.assign(QUIZZES, PREP_QUIZZES)
Object.assign(EXAMS, PREP_EXAMS)

export function getQuiz(topicId: string, stageId: string): Assessment | undefined {
  return QUIZZES[topicId]?.[stageId]
}

export function getExam(topicId: string): Assessment | undefined {
  return EXAMS[topicId]
}

function shuffleIndices(length: number): number[] {
  const indices = Array.from({ length }, (_, index) => index)
  for (let i = indices.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[indices[i], indices[j]] = [indices[j], indices[i]]
  }
  return indices
}

/** Returns a copy of the assessment with each question's choices shuffled. */
export function scrambleAssessmentChoices(assessment: Assessment): Assessment {
  return {
    ...assessment,
    questions: assessment.questions.map((question) => {
      const order = shuffleIndices(question.choices.length)
      return {
        ...question,
        choices: order.map((index) => question.choices[index]),
        correctIndex: order.indexOf(question.correctIndex),
      }
    }),
  }
}
