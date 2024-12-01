import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { Restriction } from "../utils/common/model";

interface ISecretSantaSlice {
  names: string[];
  restrictions: Restriction[];
  restricionInEdit?: Restriction;
}

const initialState: ISecretSantaSlice = {
  names: [],
  restrictions: [],
  restricionInEdit: undefined,
};

const secretSantaSlice = createSlice({
  name: "counter",
  initialState: initialState,
  reducers: {
    addName: (state, action: PayloadAction<string>) => {
      state.names.push(action.payload);
    },
    addNames: (state, action: PayloadAction<string[]>) => {
      action.payload.forEach((name) => {
        state.names.push(name);
      });
    },
    setNames: (state, action: PayloadAction<string[]>) => {
      state.names = action.payload;
    },
    removeName: (state, action: PayloadAction<number>) => {
      const prev2 = [...state.names];
      prev2.splice(action.payload, 1);
      state.names = prev2;
    },
    addCurrentRestriction: (state) => {
      if (state.restricionInEdit) {
        state.restrictions = [...state.restrictions, state.restricionInEdit];
        state.restricionInEdit = undefined;
      }
    },
    addNameToRestrictionInEdit: (state, action: PayloadAction<string>) => {
      if (state.restricionInEdit)
        state.restricionInEdit.names.push(action.payload);
      else {
        state.restricionInEdit = { names: [action.payload], weight: 1 };
      }
    },
    deleteRestrictionAtIndex: (state, action: PayloadAction<number>) => {
      const prev2 = [...state.restrictions];
      prev2.splice(action.payload, 1);
      state.restrictions = prev2;
    },
    setRestrictionAtIndex: (
      state,
      action: PayloadAction<{ index: number; newRestriction: Restriction }>
    ) => {
      state.restrictions[action.payload.index] = action.payload.newRestriction;
    },
    setRestrictions: (state, action: PayloadAction<Restriction[]>) => {
      state.restrictions = action.payload;
    },
  },
});

// Action creators are generated for each case reducer function
export const {
  addName,
  addNames,
  setNames,
  removeName,
  addNameToRestrictionInEdit,
  addCurrentRestriction,
  deleteRestrictionAtIndex,
  setRestrictionAtIndex,
  setRestrictions,
} = secretSantaSlice.actions;

export default secretSantaSlice.reducer;
