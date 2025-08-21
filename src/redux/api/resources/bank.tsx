import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import ApiEndpoint, { API_BASE_URL } from "@services/apiList";
import { BaseQueryFn } from "@reduxjs/toolkit/query/react";
import { FetchArgs, FetchBaseQueryError } from "@reduxjs/toolkit/query";
import { Functions } from "@services/functions";
import { getNewToken } from "../getNewToken";

type BaseQuery = BaseQueryFn<string | FetchArgs, unknown, FetchBaseQueryError>;

interface addupdateRequest {
  bankName: string;
  accountNumber: string;
  accountHolderName: string;
  IBANCode: string;
  userId: string;
  bankId?: string;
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

export const bankApicall = createApi({
  reducerPath: "bankApicall",
  baseQuery,
  endpoints: (builder) => ({
    bankList: builder.query<any, string>({
      query: (userId) => ApiEndpoint.bankList + userId,
    }),
    bankDetails: builder.query<any, string>({
      query: (bankId) => ApiEndpoint.getBankDetails + bankId,
    }),
    addbank: builder.mutation<any, addupdateRequest>({
      query: (data) => ({
        url: ApiEndpoint.addBank,
        method: "POST",
        body: {
          userId: data.userId,
          bankName: data.bankName,
          accountNumber: data.accountNumber,
          accountHolderName: data.accountHolderName,
          IBANCode: data.IBANCode,
        },
      }),
    }),
    updatebank: builder.mutation<any, addupdateRequest>({
      query: (data) => ({
        url: ApiEndpoint.updateBank + data.bankId,
        method: "POST",
        body: {
          userId: data.userId,
          bankName: data.bankName,
          accountNumber: data.accountNumber,
          accountHolderName: data.accountHolderName,
          IBANCode: data.IBANCode,
        },
      }),
    }),
    deletebank: builder.mutation<any, string>({
      query: (bankId) => ({
        url: ApiEndpoint.deleteBank + bankId,
        method: "POST",
      }),
    }),
  }),
});

export const {
  useBankListQuery,
  useBankDetailsQuery,
  useAddbankMutation,
  useUpdatebankMutation,
  useDeletebankMutation,
} = bankApicall;
