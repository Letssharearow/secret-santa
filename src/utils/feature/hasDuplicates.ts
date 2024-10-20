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
    if (arr.length === 0) {
      continue;
    }
    const normalized = normalizeRotation(arr);
    if (seen.has(normalized)) {
      return true; // Duplicate found
    }
    seen.add(normalized);
  }

  return false; // No duplicates found
}
