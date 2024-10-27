import {
  allPermuationsCheckboxLabel,
  randomGeneratorThreshhold,
} from "../utils/common/constants";
import "./InfoMessage.css";

export const InfoMessage: React.FC = () => {
  return (
    <div className="info-message">
      <h2>How to Use the Secret Santa Generator</h2>
      <ol>
        <li>
          <strong>Add Participants:</strong> Enter the names of everyone who
          wants to participate.
        </li>
        <li>
          <strong>Add Restrictions (Optional):</strong> Specify pairs of people
          who shouldn't be matched (e.g., family, past gift-givers). <br></br>
          Click on the names to add a restriction, e.g if you want that "Randa"
          can not gift "Sarah" you have to click on Randa, then Sarah and then
          on Add Restriction
        </li>
        <li>
          <strong>Generate Pairings:</strong> Click the "Generate" button to let
          the algorithm work its magic.
        </li>
        <li>
          <strong>Add Weight:</strong> With weights you can prioritize
          restrictions, higher weight means higher priority
        </li>
        <li>
          <strong>View Results:</strong> See pairings directly or download
          individual files to share with participants privately.
        </li>
      </ol>
      <h3>How the Algorithm exactly works</h3>
      <ul>
        <li>
          the tool starts with a random shuffled array of the names and
          evaluates pair by pair the restrictions
        </li>
        <li>
          if a pair in a restriction (which is just another array of names)
          matches a pair of the current array of names the weight is added for
          this array of names
        </li>
        <li>it will not stop after hitting a match but sum up all.</li>
        <li>
          ["name1", "name2", "name3"] and Restrictions ["name1", "name2",
          "name1", "name2", "name1", "name2"] with weight 1 will result in a
          weight of 1 + 1 + 1 = 3
        </li>
        <li>
          ["name1", "name2", "name3"] and Restrictions ["name1", "name2",
          "name3"] with weight 2 will result in a weight of 2 + 2 + 2 = 6
        </li>
        <li>
          if you check "{allPermuationsCheckboxLabel}" it will go through all
          permutations except duplicates (shifting an array in a circle). All
          pairs are evaluated with all restrictions until one is found with 0 or
          after running through them all, the least weight (this might take a
          while)
        </li>
        <li>
          if {allPermuationsCheckboxLabel} is not checked the tool will create a
          random array of names and evaluate it against the restrictions
        </li>
        <li>if the summed up weight is 0, it will be the result</li>
        <li>
          otherwise it will try again and after {randomGeneratorThreshhold}{" "}
          attempts it will increase the threshhold (from 0 to 1, then 1 to 2,
          etc.). So if you create a restriction for everyone with the weight
          1000 you might wait a while
        </li>
      </ul>
    </div>
  );
};
