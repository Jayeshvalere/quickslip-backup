import { createApi } from "@reduxjs/toolkit/query/react";
import { Functions } from "@services/utils/functions";
import ApiEndpoint, { API_BASE_URL } from "@services/api/apiList";
import { fetchBaseQuery, BaseQueryFn } from "@reduxjs/toolkit/query/react";
import { FetchArgs, FetchBaseQueryError } from "@reduxjs/toolkit/query";
import { getNewToken } from "../getNewToken";

// Type definitions based on actual API response
interface PlayerStat {
  lable_name: string;
  lable_value: string;
  isVisible: boolean;
  isIncrease: boolean;
  isDecrease: boolean;
}

interface Player {
  _id: string;
  playerName: string;
  playerRole: string;
  profileImage: string;
  sportId: string;
  teamId: string;
  teamName: string;
  teamShortName: string;
  opponentTeamName: string;
  opponentTeamShortName: string;
  matchId: string;
  matchStatus: string;
  matchDateTime: string;
  stat: PlayerStat[];
  isActive: boolean;
  isDeleted: boolean;
  createdAt: string;
  updatedAt: string;
  __v: number;
}

interface Pagination {
  totalPlayers: number;
  currentPage: number;
  totalPages: number;
  limit: number;
}

interface SearchResponseData {
  players: Player[];
  pagination: Pagination;
}

interface SearchResponse {
  status: string;
  message: string;
  data: SearchResponseData;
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

export const SearchApiCall = createApi({
  reducerPath: "searchapicall",
  baseQuery,
  endpoints: (builder) => ({
    search: builder.query<
      any,
      { searchParams: string; page: number; limit: number; country: string }
    >({
      query: ({ searchParams, page, limit, country }) =>
        `${ApiEndpoint.searchPlayer}${searchParams}&country=${country}&page=${page}&limit=${limit}`,
    }),
  }),
});

export const { useSearchQuery } = SearchApiCall;