import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faInfoCircle,
  faUser,
  faGift,
  faDownload,
  faSnowflake,
  faChevronRight,
  faChevronDown,
  faSpinner,
} from "@fortawesome/free-solid-svg-icons";
import "./SecretSantaApp.css";
import { SingleLineInputfield } from "./SingleLineInputfield";
import { Names } from "./Names";
import { AddRestrictions } from "./AddRestrictions";
import { Restrictions } from "./Restrictions";
import { generateRandomSecretSantas } from "../utils/feature/generateRandomSecretSantas";
import {
  SecretSantaPair,
  Restriction,
  ImportData,
} from "../utils/common/model";
import { InfoMessage } from "./InfoMessage";
import { shuffleArray } from "../utils/common/shuffleArray";
import { getBestFromAllPermutationsNonRecursive } from "../utils/feature/getBestFromAllPermutationsNonRecursive";
import {
  allPermuationsCheckboxLabel,
  exportFileName,
} from "../utils/common/constants";
import { generateAudio, generateSecretSantaZip } from "../utils/gtts";
import { Checkbox } from "./Checkbox";

export const SecretSantaApp: React.FC = () => {
  const [names, setNames] = useState<string[]>([]);
  const [restrictions, setRestrictions] = useState<Restriction[]>([]);
  const [currentRestriction, setCurrentRestriction] = useState<string[]>([]);
  const [isAllPermutations, setIsAllPermutations] = useState<boolean>(true);
  const [isAudioChecked, setIsAudioChecked] = useState<boolean>(false);
  const [hasClickedDownload, setHasClickedDownload] = useState<boolean>(false);
  const [pairings, setPairings] = useState<SecretSantaPair[]>([]);
  const [showInfo, setShowInfo] = useState<boolean>(false); // State to toggle InfoMessage
  const [showInfoAnimation, setShowInfoAnimation] = useState<boolean>(true); // State to toggle InfoMessage
  const [showPairings, setShowPairings] = useState<boolean>(false); // State to toggle InfoMessage
  const [showImportField, setShowImportField] = useState<boolean>(false); // State to toggle InfoMessage

  const addName = (name: string) => {
    if (names.includes(name)) {
      alert("This name was already added");
      return;
    }
    setNames((prevNames) => [...prevNames, name]);
  };

  const toggleFullCircle = () => {
    setIsAllPermutations((prevState) => !prevState);
  };

  const generateSecretSanta = () => {
    let availableNames = [...names];
    let shuffledNames = [...names];
    shuffleArray(shuffledNames);
    const output = isAllPermutations
      ? getBestFromAllPermutationsNonRecursive(shuffledNames, restrictions)
      : generateRandomSecretSantas(availableNames, restrictions);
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
      alert("Add more names to the restriction");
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

  const importData = (json: string) => {
    let obj;
    try {
      obj = JSON.parse(json);
    } catch (error) {
      alert(error);
      return;
    }
    const importedNames = (obj as ImportData).names;
    if (importedNames) {
      setNames(importedNames);
    }
    const importedRestrictions = (obj as ImportData).restrictions;
    if (importedRestrictions) {
      setRestrictions(importedRestrictions);
    }
  };

  return (
    <div className="secret-santa-app">
      <header className="app-header">
        <h1>
          <FontAwesomeIcon icon={faSnowflake} /> Secret Santa Generator{" "}
          <div
            className={
              showInfo
                ? "info-icon-active"
                : `info-icon ${showInfoAnimation && "info-icon-animation"}`
            }
            onClick={() => {
              setShowInfoAnimation(false);
              setShowInfo((prev) => !prev);
            }}
          >
            <FontAwesomeIcon icon={faInfoCircle} />
          </div>
        </h1>
        {(showInfo || !showInfoAnimation) && (
          <InfoMessage showDetails={showInfo} />
        )}{" "}
        {/* Render InfoMessage if showInfo is true */}
      </header>

      <div style={{ display: "flex", justifyContent: "center" }}>
        <div className="input-dialogs-container">
          <SingleLineInputfield
            placeHolder="Enter at least 3 names..."
            buttonName="Add Name"
            onAddName={addName}
          />

          {showImportField ? (
            <SingleLineInputfield
              placeHolder={exportFileName + "..."}
              buttonName="Import"
              onAddName={importData}
            />
          ) : (
            <span>
              Got an import file ready?{" "}
              <a onClick={() => setShowImportField(true)}>Open import field</a>
            </span>
          )}
        </div>
      </div>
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
          <div className="download-zip-container">
            <Checkbox
              label={allPermuationsCheckboxLabel}
              checked={isAllPermutations}
              toggle={toggleFullCircle}
            ></Checkbox>
            <button onClick={generateSecretSanta} className="generate-button">
              <FontAwesomeIcon icon={faGift} /> Generate Secret Santa
            </button>
          </div>
        )}
        {pairings.length > 0 && (
          <div className="download-zip-container">
            <Checkbox
              label={"Include audios"}
              checked={isAudioChecked}
              toggle={() => setIsAudioChecked((prev) => !prev)}
            />
            <button
              disabled={hasClickedDownload}
              onClick={() => {
                setHasClickedDownload(true);
                generateSecretSantaZip(
                  pairings,
                  { names, restrictions },
                  isAudioChecked
                )
                  .then(() => setHasClickedDownload(false))
                  .catch(() => setHasClickedDownload(false)); // Ensure button re-enables on error
              }}
            >
              <FontAwesomeIcon
                icon={hasClickedDownload ? faSpinner : faDownload}
                spin={hasClickedDownload}
              />
              {hasClickedDownload ? " Processing..." : " Download Zip"}
            </button>
          </div>
        )}
      </div>

      {/* Pairings output */}
      {pairings.length > 0 && (
        <div className="pairings">
          <div className="parings-header">
            <h2>Pairings</h2>
            <div
              className="chevron-icon"
              onClick={() => setShowPairings((prev) => !prev)}
            >
              <FontAwesomeIcon
                icon={showPairings ? faChevronDown : faChevronRight}
              />
            </div>
          </div>
          {showPairings &&
            pairings.map((pair) => (
              <div key={pair.giver} className="pair">
                <FontAwesomeIcon icon={faUser} /> {pair.giver}{" "}
                <FontAwesomeIcon icon={faGift} className="icon" />→{" "}
                {pair.receiver}
              </div>
            ))}
        </div>
      )}
    </div>
  );
};
