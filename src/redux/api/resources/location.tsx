import { createApi } from "@reduxjs/toolkit/query/react";
import ApiEndpoint, { API_BASE_URL } from "@services/api/apiList";
import { fetchBaseQuery, BaseQueryFn } from "@reduxjs/toolkit/query/react";
import { FetchArgs, FetchBaseQueryError } from "@reduxjs/toolkit/query";
import { getNewToken } from "../getNewToken";

// Type definitions
interface LocationRequest {
  longitude: string;
  latitude: string;
}

interface LocationResponse {
  status: string;
  message: string;
  data?: any; // Keep as any since response structure might vary
}

interface ApiState {
  auth: {
    token: string;
  };
}

type BaseQuery = BaseQueryFn<string | FetchArgs, unknown, FetchBaseQueryError>;

const createBaseQuery = (token?: string) =>
  fetchBaseQuery({
    baseUrl: API_BASE_URL,
    prepareHeaders: (headers) => {
      if (token) {
        headers.set("Authorization", `Bearer ${token}`);
      }
      return headers;
    },
  });

const baseQuery: BaseQuery = async (args, api, extraOptions) => {
  const state: ApiState = api.getState() as ApiState;
  const token = state.auth.token;
  let result = await createBaseQuery(token)(args, api, extraOptions);
  const errdata = result?.error?.data as any;
  if (errdata?.status == "error" && errdata?.message == "UNAUTH") {
    const newToken = await getNewToken();
    result = await createBaseQuery(newToken)(args, api, extraOptions);
  }
  return result;
};

export const locationApiCall = createApi({
  reducerPath: "locationApiCall",
  baseQuery,
  endpoints: (builder) => ({
    fetchLocation: builder.mutation<LocationResponse, LocationRequest>({
      query: (data) => ({
        url: ApiEndpoint.fetchLocation,
        method: "POST",
        body: { longitude: data?.longitude, latitude: data?.latitude },
      }),
    }),
  }),
});

export const { useFetchLocationMutation } = locationApiCall;
