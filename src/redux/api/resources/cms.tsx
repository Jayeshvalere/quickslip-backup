import { createApi } from "@reduxjs/toolkit/query/react";
import { Functions } from "@services/functions";
import ApiEndpoint, { API_BASE_URL } from "@services/apiList";
import { fetchBaseQuery, BaseQueryFn } from "@reduxjs/toolkit/query/react";
import { FetchArgs, FetchBaseQueryError } from "@reduxjs/toolkit/query";
import { getNewToken } from "../getNewToken";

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
  const state: any = api.getState();
  const token = state.auth.token;
  let result: any = await createBaseQuery(token)(args, api, extraOptions);
  const errdata = result?.error?.data;
  if (errdata?.status == "error" && errdata?.message == "UNAUTH") {
    const newToken = await getNewToken();
    result = await createBaseQuery(newToken)(args, api, extraOptions);
  }
  return result;
};

export const cmsApiCall = createApi({
  reducerPath: "cmsApicall",
  baseQuery,
  endpoints: (builder) => ({
    howToPlay: builder.query<any, void>({
      query: () => ApiEndpoint.howToPlay,
    }),
    privacyPolicy: builder.query<any, void>({
      query: () => ApiEndpoint.privacyPolicy,
    }),
    termsOfServices: builder.query<any, void>({
      query: () => ApiEndpoint.termsOfServices,
    }),
    contactUs: builder.query<any, void>({
      query: () => ApiEndpoint.contactUs,
    }),
  }),
});

export const {
  useHowToPlayQuery,
  usePrivacyPolicyQuery,
  useTermsOfServicesQuery,
  useContactUsQuery,
} = cmsApiCall;
