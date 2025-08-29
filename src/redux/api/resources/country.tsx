import { createApi } from "@reduxjs/toolkit/query/react";
import ApiEndpoint, { BASE_URL } from "@services/api/apiList";
import { fetchBaseQuery, BaseQueryFn } from "@reduxjs/toolkit/query/react";
import { FetchArgs, FetchBaseQueryError } from "@reduxjs/toolkit/query";
import { getNewToken } from "../getNewToken";

// Type definitions
interface Country {
  _id: string;
  name: string;
  code: string;
  flag?: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

interface CountryListResponse {
  status: string;
  message: string;
  data: Country[];
}

interface ApiState {
  auth: {
    token: string;
  };
}

type BaseQuery = BaseQueryFn<string | FetchArgs, unknown, FetchBaseQueryError>;

const createBaseQuery = (token?: string) =>
  fetchBaseQuery({
    baseUrl: BASE_URL,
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
  if (errdata?.status === "error" && errdata?.message === "UNAUTH") {
    const newToken = await getNewToken();
    result = await createBaseQuery(newToken)(args, api, extraOptions);
  }
  return result;
};

export const countryApiCall = createApi({
  reducerPath: "countryApiCall",
  baseQuery,
  endpoints: (builder) => ({
    countryList: builder.query<CountryListResponse, void>({
      query: () => ApiEndpoint.getCountryList,
    }),
  }),
});

export const { useCountryListQuery } = countryApiCall;

// Export types for use in other files
export type { Country, CountryListResponse };
