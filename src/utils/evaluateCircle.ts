import { Restriction } from "./model";
import { shuffleArray } from "./shuffleArray";

export const generateRandomSecretSantas = (
  names: string[],
  restrictions: Restriction[]
) => {
  const namesCopy = [...names];
  let weight = 1;
  let threshholdWeight = 0;
  let i = 1;
  while (weight > threshholdWeight) {
    shuffleArray(namesCopy);
    weight = evaluateCircle(namesCopy, restrictions);
    console.log("restrictions JULI_FILTER", restrictions);
    console.log("namesCopy JULI_FILTER", namesCopy);
    console.log("weight JULI_FILTER", weight);
    i++;
    if (i % 100 === 0) {
      threshholdWeight++;
    }
  }
  return { names: namesCopy, threshholdWeight };
};

export const evaluateCircle = (
  names: string[],
  restrictions: Restriction[]
): number => {
  if (names.length === 0 || restrictions.length == 0) {
    return 0;
  }

  let name1 = names[names.length - 1];
  let name2 = names[0];
  let circleWeight = 0;
  for (let index = 0; index < names.length; index++) {
    circleWeight += calculateRestrictionWeight(name1, name2, restrictions);
    name1 = names[index];
    name2 = names[index + 1];
  }
  return circleWeight;
};

export const calculateRestrictionWeight = (
  name1: string,
  name2: string,
  restrictions: Restriction[]
): number => {
  if (name1 === name2 || name1 === "" || name2 === "") {
    return 0;
  }
  let count = 0;
  restrictions.forEach((restriction) => {
    for (let i = 0; i < restriction.names.length; i++) {
      if (
        i + 1 !== restriction.names.length &&
        name1 === restriction.names[i] &&
        name2 === restriction.names[i + 1]
      ) {
        count += restriction.weight;
        break;
      }
    }
  });
  return count;
};
