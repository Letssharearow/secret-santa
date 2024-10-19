import "./InfoMessage.css";

export const InfoMessage: React.FC = () => {
  return (
    <div className="info-message">
      <h3>How the Secret Santa Generator Works</h3>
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
          If no Restrictions are broken, the match is final. If Restrictions are
          broken, the tool tries again and keeps track of how many Restrictions
          were broken.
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
          Alternatively, you can check to run through all matches. This will
          start at a random match and permutate over all solutions and find the
          best one. This might take a while for multiple names and multiple
          restrictions, because it has to check for every combination all
          restrictions
        </li>
        <li>
          When it's done, you can download a zip file. It will contain a file
          for each person, showing who they need to give a gift to. So you can
          send each person their text-file without knowing the receiver
        </li>
      </ul>
    </div>
  );
};
