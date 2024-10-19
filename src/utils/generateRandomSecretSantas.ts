import { evaluateCircle } from "./evaluateNamesWithRestrictions";
import { Restriction, Result } from "./model";
import { shuffleArray } from "./shuffleArray";

export const generateRandomSecretSantas = (
  names: string[],
  restrictions: Restriction[]
): Result => {
  const namesCopy = [...names];
  let weight = 1;
  let threshholdWeight = 0;
  let i = 1;
  while (weight > threshholdWeight) {
    shuffleArray(namesCopy);
    weight = evaluateCircle(namesCopy, restrictions);
    i++;
    if (i % 100 === 0) {
      threshholdWeight++;
    }
  }
  return { names: namesCopy, weight: threshholdWeight };
};
