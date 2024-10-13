import { useState } from "react";
import { Restriction } from "../utils/model";
import { Restriction as RestrictionComponent } from "./Restriction";

interface Props {
  restrictions: Restriction[];
  onWeightChange: (newValue: number, index: number) => void;
}

export const Restrictions: React.FC<Props> = ({
  restrictions,
  onWeightChange,
}: Props) => {
  return (
    <div>
      {restrictions.map((restriction, index) => {
        return (
          <span key={index} style={{ display: "flex" }}>
            <RestrictionComponent
              restriction={restriction.names}
            ></RestrictionComponent>
            <label>weight:</label>
            <input
              type="number"
              id="weight"
              name="weight"
              value={restriction.weight}
              defaultValue={1}
              onChange={(newValue) =>
                onWeightChange(Number(newValue.target.value), index)
              }
              min="1"
              max="100"
            />
          </span>
        );
      })}
    </div>
  );
};
