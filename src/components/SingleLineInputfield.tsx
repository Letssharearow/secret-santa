import "./SingleLineInputfield.css";
import React, { useState, ChangeEvent, KeyboardEvent, useRef } from "react";

interface SingleLineInputfieldProps {
  onAddName: (name: string) => void; // Callback to send name to parent
}

export const SingleLineInputfield: React.FC<SingleLineInputfieldProps> = ({
  onAddName,
}) => {
  const [name, setName] = useState<string>("");

  const ref = useRef<HTMLInputElement>(null);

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
      ref.current?.focus();
    }
  };

  return (
    <div className="input-container">
      <input
        type="text"
        value={name}
        ref={ref}
        onChange={handleInputChange}
        onKeyDown={handleKeyPress}
        placeholder="Enter at least 3 names..."
        className="name-input"
      />
      <button onClick={handleAddName} className="add-button">
        Add Name
      </button>
    </div>
  );
};
