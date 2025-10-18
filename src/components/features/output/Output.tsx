import {
  faGift,
  faSpinner,
  faDownload,
  faChevronDown,
  faChevronRight,
  faUser,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useState } from "react";
import { useAppSelector } from "../../../store/store";
import { allPermuationsCheckboxLabel } from "../../../utils/common/constants";
import { SecretSantaPair } from "../../../utils/common/model";
import { shuffleArray } from "../../../utils/common/shuffleArray";
import { generateRandomSecretSantas } from "../../../utils/feature/generateRandomSecretSantas";
import { getBestFromAllPermutationsNonRecursive } from "../../../utils/feature/getBestFromAllPermutationsNonRecursive";
import { generateSecretSantaZip } from "../../../utils/gtts";
import { Checkbox } from "../../common/checkbox/Checkbox";
import "./Output.css";

export const Output = () => {
  const names = useAppSelector((store) => store.secretSanta.names);
  const restrictions = useAppSelector(
    (store) => store.secretSanta.restrictions
  );

  const [isAllPermutations, setIsAllPermutations] = useState<boolean>(true);
  const [isAudioChecked, setIsAudioChecked] = useState<boolean>(false);
  const [hasClickedDownload, setHasClickedDownload] = useState<boolean>(false);
  const [pairings, setPairings] = useState<SecretSantaPair[]>([]);
  const [showPairings, setShowPairings] = useState<boolean>(false);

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

  return (
    <div className="global-container">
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
              toggle={() =>
                alert(
                  "this feature is disable, because google only allowed free use for a year for their audio generation tool. Please hand the text file for the blind person to a suitable candidate that will read it to them, thank you for your understanding"
                )
              }
            />
            <button
              disabled={hasClickedDownload}
              onClick={() => {
                setHasClickedDownload(true);
                generateSecretSantaZip(
                  pairings,
                  { names: names, restrictions },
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
              {hasClickedDownload ? " Processing..." : " Download Names"}
            </button>
          </div>
        )}
      </div>
      {/* Pairings output */}
      {pairings.length > 0 && (
        <div className="pairings">
          <div className="parings-header">
            <h2>Reveal Pairings</h2>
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
