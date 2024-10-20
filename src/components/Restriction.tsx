import { faArrowRight, faBan, faGift } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Restriction as RestrictionModel } from "../utils/common/model";

interface Props {
  restrictions: string[];
  hideIcons?: boolean;
}

export const Restriction: React.FC<Props> = ({
  restrictions,
  hideIcons,
}: Props) => {
  return (
    <div className="restriction-names">
      {restrictions.map((name, index) => (
        <span key={index} className="restriction">
          <p>{name}&nbsp;</p>
          {index !== restrictions.length - 1 && (
            <>
              <FontAwesomeIcon icon={faBan} className="icon" /> {/* Ban icon */}
              <FontAwesomeIcon icon={faGift} className="icon" />{" "}
              {/* Ban icon */}
              <FontAwesomeIcon icon={faArrowRight} className="icon" />{" "}
            </>
          )}
          {/* Ban icon */}
        </span>
      ))}
    </div>
  );
};
