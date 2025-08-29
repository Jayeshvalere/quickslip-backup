import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import ApiEndpoint, { API_BASE_URL } from "@services/api/apiList";
import { BaseQueryFn } from "@reduxjs/toolkit/query/react";
import { FetchArgs, FetchBaseQueryError } from "@reduxjs/toolkit/query";
import { Functions } from "@services/utils/functions";
import { getNewToken } from "../getNewToken";

type BaseQuery = BaseQueryFn<string | FetchArgs, unknown, FetchBaseQueryError>;

interface depositWithdrawRequest {
  paymentType: string;
  paymentMode: string;
  amount: string;
  userId: string;
  bank?: any;
  promoCode?: string;
  paypalEmailId?: string;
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

export const transactionApicall = createApi({
  reducerPath: "transactionApicall",
  baseQuery,
  endpoints: (builder) => ({
    walletHistory: builder.query<any, string>({
      query: (userId) => ApiEndpoint.walletHistory + userId,
    }),
    transaction: builder.query<any, string>({
      query: (userId) => ApiEndpoint.transactionHistory + userId,
    }),
    transactionDetails: builder.query<any, string>({
      query: (transactionId) =>
        ApiEndpoint.getTransactionDetails + transactionId,
    }),
    depositWithdraw: builder.mutation<any, depositWithdrawRequest>({
      query: (data) => ({
        url: ApiEndpoint.depositWithdraw + data.userId,
        method: "POST",
        body: {
          paymentType: data.paymentType,
          paymentMode: data.paymentMode,
          amount: data.amount,
          bank: data.bank,
          promoCode: data.promoCode,
          paypalEmailId: data.paypalEmailId,
        },
      }),
    }),
  }),
});

export const {
  useWalletHistoryQuery,
  useDepositWithdrawMutation,
  useTransactionQuery,
  useTransactionDetailsQuery,
} = transactionApicall;
