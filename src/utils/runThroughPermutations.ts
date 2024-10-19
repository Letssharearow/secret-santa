import { evaluateCircle } from "./evaluateNamesWithRestrictions";
import { Restriction, Result } from "./model";

// Function to swap elements in the array
function swap(array: Array<any>, index: number, j: number) {
  [array[index], array[j]] = [array[j], array[index]];
}

// Function to find the possible permutations.
// Initial value of idx is 0.
function permutations(
  result: Array<Array<any>>,
  array: Array<any>,
  index: number,
  length: number
) {
  if (index === array.length) {
    result.push([...array]);
    return;
  }

  for (let i = index; i < length; i++) {
    swap(array, index, i);
    permutations(result, array, index + 1, array.length);
    swap(array, index, i); // Backtracking
  }
}

// Function to get the permutations
export function runThroughPermutationsSkipShifts<T>(array: Array<T>) {
  const result: Array<Array<T>> = [];
  permutations(result, array, 0, 1);
  return result;
}

// Function to find the possible permutations.
// Initial value of idx is 0.
function permutationsWithCallback(
  array: Array<any>,
  index: number,
  length: number,
  callback: (array: Array<any>) => void
) {
  if (index === array.length) {
    callback(array);
    return;
  }

  for (let i = index; i < length; i++) {
    swap(array, index, i);
    permutationsWithCallback(array, index + 1, array.length, callback);
    swap(array, index, i); // Backtracking
  }
}

export function runThroughPermutationsSkipShiftsNonRecursive<T>(
  array: Array<T>
) {
  const result: Array<Array<T>> = [];
  const stack: Array<{ array: Array<any>; index: number }> = [];

  stack.push({ array: [...array], index: 1 });

  while (stack.length > 0) {
    const { array, index } = stack.pop()!;

    if (index === array.length) {
      result.push([...array]);
      continue;
    }

    for (let i = index; i < array.length; i++) {
      const newArray = [...array];
      [newArray[index], newArray[i]] = [newArray[i], newArray[index]]; // swap
      stack.push({ array: newArray, index: index + 1 });
    }
  }

  return result;
}

// Function to get the permutations
export function runCallbackPermutationsSkipShifts(
  array: Array<any>,
  callback: (array: Array<any>) => void
) {
  permutationsWithCallback(array, 0, 1, callback);
}

export function getBestFromAllPermutations(
  array: Array<string>,
  restrictions: Restriction[]
): Result {
  let bestPermutationScore = Number.MAX_VALUE;
  let bestPermutation = [...array];

  runCallbackPermutationsSkipShifts(array, (names) => {
    const score = evaluateCircle(names, restrictions);
    if (score < bestPermutationScore) {
      bestPermutation = names;
      bestPermutationScore = score;
    }
  });

  return { names: bestPermutation, weight: bestPermutationScore };
}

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
      console.log("score array JULI_FILTER", score, array);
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

export function hasDuplicates(array: Array<Array<any>>): boolean {
  const normalizeRotation = (arr: any[]): string => {
    const doubledArr = arr.concat(arr);
    const rotations = [];

    // Collect all rotations of arr
    for (let i = 0; i < arr.length; i++) {
      const rotation = doubledArr.slice(i, i + arr.length);
      rotations.push(rotation);
    }

    // Sort rotations lexicographically and pick the smallest one
    rotations.sort();
    return rotations[0].join(",");
  };

  const seen = new Set<string>();

  for (const arr of array) {
    const normalized = normalizeRotation(arr);
    if (seen.has(normalized)) {
      return true; // Duplicate found
    }
    seen.add(normalized);
  }

  return false; // No duplicates found
}
