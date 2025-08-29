import { createApi } from "@reduxjs/toolkit/query/react";
import { Functions } from "@services/utils/functions";
import ApiEndpoint, { API_BASE_URL } from "@services/api/apiList";
import { fetchBaseQuery, BaseQueryFn } from "@reduxjs/toolkit/query/react";
import { FetchArgs, FetchBaseQueryError } from "@reduxjs/toolkit/query";
import { getNewToken } from "../getNewToken";

// Type definitions
interface CMSContent {
  // The data field contains HTML content as a string
  data: string;
}

interface CMSResponse {
  status: string;
  message: string;
  data: CMSContent;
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

export const cmsApiCall = createApi({
  reducerPath: "cmsApicall",
  baseQuery,
  endpoints: (builder) => ({
    howToPlay: builder.query<CMSResponse, void>({
      query: () => ApiEndpoint.howToPlay,
    }),
    privacyPolicy: builder.query<CMSResponse, void>({
      query: () => ApiEndpoint.privacyPolicy,
    }),
    termsOfServices: builder.query<CMSResponse, void>({
      query: () => ApiEndpoint.termsOfServices,
    }),
    contactUs: builder.query<CMSResponse, void>({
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
