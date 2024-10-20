import React from "react";
import { render, screen } from "@testing-library/react";
import { generateRandomSecretSantas } from "./generateRandomSecretSantas";
import {
  evaluateCircle,
  calculateRestrictionWeight,
} from "./evaluateNamesWithRestrictions";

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
      ).weight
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
    expect(circle.weight).toBe(2);
  });
});
