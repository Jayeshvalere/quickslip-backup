import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import ApiEndpoint, { API_BASE_URL } from "@services/apiList";
import { BaseQueryFn } from "@reduxjs/toolkit/query/react";
import { FetchArgs, FetchBaseQueryError } from "@reduxjs/toolkit/query";
import { Functions } from "@services/functions";
import { getNewToken } from "../getNewToken";

// Type definitions based on actual API responses
interface AdditionalData {
  country: any;
  season: any;
  current_season: any;
  current_round: any;
  current_stage: any;
  live_standings: any;
  coverage: any;
}

interface SportsLeague {
  _id: string;
  leagueName: string;
  leagueId: string;
  sportId: string;
  sportName: string;
  isDeleted: boolean;
  isFromApi: boolean;
  createdAt: string;
  updatedAt: string;
  __v: number;
  additionalData: AdditionalData;
}

interface SportsLeagueResponse {
  status: string;
  message: string;
  data: SportsLeague[];
}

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
  stat: PlayerStat[];
  matchId: string;
  matchStatus: string;
  matchDateTime: string;
  isActive: boolean;
  isDeleted: boolean;
  createdAt: string;
  updatedAt: string;
  __v: number;
}

interface Pagination {
  totalPlayers: number;
  totalPages: number;
  currentPage: number;
  limit: number;
}

interface PlayerListResponse {
  status: string;
  message: string;
  pagination: Pagination;
  data: Player[];
}

interface PlayerDetailResponse {
  status: string;
  message: string;
  data: Player;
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
  const token = await Functions._getToken();
  let result = await createBaseQuery(token)(args, api, extraOptions);

  const errdata = result?.error?.data as any;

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
    getSportsLeague: builder.query<SportsLeagueResponse, string>({
      query: (countryParams) => ApiEndpoint.sportsLeagueList + countryParams,
    }),

    // getPlayerList: builder.query<
    //   PlayerListResponse,
    //   { leagueID: string; page: number; limit: number }
    // >({
    //   query: ({ leagueID, page, limit }) =>
    //     `${ApiEndpoint.playerListByLeagueId}${leagueID}?page=${page}&limit=${limit}`,
    // }),

    getPlayerList: builder.query<any, string>({
      query: (leagueID) => ApiEndpoint.playerListByLeagueId + leagueID,
    }),

    getPlayerDetail: builder.query<PlayerDetailResponse, string>({
      query: (playerId) => ApiEndpoint.playerDetails + playerId,
    }),
  }),
});

export const {
  useGetPlayerListQuery,
  useGetSportsLeagueQuery,
  useGetPlayerDetailQuery,
} = lobbyApiCall;
