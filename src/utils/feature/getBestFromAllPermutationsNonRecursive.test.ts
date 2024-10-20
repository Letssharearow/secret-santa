import {
  getBestFromAllPermutations,
  runCallbackPermutationsSkipShifts,
  runThroughPermutationsSkipShifts,
  runThroughPermutationsSkipShiftsNonRecursive,
} from "../common/permutationsRecursive";
import { hasDuplicates } from "./hasDuplicates";
import { getBestFromAllPermutationsNonRecursive } from "./getBestFromAllPermutationsNonRecursive";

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
