import "./InfoMessage.css";

export const InfoMessage: React.FC = () => {
  return (
    <div className="info-message">
      <h3>How to use the Secret Santa Generator</h3>
      <ul>
        <li>
          <strong>Secret Santa:</strong> A fun way where each person is randomly
          assigned to give a gift to someone else
        </li>
        <li>
          <strong>Add Names:</strong>Add all the Names you want to include in
          the draw
        </li>
        <li>
          <strong>Restrictions:</strong> These are rules you set to make sure
          certain people can't give gifts to each other (like family members,
          couples or people who have gifted each other last year).
        </li>
        <li>
          <strong>Add Restrictions:</strong> Click on the names to add a
          restriction. E.g if you want that "Randa" can not gift "Sarah" you
          have to click on Randa, then Sarah and then Add Restriction
        </li>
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
      <h3>The details of how it works</h3>
      <ul>
        <li>
          the tool starts with a random shuffled array of the names and
          evaluates pair by pair the restrictions
        </li>
        <li>
          if a pair in a restriction (which is just another array of names)
          matches a pair of the current array of names the weight is added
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
          if you check "all Permutations" it will go through all permutations
          except duplicates (shifting an array in a circle). All pairs are
          evaluated with all restrictions until all restrictions until one is
          found with 0 or after running through them all, the least weight
        </li>
      </ul>
    </div>
  );
};
