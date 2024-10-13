import React from "react";
import { render, screen } from "@testing-library/react";
import {
  evaluateCircle,
  calculateRestrictionWeight,
  generateRandomSecretSantas,
} from "./evaluateCircle";

describe("generateRandomSecretSantas", () => {
  it("should set the threshhold to 1", () => {
    expect(
      generateRandomSecretSantas(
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
      ).threshholdWeight
    ).toBe(1);
  });
  it("should set the threshhold to 2", () => {
    const circle = generateRandomSecretSantas(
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
    console.log("circle JULI_FILTER", circle);
    expect(circle.threshholdWeight).toBe(2);
  });
});
describe("evaluateCircle", () => {
  it("should return 0 if names are empty", () => {
    expect(
      evaluateCircle(
        [],
        [
          { weight: 5, names: ["bob", "alice"] },
          { weight: 3, names: ["alice", "joe"] },
          { weight: 2, names: ["joe", "rick"] },
          { weight: 7, names: ["rick", "bob"] },
        ]
      )
    ).toBe(0);
  });
  it("should return 0 if restrictions are empty", () => {
    expect(evaluateCircle(["bob", "alice", "joe", "rick"], [])).toBe(0);
  });

  it("should return 0 if there is only one name", () => {
    expect(evaluateCircle(["alice"], [])).toBe(0);
  });

  it("should return the sum of weights for adjacent pairs", () => {
    expect(
      evaluateCircle(
        ["bob", "alice", "joe", "rick"],
        [
          { weight: 5, names: ["bob", "alice"] },
          { weight: 3, names: ["alice", "joe"] },
          { weight: 2, names: ["joe", "rick"] },
          { weight: 7, names: ["rick", "bob"] },
        ]
      )
    ).toBe(17); // 5 + 3 + 2 + 7
  });

  it("should return the sum of weights for adjacent pairs 2", () => {
    expect(
      evaluateCircle(
        ["Andy", "Siggi", "Mama", "Papa", "Juli", "Philipp", "Vivi", "Vere"],
        [
          {
            names: ["Juli", "Vivi"],
            weight: 1,
          },
          {
            names: [
              "Juli",
              "Vivi",
              "Juli",
              "Siggi",
              "Juli",
              "Andy",
              "Juli",
              "Philipp",
              "Juli",
              "Vere",
              "Juli",
              "Mama",
              "Juli",
              "Papa",
            ],
            weight: 6,
          },
        ]
      )
    ).toBe(6); //
  });

  it("should handle non-adjacent pairs correctly", () => {
    expect(
      evaluateCircle(
        ["bob", "alice", "joe", "rick"],
        [
          { weight: 5, names: ["bob", "alice"] },
          { weight: 3, names: ["joe", "rick"] },
        ]
      )
    ).toBe(8); // 5 + 3
  });

  it("should count duplicate pairs twice", () => {
    expect(
      evaluateCircle(
        ["bob", "alice", "joe", "rick"],
        [
          { weight: 5, names: ["bob", "alice"] },
          { weight: 3, names: ["alice", "joe"] },
          { weight: 2, names: ["joe", "rick"] },
          { weight: 7, names: ["rick", "bob"] },
          { weight: 20, names: ["bob", "alice"] },
        ]
      )
    ).toBe(37); // Duplicate pairs are not counted twice
  });

  it("should include duplicate names", () => {
    expect(
      evaluateCircle(
        ["bob", "alice", "bob", "rick"],
        [
          { weight: 5, names: ["bob", "alice"] },
          { weight: 3, names: ["alice", "bob"] },
          { weight: 2, names: ["bob", "rick"] },
        ]
      )
    ).toBe(10);
  });
});

describe("calculateRestrictionWeight", () => {
  it("should return 0 if no restrictions match", () => {
    expect(
      calculateRestrictionWeight("john", "doe", [
        { weight: 1, names: ["alice", "bob"] },
        { weight: 25, names: ["doe", "bob"] },
        { weight: 3, names: ["doe", "john"] },
        { weight: 8, names: ["bob", "john"] },
      ])
    ).toBe(0);
  });

  it("should return sum if multiple restrictions match", () => {
    expect(
      calculateRestrictionWeight("john", "doe", [
        { weight: 1, names: ["john", "doe", "bob"] },
        { weight: 2, names: ["bob", "john", "doe"] },
        { weight: 25, names: ["doe", "john"] },
        { weight: 18, names: ["bob", "john"] },
      ])
    ).toBe(3);
  });

  it("should ignore multiple matching names in restriction", () => {
    expect(
      calculateRestrictionWeight("john", "doe", [
        { weight: 1, names: ["john", "doe", "bob", "john", "doe"] },
        { weight: 2, names: ["bob", "john", "doe"] },
        { weight: 25, names: ["doe", "john"] },
        { weight: 18, names: ["bob", "john"] },
      ])
    ).toBe(3);
  });

  it("should return the correct weight for an exact match", () => {
    expect(
      calculateRestrictionWeight("alice", "bob", [
        { weight: 5, names: ["alice", "bob"] },
      ])
    ).toBe(5);
  });

  it("should not match when the name's are ordered differently", () => {
    expect(
      calculateRestrictionWeight("charlie", "david", [
        { weight: 2, names: ["charlie", "david"] },
        { weight: 8, names: ["david", "charlie"] },
      ])
    ).toBe(2);
  });

  it("should return 0 if names are not adjacent in any restriction", () => {
    expect(
      calculateRestrictionWeight("emily", "frank", [
        { weight: 3, names: ["emily", "george"] },
        { weight: 7, names: ["frank", "henry"] },
      ])
    ).toBe(0);
  });

  it("should return 0 if names are ordered the opposite", () => {
    expect(
      calculateRestrictionWeight("emily", "frank", [
        { weight: 7, names: ["emily", "henry"] },
        { weight: 3, names: ["frank", "emily"] },
        { weight: 4, names: ["frank", "henry"] },
      ])
    ).toBe(0);
  });

  it("should return 0 for empty restrictions", () => {
    expect(calculateRestrictionWeight("frank", "bob", [])).toBe(0);
    expect(calculateRestrictionWeight("alice", "emily", [])).toBe(0);
    expect(calculateRestrictionWeight("henry", "frank", [])).toBe(0);
  });

  it("should return 0 for empty name", () => {
    expect(
      calculateRestrictionWeight("frank", "", [
        { weight: 3, names: ["frank", ""] },
      ])
    ).toBe(0);
    expect(
      calculateRestrictionWeight("", "alice", [
        { weight: 13, names: ["", "alice"] },
      ])
    ).toBe(0);
    expect(
      calculateRestrictionWeight("", "", [{ weight: 23, names: ["", ""] }])
    ).toBe(0);
  });

  it("should return 0 for equal names", () => {
    expect(
      calculateRestrictionWeight("", "", [{ weight: 3, names: ["", ""] }])
    ).toBe(0);
    expect(
      calculateRestrictionWeight("alice", "alice", [
        { weight: 2, names: ["alice", "alice"] },
      ])
    ).toBe(0);
    expect(
      calculateRestrictionWeight("bob", "bob", [
        { weight: 6, names: ["bob", "bob"] },
      ])
    ).toBe(0);
  });

  /*   it('should handle null or undefined names correctly', () => {
    expect(calculateRestrictionWeight(null, 'bob', [])).toBe(0);
    expect(calculateRestrictionWeight('alice', undefined, [])).toBe(0);
    expect(calculateRestrictionWeight(null, undefined, [])).toBe(0);
  }); */

  /* 
  it('should handle null or undefined restrictions array correctly', () => {
    expect(calculateRestrictionWeight('john', 'doe', null)).toBe(0);
    expect(calculateRestrictionWeight('john', 'doe', undefined)).toBe(0);
  }); */
});
