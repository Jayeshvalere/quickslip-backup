import { createSlice, PayloadAction } from "@reduxjs/toolkit";

const initialState: any = {
  ccList: [] as any[],
  coordinate: {} as any,
};

const apiReducer = {
  setCcList: (state: any, action: PayloadAction<any>) => {
    state.ccList = action.payload;
  },
  setCoordinate: (state: any, action: PayloadAction<any>) => {
    state.coordinate = action.payload;
  },
  clearCountryData: () => initialState,
};

const createAPISlice = {
  name: "country",
  initialState: initialState,
  reducers: apiReducer,
};

export const apiSlice = createSlice(createAPISlice);

export const { setCcList, setCoordinate, clearCountryData } = apiSlice.actions;

export const getCcList = (state: any) => state.country.ccList;
export const getCoordinate = (state: any) => state.country.coordinate;

export default apiSlice.reducer;
