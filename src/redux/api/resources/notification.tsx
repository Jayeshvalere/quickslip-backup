import { createApi } from "@reduxjs/toolkit/query/react";
import { Functions } from "@services/utils/functions";
import ApiEndpoint, { API_BASE_URL } from "@services/api/apiList";
import { fetchBaseQuery, BaseQueryFn } from "@reduxjs/toolkit/query/react";
import { FetchArgs, FetchBaseQueryError } from "@reduxjs/toolkit/query";
import { getNewToken } from "../getNewToken";

// Type definitions
interface Notification {
  _id: string;
  title: string;
  message: string;
  type?: string;
  isRead: boolean;
  createdAt: string;
  updatedAt: string;
}

interface NotificationResponse {
  status: string;
  message: string;
  data: Notification[];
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

export const notifApiCall = createApi({
  reducerPath: "notificationApicall",
  baseQuery,
  endpoints: (builder) => ({
    getNotification: builder.query<NotificationResponse, void>({
      query: () => ApiEndpoint.getNotification,
    }),
  }),
});

export const { useGetNotificationQuery } = notifApiCall;

// Export types for use in other files
export type { Notification, NotificationResponse };
