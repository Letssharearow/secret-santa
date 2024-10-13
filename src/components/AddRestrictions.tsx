import { useState } from "react";

interface Props {
  currentRestriction: string[];
  onAddRestriction: () => void;
}

export const AddRestrictions: React.FC<Props> = ({
  currentRestriction,
  onAddRestriction,
}: Props) => {
  return (
    <div style={{ display: "flex" }}>
      {currentRestriction.map((name, index) => (
        <>
          <p className="name" key={index}>
            {name}
          </p>
          <p>can not gift:&emsp;</p>
        </>
      ))}
      <button onClick={onAddRestriction}>Add Restriction</button>
    </div>
  );
};
