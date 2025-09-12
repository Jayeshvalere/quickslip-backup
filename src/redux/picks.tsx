import { createSlice, PayloadAction } from "@reduxjs/toolkit";

const initialState: any = {
  picksList: [] as any[], // For UI display (lightweight)
  wagerItemsList: [] as any[], // For wager calculations
  editPick: {} as any,
  wagerData: null,
};

const apiReducer = {
  setPicksList: (state: any, action: PayloadAction<any>) => {
    state.picksList = action.payload;
  },
  setWagerItemsList: (state: any, action: PayloadAction<any>) => {
    state.wagerItemsList = action.payload;
  },
  setEditPickValue: (state: any, action: PayloadAction<any>) => {
    state.editPick = action.payload;
  },
  setWagerData: (state: any, action: PayloadAction<any>) => {
    state.wagerData = action.payload;
  },
  clearPickData: () => initialState,
};

const createAPISlice = {
  name: "pick",
  initialState: initialState,
  reducers: apiReducer,
};

export const apiSlice = createSlice(createAPISlice);

export const { 
  setPicksList, 
  setWagerItemsList, 
  clearPickData, 
  setEditPickValue, 
  setWagerData 
} = apiSlice.actions;

export const getPicksList = (state: any) => state.pick.picksList;
export const getWagerItemsList = (state: any) => state.pick.wagerItemsList;
export const getEditPickValue = (state: any) => state.pick.editPick;
export const getWagerData = (state: any) => state.pick.wagerData;

export default apiSlice.reducer;
