import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import ApiEndpoint, { API_BASE_URL } from "@services/apiList";
import { BaseQueryFn } from "@reduxjs/toolkit/query/react";
import { FetchArgs, FetchBaseQueryError } from "@reduxjs/toolkit/query";
import { Functions } from "@services/functions";
import { getNewToken } from "../getNewToken";

// Type definitions based on actual API response
interface SlipDataItem {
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
  isActive: boolean;
  isDeleted: boolean;
  createdAt: string;
  updatedAt: string;
  __v: number;
  lable_name: string;
  lable_value: string;
  isVisible: boolean;
  isIncrease: boolean;
  isDecrease: boolean;
  updated_value: string;
  type: string;
}

interface Slip {
  _id: string;
  userId: string;
  slipData: SlipDataItem[];
  playingType: string;
  entryAmount: number;
  winAmount: number;
  totalPayout: number;
  numberOfPlayer: number;
  safe_play_max_number_of_player: number;
  safe_play_payout: string;
  wagerValue: string;
  slipResultStatus: string;
  isDeleted: boolean;
  isDraw: boolean;
  createdAt: string;
  updatedAt: string;
  __v: number;
}

interface SlipListResponse {
  status: string;
  message: string;
  data: Slip[];
}

interface WagerResponse {
  status: string;
  message: string;
  data: any; // Keep as any since wager response structure might vary
}

interface SlipMutationResponse {
  status: string;
  message: string;
  data: {
    userId: string;
    slipData: SlipDataItem[];
    playingType: string;
    entryAmount: number;
    winAmount: number;
    totalPayout: number;
    numberOfPlayer: number;
    safe_play_max_number_of_player: number;
    safe_play_payout: string;
    wagerValue: string;
    slipResultStatus: string;
    isSlipEditable: boolean;
    isDeleted: boolean;
    isDraw: boolean;
    _id: string;
    createdAt: string;
    updatedAt: string;
    __v: number;
  };
}

interface CreateSlipRequest {
  userId: string;
  slipData: any;
  playingType: string;
  entryAmount: string;
  totalPayout: string;
  wagerValue: string;
  numberOfPlayer: number;
  safe_play_payout: string;
  safe_play_max_number_of_player: string;
  safeFullPlayArray: any;
}

interface EditSlipRequest {
  id: string;
  userId: string;
  slipData: any;
  playingType: string;
  entryAmount: string;
  totalPayout: string;
  wagerValue: string;
  numberOfPlayer: number;
  safe_play_payout: string;
  safe_play_max_number_of_player: string;
}

interface WagerRequest {
  wagerItemsList: [];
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

export const slipApicall = createApi({
  reducerPath: "slipApicall",
  baseQuery,
  endpoints: (builder) => ({
    getSlip: builder.query<SlipListResponse, string>({
      query: (userIdSlipStatus) => ApiEndpoint.slipList + userIdSlipStatus,
    }),
    selectWager: builder.mutation<WagerResponse, WagerRequest>({
      query: (data) => ({
        url: ApiEndpoint.selectWager,
        method: "POST",
        body: data.wagerItemsList,
      }),
    }),
    createSlip: builder.mutation<SlipMutationResponse, CreateSlipRequest>({
      query: (data) => ({
        url: ApiEndpoint.createSlip,
        method: "POST",
        body: {
          userId: data.userId,
          slipData: data.slipData,
          playingType: data.playingType,
          entryAmount: data.entryAmount,
          totalPayout: data.totalPayout,
          numberOfPlayer: data.numberOfPlayer,
          wagerValue: data.wagerValue,
          safe_play_max_number_of_player: data.safe_play_max_number_of_player,
          safe_play_payout: data.safe_play_payout,
          safeFullPlayArray: data.safeFullPlayArray,
        },
      }),
    }),
    editSlip: builder.mutation<SlipMutationResponse, EditSlipRequest>({
      query: (data) => ({
        url: ApiEndpoint.editSlip + data.id,
        method: "POST",
        body: {
          userId: data.userId,
          slipData: data.slipData,
          playingType: data.playingType,
          entryAmount: data.entryAmount,
          totalPayout: data.totalPayout,
          numberOfPlayer: data.numberOfPlayer,
          wagerValue: data.wagerValue,
          safe_play_max_number_of_player: data.safe_play_max_number_of_player,
          safe_play_payout: data.safe_play_payout,
        },
      }),
    }),
  }),
});

export const {
  useGetSlipQuery,
  useSelectWagerMutation,
  useCreateSlipMutation,
  useEditSlipMutation,
} = slipApicall;
