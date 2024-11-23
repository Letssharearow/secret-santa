import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import {
  SecretSantaPair,
  Restriction,
  ImportData,
} from "../utils/common/model";

interface ISecretSantaSlice {
  names: string[];
  restrictions: Restriction[];
}

const initialState: ISecretSantaSlice = {
  names: [],
  restrictions: [],
};

const secretSantaSlice = createSlice({
  name: "counter",
  initialState: initialState,
  reducers: {
    addName: (state, action: PayloadAction<string>) => {
      // Redux Toolkit allows us to write "mutating" logic in reducers. It
      // doesn't actually mutate the state because it uses the Immer library,
      // which detects changes to a "draft state" and produces a brand new
      // immutable state based off those changes.
      // Also, no return statement is required from these functions.
      state.names.push(action.payload);
    },
    removeName: (state, action: PayloadAction<number>) => {
      const prev2 = [...state.names];
      prev2.splice(action.payload, 1);
      state.names = prev2;
    },
    addRestriction: (state, action: PayloadAction<Restriction>) => {
      state.restrictions = [...state.restrictions, action.payload];
    },
  },
});

// Action creators are generated for each case reducer function
export const { addName, removeName, addRestriction } = secretSantaSlice.actions;

export default secretSantaSlice.reducer;
