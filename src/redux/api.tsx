import { createSlice, PayloadAction } from "@reduxjs/toolkit";

const initialState: any = {
  url: "" as string,
};

const apiReducer = {
  setAPIBaseUrl: (state: any, action: PayloadAction<any>) => {
    state.url = action.payload;
  },
  clearAPIBaseUrlData: () => initialState,
};

const createAPISlice = {
  name: "api",
  initialState: initialState,
  reducers: apiReducer,
};

export const apiSlice = createSlice(createAPISlice);

export const { setAPIBaseUrl, clearAPIBaseUrlData } = apiSlice.actions;

export const getAPIBaseUrl = (state: any) => state.api.url;

export default apiSlice.reducer;
