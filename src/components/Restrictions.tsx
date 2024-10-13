import { useState } from "react";
import { Restriction } from "../utils/model";
import { Restriction as RestrictionComponent } from "./Restriction";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUser, faBan } from "@fortawesome/free-solid-svg-icons";
import "./Restrictions.css";

interface Props {
  restrictions: Restriction[];
  onWeightChange: (newValue: number, index: number) => void;
}

export const Restrictions: React.FC<Props> = ({
  restrictions,
  onWeightChange,
}: Props) => {
  return (
    <div className="restrictions-container">
      {restrictions.length > 0 ? (
        restrictions.map((restriction, index) => (
          <div key={index} className="restriction-item">
            <RestrictionComponent
              restriction={restriction.names}
            ></RestrictionComponent>
            <div className="restriction-weight">
              <label htmlFor={`weight-${index}`}>Weight: </label>
              <input
                type="number"
                id={`weight-${index}`}
                name="weight"
                value={restriction.weight}
                defaultValue={1}
                onChange={(newValue) =>
                  onWeightChange(Number(newValue.target.value), index)
                }
                min="1"
                max="100"
              />
            </div>
          </div>
        ))
      ) : (
        <p>No restrictions added yet.</p>
      )}
    </div>
  );
};
