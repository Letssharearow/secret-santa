import { useState } from "react";

interface Props {
  names: string[];
  onNameClick: (value: string) => void;
}

export const Names: React.FC<Props> = ({ names, onNameClick }: Props) => {
  return (
    <div className="names-list">
      {names.map((name, index) => (
        <button className="name" onClick={() => onNameClick(name)} key={index}>
          {name}
        </button>
      ))}
    </div>
  );
};
