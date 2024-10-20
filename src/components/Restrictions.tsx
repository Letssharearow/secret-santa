import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUser, faBan, faTrash } from "@fortawesome/free-solid-svg-icons";
import { Restriction as RestrictionComponent } from "./Restriction";
import "./Restrictions.css";
import { Restriction } from "../utils/common/model";

interface Props {
  restrictions: Restriction[];
  onWeightChange: (newValue: number, index: number) => void;
  onDeleteRestriction: (index: number) => void; // Function to delete a restriction
}

export const Restrictions: React.FC<Props> = ({
  restrictions,
  onWeightChange,
  onDeleteRestriction,
}: Props) => {
  return (
    <div className="restrictions-container">
      {restrictions.length > 0 ? (
        restrictions.map((restriction, index) => (
          <div key={index} className="restriction-item">
            <RestrictionComponent
              restrictions={restriction.names}
            ></RestrictionComponent>

            <div className="restriction-end">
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

              {/* Delete Button */}
              <button
                className="delete-button"
                onClick={() => onDeleteRestriction(index)}
                title="Delete Restriction"
              >
                <FontAwesomeIcon icon={faTrash} />
              </button>
            </div>
          </div>
        ))
      ) : (
        <p>
          After adding a restriction, it will show up here, and you can set a
          weight (importance) for it.
        </p>
      )}
    </div>
  );
};
