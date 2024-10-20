import { SecretSantaPair } from "../utils/common/model";

const Pairings = (pairings: SecretSantaPair[]) => {
  return (
    <div className="pairings-list">
      {pairings.map((pair, index) => (
        <p key={index}>
          {pair.giver} gives a gift to {pair.receiver}
        </p>
      ))}
    </div>
  );
};
