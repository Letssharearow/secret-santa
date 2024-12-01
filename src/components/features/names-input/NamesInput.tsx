import { useState } from "react";
import {
  addName,
  setNames,
  addNameToRestrictionInEdit,
  setRestrictions,
} from "../../../store/secretSantaSlice";
import { exportFileName } from "../../../utils/common/constants";
import { SingleLineInputfield } from "../../common/single-line-inputfield/SingleLineInputfield";
import { ImportData } from "../../../utils/common/model";
import { Names } from "../../Names";
import { useAppDispatch, useAppSelector } from "../../../store/store";
import "./NamesInput.css";

export const NamesInput = () => {
  const names = useAppSelector((store) => store.secretSanta.names);
  const dispatch = useAppDispatch();

  const [showImportField, setShowImportField] = useState<boolean>(false); // State to toggle InfoMessage

  const onNameClick = (name: string) => {
    dispatch(addNameToRestrictionInEdit(name));
  };

  const importData = (json: string) => {
    let obj;
    try {
      obj = JSON.parse(json);
    } catch (error) {
      alert(error);
      return;
    }
    const importedNames = (obj as ImportData).names;
    if (importedNames) {
      dispatch(setNames(importedNames));
    }
    const importedRestrictions = (obj as ImportData).restrictions;
    if (importedRestrictions) {
      dispatch(setRestrictions(importedRestrictions));
    }
  };

  return (
    <div className="global-container">
      <div style={{ display: "flex", justifyContent: "center" }}>
        <div className="input-dialogs-container">
          <SingleLineInputfield
            placeHolder="Enter at least 3 names..."
            buttonName="Add Name"
            onAddName={(input) => dispatch(addName(input))}
          />

          {showImportField ? (
            <SingleLineInputfield
              placeHolder={exportFileName + "..."}
              buttonName="Import"
              onAddName={importData}
            />
          ) : (
            <span>
              Got an import file ready?{" "}
              <a href="#" onClick={() => setShowImportField(true)}>
                Open import field
              </a>
            </span>
          )}
        </div>
      </div>
      <Names names={names} onNameClick={onNameClick} />
    </div>
  );
};
