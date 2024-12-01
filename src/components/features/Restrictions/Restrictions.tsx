import {
  addCurrentRestriction,
  deleteRestrictionAtIndex,
  setRestrictionAtIndex,
} from "../../../store/secretSantaSlice";
import { useAppDispatch, useAppSelector } from "../../../store/store";
import { AddRestrictions } from "./AddRestrictions";
import { RestrictionList } from "./RestrictionList";
import "./Restrictions.css";

export const Restrictions = () => {
  const names = useAppSelector((store) => store.secretSanta.names);
  const restrictions = useAppSelector(
    (store) => store.secretSanta.restrictions
  );
  const currentRestriction = useAppSelector(
    (store) => store.secretSanta.restricionInEdit
  );

  const dispatch = useAppDispatch();

  const onAddRestriction = () => {
    if (currentRestriction && currentRestriction.names.length > 1) {
      dispatch(addCurrentRestriction());
    } else {
      alert("Add more names to the restriction");
    }
  };

  const onWeightChange = (newValue: number, index: number) => {
    const newRestriction = { ...restrictions[index] };
    newRestriction.weight = newValue;
    dispatch(setRestrictionAtIndex({ index, newRestriction }));
  };

  if (names.length <= 2) {
    return null;
  }

  return (
    <div className="global-container">
      <AddRestrictions
        currentRestriction={currentRestriction?.names ?? []}
        onAddRestriction={onAddRestriction}
      />

      <RestrictionList
        onWeightChange={onWeightChange}
        restrictions={restrictions}
        onDeleteRestriction={(index) =>
          dispatch(deleteRestrictionAtIndex(index))
        }
      />
    </div>
  );
};
