import { hasDuplicates } from "./hasDuplicates";

describe("hasDuplicates", () => {
  it("should return false for empty array", () => {
    const result = hasDuplicates([]);
    expect(result).toBe(false);
  });
  it("should return false for empty arrays inside", () => {
    const result = hasDuplicates([[], []]);
    expect(result).toBe(false);
  });
  it("should return false for an array with unique elements", () => {
    const array = [
      [1, 2, 3],
      [4, 5, 6],
      [7, 8, 9],
    ];
    expect(hasDuplicates(array)).toBe(false);
  });
  it("should return true for exact array copies", () => {
    const result = hasDuplicates([
      ["hi", "was", "geht"],
      ["hi", "was", "geht"],
    ]);
    expect(result).toBe(true);
  });
  it("should handle arrays with different lengths", () => {
    const array = [
      [1, 2],
      [3, 4, 5],
      [1, 2], // Duplicate
    ];
    expect(hasDuplicates(array)).toBe(true);
  });
  it("should return true for rotated copies", () => {
    const result = hasDuplicates([
      ["hi", "was", "geht"],
      ["was", "geht", "hi"],
    ]);
    expect(result).toBe(true);
  });
  it("should return false for containing copies", () => {
    const result = hasDuplicates([
      ["hi", "was", "geht"],
      ["was", "geht", "hi", "extention"],
    ]);
    expect(result).toBe(false);
  });
  it("should return true for type differences", () => {
    const result = hasDuplicates([
      ["1", "2", "3"],
      [1, 2, 3],
    ]);
    expect(result).toBe(true);
  });
  it("should handle arrays with nested arrays", () => {
    const array = [
      [
        [1, 2],
        [3, 4],
      ],
      [
        [3, 4],
        [1, 2],
      ],
    ];
    expect(hasDuplicates(array)).toBe(true);
  });
  it("should handle arrays with mixed data types", () => {
    const array = [
      [1, "a", true],
      [true, "a", 1],
    ];
    expect(hasDuplicates(array)).toBe(false);
  });
});
