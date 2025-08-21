import { createSlice, PayloadAction } from "@reduxjs/toolkit";

const initialState: any = {
  picksList: [] as any[],
  editPick: {} as any,
};

const apiReducer = {
  setPicksList: (state: any, action: PayloadAction<any>) => {
    state.picksList = action.payload;
  },
  setEditPickValue: (state: any, action: PayloadAction<any>) => {
    state.editPick = action.payload;
  },
  clearPickData: () => initialState,
};

const createAPISlice = {
  name: "pick",
  initialState: initialState,
  reducers: apiReducer,
};

export const apiSlice = createSlice(createAPISlice);

export const { setPicksList, clearPickData, setEditPickValue } =
  apiSlice.actions;

export const getPicksList = (state: any) => state.pick.picksList;
export const getEditPickValue = (state: any) => state.pick.editPick;

export default apiSlice.reducer;
