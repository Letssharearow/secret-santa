import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import {
  SecretSantaPair,
  Restriction,
  ImportData,
} from "../utils/common/model";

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
      if (state.restricionInEdit)
        state.restrictions = [...state.restrictions, state.restricionInEdit];
    },
    addNameToRestrictionInEdit: (state, action: PayloadAction<string>) => {
      if (state.restricionInEdit)
        state.restricionInEdit.names.push(action.payload);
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
  setRestrictions,
} = secretSantaSlice.actions;

export default secretSantaSlice.reducer;
