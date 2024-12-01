import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import "./AddRestrictions.css";
import { Restriction } from "./Restriction";
import { faPlus } from "@fortawesome/free-solid-svg-icons";

interface Props {
  currentRestriction: string[];
  onAddRestriction: () => void;
}

export const AddRestrictions: React.FC<Props> = ({
  currentRestriction,
  onAddRestriction,
}: Props) => {
  return (
    <div className="add-restrictions-container">
      {currentRestriction.length > 0 ? (
        <>
          <Restriction restrictions={currentRestriction}></Restriction>
          <button className="add-restriction-btn" onClick={onAddRestriction}>
            <FontAwesomeIcon icon={faPlus} /> Add Restriction
          </button>
        </>
      ) : (
        <p>Click Names to Add a restriction</p>
      )}
    </div>
  );
};
