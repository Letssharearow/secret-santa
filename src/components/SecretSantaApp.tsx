import "./SecretSantaApp.css";

import React, { useState } from "react";
import { SingleLineInputfield } from "./SingleLineInputfield";
import { RestrictionsManager } from "./RestrictionsManager";
import { ToggleSwitch } from "./ToggleSwitch";
import { GenerateButton } from "./GenerateButton";
import { Restriction, SecretSantaPair } from "../utils/model";
import {
  evaluateCircle,
  generateRandomSecretSantas,
} from "../utils/evaluateCircle";
import { shuffleArray } from "../utils/shuffleArray";
import { generateSecretSantaZip } from "../utils/zipFileGenerator";
import { AddRestrictions } from "./AddRestrictions";
import { Restrictions } from "./Restrictions";
import { Names } from "./Names";

export const SecretSantaApp: React.FC = () => {
  const [names, setNames] = useState<string[]>([]);
  const [restrictions, setRestrictions] = useState<Restriction[]>([]);
  const [currentRestriction, setCurrentRestriction] = useState<string[]>([]);

  const [isFullCircle, setIsFullCircle] = useState<boolean>(true);
  const [pairings, setPairings] = useState<SecretSantaPair[]>([]);

  const addName = (name: string) => {
    if (names.includes(name)) {
      alert("this name was already added");
      return;
    }
    setNames((prevNames) => [...prevNames, name]);
  };

  const toggleFullCircle = () => {
    setIsFullCircle((prevState) => !prevState);
  };

  const generateSecretSanta = () => {
    // Core logic to generate Secret Santa pairings
    let availableNames = [...names];

    if (availableNames.length <= 2) {
      alert("Please add at least three names!");
      return;
    }
    const output = generateRandomSecretSantas(availableNames, restrictions);
    let newPairings: SecretSantaPair[] = createPairings(output.names);
    setPairings(newPairings);
  };

  const createPairings = (names: string[]): SecretSantaPair[] => {
    if (names.length < 2) {
      return [];
    }
    const pairs: SecretSantaPair[] = [];

    let name1 = names[names.length - 1];
    let name2 = names[0];
    for (let index = 0; index < names.length; index++) {
      pairs.push({ giver: name1, receiver: name2 });
      name1 = names[index];
      name2 = names[index + 1];
    }
    return pairs;
  };

  const onNameClick = (name: string) => {
    setCurrentRestriction([...currentRestriction, name]);
  };

  const onAddRestriction = () => {
    if (currentRestriction.length > 1) {
      setRestrictions([
        ...restrictions,
        { names: currentRestriction, weight: 1 },
      ]);
      setCurrentRestriction([]);
    } else {
      alert("Add More names to Restriction");
    }
  };

  const onWeightChange = (newValue: number, index: number) => {
    const newRestrictions = [...restrictions];
    newRestrictions[index].weight = newValue;
    setRestrictions(newRestrictions);
  };

  return (
    <div className="secret-santa-app">
      <h1>Secret Santa Generator</h1>
      {/* Step 1: Add names */}
      <SingleLineInputfield onAddName={addName} />
      <AddRestrictions
        currentRestriction={currentRestriction}
        onAddRestriction={onAddRestriction}
      ></AddRestrictions>
      <Names names={names} onNameClick={onNameClick}></Names>
      <Restrictions
        onWeightChange={onWeightChange}
        restrictions={restrictions}
      ></Restrictions>
      <button onClick={generateSecretSanta} className="generate-button">
        Generate Secret Santa
      </button>
      <button
        disabled={pairings.length === 0}
        onClick={() => generateSecretSantaZip(pairings)}
      >
        Download Zip
      </button>
    </div>
  );
};
