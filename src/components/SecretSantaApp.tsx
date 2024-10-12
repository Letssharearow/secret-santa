import "./SecretSantaApp.css";

import React, { useState } from "react";
import { SingleLineInputfield } from "./SingleLineInputfield";
import { RestrictionsManager } from "./RestrictionsManager";
import { ToggleSwitch } from "./ToggleSwitch";
import { GenerateButton } from "./GenerateButton";
import { Restriction, SecretSantaPair } from "../utils/model";
import { evaluateCircle } from "../utils/evaluateCircle";

export const SecretSantaApp: React.FC = () => {
  const [names, setNames] = useState<string[]>([]);
  const [restrictions, setRestrictions] = useState<Restriction[]>([]);
  const [currentRestriction, setCurrentRestriction] = useState<string[]>([]);

  const [isFullCircle, setIsFullCircle] = useState<boolean>(false);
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
      alert("Please add at least two names!");
      return;
    }

    let newPairings: SecretSantaPair[] = [];

    // You can create a random pairing logic, avoiding restrictions here
    // (You can adjust this logic depending on the full-circle or random pairings logic)

    setPairings(newPairings);
    alert("Secret Santa pairings generated!");
  };

  const generateSecretSantas = (
    names: string[],
    restrictions: Restriction[]
  ) => {
    const namesCopy = [...names];
    shuffleArray(namesCopy);
    evaluateCircle(namesCopy, restrictions);
  };

  function shuffleArray(array: Array<any>) {
    for (let i = array.length - 1; i >= 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [array[i], array[j]] = [array[j], array[i]];
    }
  }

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
      <div style={{ display: "flex" }}>
        {currentRestriction.map((name, index) => (
          <>
            <p className="name" key={index}>
              {name}
            </p>
            <p>can not gift:&emsp;</p>
          </>
        ))}
        <button onClick={onAddRestriction}>Add Restriction</button>
      </div>
      <div className="names-list">
        {names.map((name, index) => (
          <button
            className="name"
            onClick={() => onNameClick(name)}
            key={index}
          >
            {name}
          </button>
        ))}
      </div>

      <div>
        {restrictions.map((restriction, index) => {
          return (
            <span style={{ display: "flex" }}>
              {restriction.names.map((name, index) => {
                return (
                  <p key={index}>
                    {name} {" > "}
                  </p>
                );
              })}
              <label>weight:</label>
              <input
                type="number"
                id="weight"
                name="weight"
                value={restriction.weight}
                defaultValue={1}
                onChange={(newValue) =>
                  onWeightChange(Number(newValue.target.value), index)
                }
                min="1"
                max="100"
              />
            </span>
          );
        })}
      </div>

      {/* Step 3: Full-circle toggle */}
      <ToggleSwitch isFullCircle={isFullCircle} onToggle={toggleFullCircle} />

      {/* Step 4: Generate button */}
      <GenerateButton onGenerate={generateSecretSanta} />

      {/* Optional: Display pairings */}
      <div className="pairings-list">
        {pairings.map((pair, index) => (
          <p key={index}>
            {pair.giver} gives a gift to {pair.receiver}
          </p>
        ))}
      </div>
    </div>
  );
};
