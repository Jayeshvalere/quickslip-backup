import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { AuthState, RootState } from "../rootState";

const initialState: AuthState = {
  token: "",
  refreshToken: "",
  user: {} as any,
};

const authReducer = {
  setToken: (state: AuthState, action: PayloadAction<string>) => {
    state.token = action.payload;
  },
  setRefreshToken: (state: AuthState, action: PayloadAction<string>) => {
    state.refreshToken = action.payload;
  },
  setUser: (state: AuthState, action: PayloadAction<any>) => {
    state.user = action.payload;
  },

  logout: () => initialState,
};

const createAuthSlice = {
  name: "auth",
  initialState: initialState,
  reducers: authReducer,
};

export const authSlice = createSlice(createAuthSlice);

export const { setToken, setRefreshToken, setUser, logout } = authSlice.actions;

export const getToken = (state: RootState) => state.auth.token;
export const getRefreshToken = (state: RootState) => state.auth.refreshToken;

export const getUser = (state: RootState) => state.auth.user;

export default authSlice.reducer;
