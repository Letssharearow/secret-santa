import { faArrowRight, faBan } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Restriction as RestrictionModel } from "../utils/model";

interface Props {
  restriction: string[];
}

export const Restriction: React.FC<Props> = ({ restriction }: Props) => {
  return (
    <div className="restriction-names">
      {restriction.map((name, index) => (
        <span key={index} className="restriction">
          <p>{name}&nbsp;</p>
          <FontAwesomeIcon icon={faBan} className="icon" /> {/* Ban icon */}
          <FontAwesomeIcon icon={faArrowRight} className="icon" />{" "}
          {/* Ban icon */}
        </span>
      ))}
    </div>
  );
};
