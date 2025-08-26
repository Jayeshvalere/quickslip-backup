import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import ApiEndpoint, { API_BASE_URL } from "@services/apiList";
import { BaseQueryFn } from "@reduxjs/toolkit/query/react";
import { FetchArgs, FetchBaseQueryError } from "@reduxjs/toolkit/query";
import { Functions } from "@services/functions";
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
  const token = await Functions._getToken();
  let result: any = await createBaseQuery(token)(args, api, extraOptions);

  const errdata = result?.error?.data;

  if (errdata?.status == "error" && errdata?.message == "UNAUTH") {
    const newToken = await getNewToken();
    result = await createBaseQuery(newToken)(args, api, extraOptions);
  }
  return result;
};

export const lobbyApiCall = createApi({
  reducerPath: "lobbApicall",
  baseQuery,
  endpoints: (builder) => ({
    getSportsLeague: builder.query<any, string>({
      query: (countryParams) => ApiEndpoint.sportsLeagueList + countryParams,
    }),

    getPlayerList: builder.query<any, { leagueID: string; page: number; limit: number }>({
      query: ({ leagueID, page, limit }) =>
        `${ApiEndpoint.playerListByLeagueId}${leagueID}?page=${page}&limit=${limit}`,
    }),

    getPlayerDetail: builder.query<any, string>({
      query: (playerId) => ApiEndpoint.playerDetails + playerId,
    }),
  }),
});

export const {
  useGetPlayerListQuery,
  useGetSportsLeagueQuery,
  useGetPlayerDetailQuery,
} = lobbyApiCall;
