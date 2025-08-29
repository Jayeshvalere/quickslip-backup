import { configureStore, combineReducers } from "@reduxjs/toolkit";
import authReducer from "./slices/authSlice";
import apiReducer from "./api";
import pickReducer from "./slices/picks";
import countryReducer from "./slices/country";
import leagueReducer from "./slices/league";
import { authApiCall } from "@api/auth";
import { lobbyApiCall } from "@api/lobby";
import { promoApicall } from "@api/promo";
import { slipApicall } from "@api/slip";
import { ProfileApiCall } from "@api/profile";
import { SearchApiCall } from "@api/search";
import { transactionApicall } from "@api/transaction";
import { bankApicall } from "@api/bank";
import { cmsApiCall } from "@api/cms";
import { notifApiCall } from "@api/notification";
import { countryApiCall } from "@api/country";
import { locationApiCall } from "@api/location";

const rootReducer = combineReducers({
  auth: authReducer,
  api: apiReducer,
  pick: pickReducer,
  country: countryReducer,
  league: leagueReducer,
  [authApiCall.reducerPath]: authApiCall.reducer,
  [lobbyApiCall.reducerPath]: lobbyApiCall.reducer,
  [promoApicall.reducerPath]: promoApicall.reducer,
  [slipApicall.reducerPath]: slipApicall.reducer,
  [ProfileApiCall.reducerPath]: ProfileApiCall.reducer,
  [SearchApiCall.reducerPath]: SearchApiCall.reducer,
  [transactionApicall.reducerPath]: transactionApicall.reducer,
  [bankApicall.reducerPath]: bankApicall.reducer,
  [cmsApiCall.reducerPath]: cmsApiCall.reducer,
  [notifApiCall.reducerPath]: notifApiCall.reducer,
  [countryApiCall.reducerPath]: countryApiCall.reducer,
  [locationApiCall.reducerPath]: locationApiCall.reducer,
});

export const STORE = configureStore({
  reducer: rootReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(
      authApiCall.middleware,
      lobbyApiCall.middleware,
      promoApicall.middleware,
      slipApicall.middleware,
      ProfileApiCall.middleware,
      SearchApiCall.middleware,
      transactionApicall.middleware,
      bankApicall.middleware,
      cmsApiCall.middleware,
      notifApiCall.middleware,
      countryApiCall.middleware,
      locationApiCall.middleware
    ),
});
