import React, { useState } from "react";

interface RestrictionsManagerProps {
  names: string[];
  onAddRestriction: (restriction: [string, string]) => void;
}

export const RestrictionsManager: React.FC<RestrictionsManagerProps> = ({
  names,
  onAddRestriction,
}) => {
  const [firstName, setFirstName] = useState<string>("");
  const [secondName, setSecondName] = useState<string>("");

  const handleAddRestriction = () => {
    if (firstName && secondName && firstName !== secondName) {
      onAddRestriction([firstName, secondName]); // Send restriction pair to parent
      setFirstName("");
      setSecondName("");
    }
  };

  return (
    <div className="restrictions-manager">
      <h3>Add Restriction</h3>
      <select value={firstName} onChange={(e) => setFirstName(e.target.value)}>
        <option value="">Select First Person</option>
        {names.map((name, index) => (
          <option key={index} value={name}>
            {name}
          </option>
        ))}
      </select>

      <select
        value={secondName}
        onChange={(e) => setSecondName(e.target.value)}
      >
        <option value="">Select Second Person</option>
        {names.map((name, index) => (
          <option key={index} value={name}>
            {name}
          </option>
        ))}
      </select>

      <button onClick={handleAddRestriction}>Add Restriction</button>
    </div>
  );
};
