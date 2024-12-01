import {
  allPermuationsCheckboxLabel,
  randomGeneratorThreshhold,
} from "../../utils/common/constants";
import "./InfoMessage.css";

interface Props {
  showDetails: boolean;
}

export const InfoMessage: React.FC<Props> = ({
  showDetails = false,
}: Props) => {
  return (
    <div className="info-message border">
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
          <strong>Add Weight (Optional):</strong> With weights you can
          prioritize restrictions, higher weight means higher priority
        </li>
        <li>
          <strong>Generate Pairings:</strong> Click the "Generate" button to let
          the algorithm work its magic.
        </li>
        <li>
          <strong>View Results:</strong> See pairings directly or download
          individual files to share with participants privately.
        </li>
      </ol>
      {showDetails && (
        <>
          <h2>How the Algorithm exactly works</h2>
          <ul>
            <li>
              It starts by creating a random order of names, essentially a
              random array
            </li>
            <li>
              The algorithm then compares this random order to the list of
              restrictions. Hitting one will add the weight to this particular
              order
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
              if you check "{allPermuationsCheckboxLabel}" it will go through
              all permutations step by step and remember the one with the best
              weight. It will exclude duplicates (shifting an array in a
              circle). All pairs are evaluated with all restrictions until one
              is found with 0 or after running through them all, the one with
              the least weight is taken (this might take a while)
            </li>
            <li>
              if {allPermuationsCheckboxLabel} is not checked the tool will
              create a random array of names every time and evaluate it against
              the restrictions
            </li>
            <li>if the summed up weight is 0, it will be the result</li>
            <li>
              otherwise it will shuffle and try again and after{" "}
              {randomGeneratorThreshhold}
              attempts it will increase the threshhold (from 0 to 1, then 1 to
              2, etc.). So if you create a restriction for everyone with the
              weight 1000 you might wait a while
            </li>
          </ul>
        </>
      )}
    </div>
  );
};
