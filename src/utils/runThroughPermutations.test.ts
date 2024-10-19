import {
  hasDuplicates,
  runCallbackPermutationsSkipShifts,
  runThroughPermutationsSkipShifts,
} from "./runThroughPermutations";
import { shuffleArray } from "./shuffleArray";

describe("permutations skip duplicate", () => {
  it("should run through 2 permutations for an array of 3", () => {
    const result = runThroughPermutationsSkipShifts([0, 1, 2]);
    expect(result).toStrictEqual([
      [0, 1, 2],
      [0, 2, 1],
    ]);
  });
  it("should run through 6 permutations for an array of 4", () => {
    const result = runThroughPermutationsSkipShifts([0, 1, 2, 3]);
    expect(result).toStrictEqual([
      [0, 1, 2, 3],
      [0, 1, 3, 2],
      [0, 2, 1, 3],
      [0, 2, 3, 1],
      [0, 3, 2, 1],
      [0, 3, 1, 2],
    ]);
  });
  it("should not have duplicates", () => {
    const result = runThroughPermutationsSkipShifts([0, 1, 2, 4, 5, 6, 7, 8]);
    expect(hasDuplicates(result)).toBeFalsy();
  });
});

describe("permutations skip duplicate with callback", () => {
  it("should run through 2 permutations for an array of 3", () => {
    const mockCallback = jest.fn();
    runCallbackPermutationsSkipShifts([0, 1, 2], mockCallback);
    expect(mockCallback).toHaveBeenCalledTimes(2);
  });
  it("should run through 6 permutations for an array of 4", () => {
    const mockCallback = jest.fn();
    runCallbackPermutationsSkipShifts([0, 1, 2, 4], mockCallback);
    expect(mockCallback).toHaveBeenCalledTimes(6);
  });
  it("should run through 5040 permutations for an array of 9", () => {
    const mockCallback = jest.fn();
    runCallbackPermutationsSkipShifts([0, 1, 2, 4, 5, 6, 7, 8], mockCallback);
    expect(mockCallback).toHaveBeenCalledTimes(5040);
  });
});
