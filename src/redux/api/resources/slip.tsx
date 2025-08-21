import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import ApiEndpoint, { API_BASE_URL } from "@services/apiList";
import { BaseQueryFn } from "@reduxjs/toolkit/query/react";
import { FetchArgs, FetchBaseQueryError } from "@reduxjs/toolkit/query";
import { Functions } from "@services/functions";
import { getNewToken } from "../getNewToken";

type BaseQuery = BaseQueryFn<string | FetchArgs, unknown, FetchBaseQueryError>;

interface createSlipRequest {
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
interface editSlipRequest {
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

interface wagerRequest {
  playerData: any[];
  numberOfPlayer: number;
}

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

export const slipApicall = createApi({
  reducerPath: "slipApicall",
  baseQuery,
  endpoints: (builder) => ({
    getSlip: builder.query<any, string>({
      query: (userIdSlipStatus) => ApiEndpoint.slipList + userIdSlipStatus,
    }),
    selectWager: builder.mutation<any, wagerRequest>({
      query: (data) => ({
        url: ApiEndpoint.selectWager + data.numberOfPlayer,
        method: "POST",
        body: { playerData: data.playerData },
      }),
    }),
    createSlip: builder.mutation<any, createSlipRequest>({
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
        },
      }),
    }),
    editSlip: builder.mutation<any, editSlipRequest>({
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
