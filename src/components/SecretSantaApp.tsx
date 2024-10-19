import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faUser,
  faGift,
  faDownload,
  faAdd,
  faBan,
  faSnowflake,
} from "@fortawesome/free-solid-svg-icons";
import "./SecretSantaApp.css"; // Add your CSS styles here
import { Restriction, SecretSantaPair } from "../utils/model";
import { generateRandomSecretSantas } from "../utils/evaluateCircle";
import { SingleLineInputfield } from "./SingleLineInputfield";
import { generateSecretSantaZip } from "../utils/zipFileGenerator";
import { AddRestrictions } from "./AddRestrictions";
import { Names } from "./Names";
import { Restrictions } from "./Restrictions";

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
    if (names.length < 2) return [];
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

  const onDeleteRestriction = (index: number) => {
    setRestrictions((prev) => {
      const prev2 = [...prev];
      prev2.splice(index, 1);
      return prev2;
    });
  };

  const onWeightChange = (newValue: number, index: number) => {
    const newRestrictions = [...restrictions];
    newRestrictions[index].weight = newValue;
    setRestrictions(newRestrictions);
  };

  return (
    <div className="secret-santa-app">
      <header className="app-header">
        <h1>
          <FontAwesomeIcon icon={faSnowflake} /> Secret Santa Generator
        </h1>
      </header>

      <SingleLineInputfield onAddName={addName} />
      <Names names={names} onNameClick={onNameClick} />

      {names.length > 2 && (
        <>
          <AddRestrictions
            currentRestriction={currentRestriction}
            onAddRestriction={onAddRestriction}
          />
          <Restrictions
            onWeightChange={onWeightChange}
            restrictions={restrictions}
            onDeleteRestriction={onDeleteRestriction}
          />
        </>
      )}

      <div className="buttons">
        {names.length > 2 && (
          <button onClick={generateSecretSanta} className="generate-button">
            <FontAwesomeIcon icon={faGift} /> Generate Secret Santa
          </button>
        )}
        {pairings.length > 0 && (
          <button onClick={() => generateSecretSantaZip(pairings)}>
            <FontAwesomeIcon icon={faDownload} /> Download Zip
          </button>
        )}
      </div>

      {/* Pairings output */}
      {pairings.length > 0 && (
        <div className="pairings">
          <h2>Pairings</h2>
          {pairings.map((pair) => (
            <div key={pair.giver} className="pair">
              <FontAwesomeIcon icon={faUser} /> {pair.giver} → {pair.receiver}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
