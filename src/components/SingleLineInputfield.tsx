import "./SingleLineInputfield.css";
import React, { useState, ChangeEvent, KeyboardEvent, useRef } from "react";

interface SingleLineInputfieldProps {
  onAddName: (name: string) => void;
  placeHolder: string;
  buttonName: string;
}

export const SingleLineInputfield: React.FC<SingleLineInputfieldProps> = ({
  onAddName,
  placeHolder,
  buttonName,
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
        placeholder={placeHolder}
        className="name-input"
      />
      <button onClick={handleAddName} className="add-button">
        {buttonName}
      </button>
    </div>
  );
};
