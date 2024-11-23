import { faSnowflake, faInfoCircle } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { InfoMessage } from "../InfoMessage";
import { useState } from "react";
import "./Header.css";

export const Header = () => {
  const [showInfo, setShowInfo] = useState<boolean>(false); // State to toggle InfoMessage
  const [showInfoAnimation, setShowInfoAnimation] = useState<boolean>(true); // State to toggle InfoMessage

  return (
    <>
      <header className="app-header">
        <h1>
          <FontAwesomeIcon icon={faSnowflake} /> Secret Santa Generator{" "}
          <div
            className={
              showInfo
                ? "info-icon-active"
                : `info-icon ${showInfoAnimation && "info-icon-animation"}`
            }
            onClick={() => {
              setShowInfoAnimation(false);
              setShowInfo((prev) => !prev);
            }}
          >
            <FontAwesomeIcon icon={faInfoCircle} />
          </div>
        </h1>
        {(showInfo || !showInfoAnimation) && (
          <InfoMessage showDetails={showInfo} />
        )}
      </header>
    </>
  );
};
