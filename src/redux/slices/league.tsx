import { createSlice, PayloadAction } from "@reduxjs/toolkit";

const initialState: any = {
  leagueIds: [] as any[],
};

const apiReducer = {
  setLeagueIds: (state: any, action: PayloadAction<any>) => {
    state.leagueIds = action.payload;
  },
  clearLeagueIds: () => initialState,
};

const createAPISlice = {
  name: "league",
  initialState: initialState,
  reducers: apiReducer,
};

export const apiSlice = createSlice(createAPISlice);

export const { setLeagueIds, clearLeagueIds } = apiSlice.actions;

export const getLeagueIds = (state: any) => state.league.leagueIds;

export default apiSlice.reducer;
