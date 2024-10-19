export const goThroughAllInputsIgnoreDuplicate = (
  array: string[],
  callbackFunction: (array: string[]) => void
) => {
  // Sort the array so we always start with lexicographically smallest element
  array.sort();

  // Helper function to generate permutations and skip circular rotations
  const permute = (inputArr: string[], currentPermutation: string[] = []) => {
    if (inputArr.length === 0) {
      callbackFunction(currentPermutation); // Execute the callback with the valid permutation
      return;
    }

    for (let i = 0; i < inputArr.length; i++) {
      // Skip if it's not the first position and it's equal to a previously processed element
      if (i > 0 && inputArr[i] === inputArr[0]) {
        continue; // Skip duplicate starting elements that could lead to circular shifts
      }

      const newInput = inputArr.slice(0, i).concat(inputArr.slice(i + 1));
      permute(newInput, currentPermutation.concat([inputArr[i]]));
    }
  };
  // Start generating permutations with the sorted array
  permute(array);
};

export const goThroughAllInputs = (
  array: string[],
  callbackFunction: (array: string[]) => void
) => {
  // Helper function to generate permutations
  const permute = (inputArr: string[], currentPermutation: string[] = []) => {
    if (inputArr.length === 0) {
      // When no more elements are left to permute, trigger the callback
      callbackFunction(currentPermutation);
      return;
    }

    for (let i = 0; i < inputArr.length; i++) {
      // Generate permutations by excluding the current element and exploring further
      const newInput = inputArr.slice(0, i).concat(inputArr.slice(i + 1));
      permute(newInput, currentPermutation.concat([inputArr[i]]));
    }
  };

  // Start generating permutations
  permute(array);
};
