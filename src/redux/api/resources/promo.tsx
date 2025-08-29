import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import ApiEndpoint, { API_BASE_URL } from "@services/api/apiList";
import { BaseQueryFn } from "@reduxjs/toolkit/query/react";
import { FetchArgs, FetchBaseQueryError } from "@reduxjs/toolkit/query";
import { Functions } from "@services/utils/functions";
import { getNewToken } from "../getNewToken";

// Type definitions based on actual API responses
interface PromoCode {
  _id: string;
  promoCodeName: string;
  promoCode: string;
  promoCodeDiscount: string;
  promoCodeLimit: string;
  promoCodeDiscription: string;
  status: string;
  promoCodeExpiryDate: string;
  isDeleted: boolean;
  createdAt: string;
  updatedAt: string;
  __v: number;
  type: "promoCode";
}

interface ReferralCode {
  _id: string;
  earnings: any[];
  code: string;
  userId: string;
  total_earnings: number;
  referral_count: number;
  createdAt: string;
  updatedAt: string;
  __v: number;
  type: "referralCode";
  baseReferralBonus: number;
}

type PromoOrReferralCode = PromoCode | ReferralCode;

interface PromoListResponse {
  status: string;
  message: string;
  data: PromoOrReferralCode[];
}

interface VerifyPromoCodeResponse {
  status: string;
  message: string;
  data: PromoCode;
}

interface VerifyPromoCodeRequest {
  promoCode: string;
  userId: string;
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

export const promoApicall = createApi({
  reducerPath: "promoApicall",
  baseQuery,
  endpoints: (builder) => ({
    promoList: builder.query<PromoListResponse, string>({
      query: (userId) => ApiEndpoint.promoAndReferralList + userId,
    }),

    verifyPromoCode: builder.mutation<
      VerifyPromoCodeResponse,
      VerifyPromoCodeRequest
    >({
      query: (data) => ({
        url: ApiEndpoint.verifyPromoCode,
        method: "POST",
        body: { promoCode: data.promoCode, userId: data.userId },
      }),
    }),
  }),
});

export const { usePromoListQuery, useVerifyPromoCodeMutation } = promoApicall;
