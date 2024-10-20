import { evaluateCircle } from "./evaluateNamesWithRestrictions";
import { Restriction, Result } from "../common/model";

export function getBestFromAllPermutationsNonRecursive<T>(
  array: Array<string>,
  restrictions: Restriction[]
): Result {
  let bestPermutationScore = Number.MAX_VALUE;
  let bestPermutation = [...array];

  const stack: Array<{ array: Array<any>; index: number }> = [];

  stack.push({ array: [...array], index: 1 });

  while (stack.length > 0) {
    const { array, index } = stack.pop()!;

    if (index === array.length) {
      const score = evaluateCircle(array, restrictions);
      if (score < bestPermutationScore) {
        bestPermutation = array;
        bestPermutationScore = score;
        if (score === 0) {
          break;
        }
      }
      continue;
    }

    for (let i = index; i < array.length; i++) {
      const newArray = [...array];
      [newArray[index], newArray[i]] = [newArray[i], newArray[index]]; // swap
      stack.push({ array: newArray, index: index + 1 });
    }
  }

  return { names: bestPermutation, weight: bestPermutationScore };
}
