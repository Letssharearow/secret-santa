import {
  allPermuationsCheckboxLabel,
  randomGeneratorThreshhold,
} from "../utils/common/constants";
import "./InfoMessage.css";

export const InfoMessage: React.FC = () => {
  return (
    <div className="info-message">
      <div>
        Secret Santa is a fun way where each person is randomly assigned to give
        a gift to someone else
      </div>
      <h3>How to use the Secret Santa Generator</h3>
      <ul>
        <li>
          <strong>Add Names:</strong>Add all the Names you want to include in
          the draw
        </li>
        <li>
          <strong>Add Restrictions:</strong> Restrictions are rules you set to
          make sure certain people can't give gifts to each other (like family
          members, couples or people who have gifted each other last year).
        </li>
        <div>
          Click on the names to add a restriction, e.g if you want that "Randa"
          can not gift "Sarah" you have to click on Randa, then Sarah and then
          Add Restriction
        </div>
        <br></br>
        <li>
          <strong>Add Weight:</strong> The weight is only important if you have
          many rules. This way you can make a rule more important than another
        </li>
        <li>
          <strong>Generate:</strong> If you're done setting up the names and
          restrictions, click generate and you can either look at the results by
          expanding them or download a zip where each file contains the
          receiver. This way you can distribute the names without spoiling
          yourself
        </li>
        <li>
          <strong>Wait:</strong> Depending on your input it might take a while
          to generate. Give it time to find the best match
        </li>
      </ul>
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
