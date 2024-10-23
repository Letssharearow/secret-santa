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
          The tool tries different ways of matching people and checks if any
          rules are broken.
        </li>
        <li>
          <strong>Restrictions:</strong> These are rules you set to make sure
          certain people can't give gifts to each other (like family members,
          couples or people who have gifted each other last year).
        </li>
        <li>
          The tool will evaluate circle of names with the restrictions. If no
          Restrictions are broken, the match is final
        </li>
        <li>
          The more Restrictions that are broken, the less likely that match will
          be chosen.
        </li>
        <li>
          If the tool can't find a perfect match after a while, it will lower
          the threshhold a bit to find the best possible match.
        </li>
        <li>
          Alternatively, you can check to run through all matches. This might
          take a while for multiple names and multiple restrictions, because it
          has to check for every combination all restrictions
        </li>
        <li>
          When it's done, you can download a zip file. It will contain a file
          for each person, showing who they need to give a gift to. So you can
          send each person their text-file without knowing the receiver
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
