import { getBestFromAllPermutationsNonRecursive } from "../feature/getBestFromAllPermutationsNonRecursive";
import { hasDuplicates } from "../feature/hasDuplicates";
import {
  getBestFromAllPermutations,
  runCallbackPermutationsSkipShifts,
  runThroughPermutationsSkipShifts,
  runThroughPermutationsSkipShiftsNonRecursive,
} from "./permutationsRecursive";

describe("permutations skip duplicate", () => {
  it("should run through 2 permutations for an array of 3", () => {
    const expected = [
      [0, 1, 2],
      [0, 2, 1],
    ];

    let result = runThroughPermutationsSkipShifts([0, 1, 2]);
    expect(result).toStrictEqual(expected);
    result = runThroughPermutationsSkipShiftsNonRecursive([0, 1, 2]);
    expect(result).toStrictEqual(expected.reverse());
  });
  it("should run through 6 permutations for an array of 4", () => {
    let result = runThroughPermutationsSkipShifts([0, 1, 2, 3]);
    const expected = [
      [0, 1, 2, 3],
      [0, 1, 3, 2],
      [0, 2, 1, 3],
      [0, 2, 3, 1],
      [0, 3, 2, 1],
      [0, 3, 1, 2],
    ];
    expect(result).toStrictEqual(expected);
    result = runThroughPermutationsSkipShiftsNonRecursive([0, 1, 2, 3]);
    expect(result).toStrictEqual(expected.reverse());
  });
  it("should not have duplicates", () => {
    let result = runThroughPermutationsSkipShifts([0, 1, 2, 4, 5, 6, 7, 8]);
    expect(hasDuplicates(result)).toBeFalsy();
    result = runThroughPermutationsSkipShiftsNonRecursive([
      0, 1, 2, 4, 5, 6, 7, 8,
    ]);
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
describe("getBestFromAllPermutations", () => {
  it("should select the lowest weight option", () => {
    const best = getBestFromAllPermutationsNonRecursive(
      ["Juli", "Siggi", "Vivi", "Andy"],
      [
        { names: ["Juli", "Siggi"], weight: 100 },
        { names: ["Juli", "Vivi"], weight: 1 },
        { names: ["Juli", "Andy"], weight: 5 },
      ]
    );
    expect(best.names).toStrictEqual(["Juli", "Vivi", "Andy", "Siggi"]);
  });
  it("should return only possible weight", () => {
    expect(
      getBestFromAllPermutations(
        ["Juli", "Vivi", "Siggi", "alice", "joe"],
        [
          {
            weight: 1,
            names: [
              "Juli",
              "Vivi",
              "Juli",
              "Siggi",
              "Juli",
              "alice",
              "Juli",
              "joe",
            ],
          },
        ]
      ).weight
    ).toBe(1);
  });
  it("should return only possible weight", () => {
    const circle = getBestFromAllPermutations(
      ["Juli", "Vivi", "Siggi", "alice", "joe"],
      [
        {
          weight: 2,
          names: [
            "Juli",
            "Vivi",
            "Juli",
            "Siggi",
            "Juli",
            "alice",
            "Juli",
            "joe",
          ],
        },
      ]
    );
    expect(circle.weight).toBe(2);
  });
});
