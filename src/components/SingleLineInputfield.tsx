import "./SingleLineInputfield.css";
import React, { useState, ChangeEvent, KeyboardEvent } from "react";

interface SingleLineInputfieldProps {
  onAddName: (name: string) => void; // Callback to send name to parent
}

export const SingleLineInputfield: React.FC<SingleLineInputfieldProps> = ({
  onAddName,
}) => {
  const [name, setName] = useState<string>("");

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    setName(e.target.value);
  };

  const handleAddName = () => {
    if (name.trim()) {
      onAddName(name); // Send name back to parent
      setName("");
    }
  };

  const handleKeyPress = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      handleAddName();
    }
  };

  return (
    <div className="input-container">
      <input
        type="text"
        value={name}
        onChange={handleInputChange}
        onKeyPress={handleKeyPress}
        placeholder="Enter a name..."
        className="name-input"
      />
      <button onClick={handleAddName} className="add-button">
        Add Name
      </button>
    </div>
  );
};
