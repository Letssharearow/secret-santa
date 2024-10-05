import React from "react";

interface GenerateButtonProps {
  onGenerate: () => void;
}

export const GenerateButton: React.FC<GenerateButtonProps> = ({
  onGenerate,
}) => {
  return (
    <button onClick={onGenerate} className="generate-button">
      Generate Secret Santa
    </button>
  );
};
