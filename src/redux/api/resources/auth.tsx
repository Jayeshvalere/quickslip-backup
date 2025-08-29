import { createApi } from "@reduxjs/toolkit/query/react";
import { setUser, setToken, setRefreshToken } from "@redux/slices/authSlice";
import { Functions } from "@services/utils/functions";
import ApiEndpoint from "@services/api/apiList";
import { fetchBaseQuery, BaseQueryFn } from "@reduxjs/toolkit/query/react";
import { FetchArgs, FetchBaseQueryError } from "@reduxjs/toolkit/query";
import { API_BASE_URL } from "@services/api/apiList";
import { getNewToken } from "../getNewToken";

// Type definitions based on actual API responses
interface UserData {
  _id: string;
  username: string;
  email: string;
  profile_image?: string;
  status?: string;
  type?: string;
  isDeleted?: boolean;
  isVerified?: boolean;
  wallet?: number;
  promoBalance?: number;
  otp?: number;
}

interface AuthResponseData {
  token: string;
  refreshToken?: string;
  userData?: UserData;
}

interface AuthResponse {
  status: string;
  message: string;
  data: AuthResponseData;
}

interface SimpleResponse {
  status: string;
  message: string;
  data?: any;
}

interface registerApiRequest {
  username?: string;
  password?: string;
  email?: string;
  dob?: string;
  referral_code?: string;
}

interface loginApiRequest {
  username?: string;
  password?: string;
}
interface resetPasswordApiRequest {
  new_password?: string;
  confirm_password?: string;
}

interface changePasswordApiRequest {
  current_password?: string;
  new_password?: string;
  confirm_password?: string;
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
  const state: any = api.getState();
  const token = state.auth.token;
  let result = await createBaseQuery(token)(args, api, extraOptions);
  const errdata = result?.error?.data as any;
  if (errdata?.status == "error" && errdata?.message == "UNAUTH") {
    const newToken = await getNewToken();
    result = await createBaseQuery(newToken)(args, api, extraOptions);
  }
  return result;
};

export const authApiCall = createApi({
  reducerPath: "authapicall",
  baseQuery,
  endpoints: (builder) => ({
    logout: builder.mutation<SimpleResponse, { userId: string }>({
      query: (data) => ({
        url: ApiEndpoint.logout,
        method: "POST",
        body: { userId: data.userId },
      }),
    }),
    deleteAccount: builder.mutation<SimpleResponse, { userId: string }>({
      query: (data) => ({
        url: ApiEndpoint.deleteAccount,
        method: "POST",
        body: { userId: data.userId },
      }),
    }),

    forgotpassword: builder.mutation<AuthResponse, { email: string }>({
      query: (data) => ({
        url: ApiEndpoint.forgotPassword,
        method: "POST",
        body: { email: data.email },
      }),
      async onQueryStarted(args, { dispatch, queryFulfilled }) {
        try {
          const result = await queryFulfilled;
          if (result?.data?.status === "success") {
            const data = result?.data?.data || {};
            dispatch(setToken(data.token));
          }
        } catch (error) {
          // console.error("Login failed:", error);
        }
      },
    }),

    validateOtpForgotPassword: builder.mutation<
      SimpleResponse,
      { otp: string }
    >({
      query: (data) => ({
        url: ApiEndpoint.validateOTP,
        method: "POST",
        body: { otp: data.otp },
      }),
    }),

    resetpassword: builder.mutation<SimpleResponse, resetPasswordApiRequest>({
      query: (data) => ({
        url: ApiEndpoint.resetPassword,
        method: "POST",
        body: {
          new_password: data.new_password,
          confirm_password: data.confirm_password,
        },
      }),
    }),

    changepassword: builder.mutation<SimpleResponse, changePasswordApiRequest>({
      query: (data) => ({
        url: ApiEndpoint.changePassword,
        method: "POST",
        body: {
          current_password: data.current_password,
          new_password: data.new_password,
          confirm_password: data.confirm_password,
        },
      }),
    }),

    register: builder.mutation<AuthResponse, registerApiRequest>({
      query: (data) => ({
        url: ApiEndpoint.register,
        method: "POST",
        body: {
          username: data.username,
          password: data.password,
          email: data.email,
          dob: data.dob,
          referral_code: data.referral_code,
        },
      }),
    }),

    validateRegisterOtp: builder.mutation<
      AuthResponse,
      { email: string; otp: string }
    >({
      query: (data) => ({
        url: ApiEndpoint.validateRegistrationOtp,
        method: "POST",
        body: { email: data.email, otp: data.otp },
      }),

      async onQueryStarted(args, { dispatch, queryFulfilled }) {
        try {
          const result = await queryFulfilled;
          if (result?.data?.status === "success") {
            const data = result?.data?.data || {};
            await Functions._setUserData(data?.userData);
            await Functions._setRefreshToken(data?.refreshToken);
            await Functions._setToken(data?.token);
            dispatch(setUser(data?.userData));
            dispatch(setToken(data.token));
            dispatch(setRefreshToken(data.refreshToken));
          }
        } catch (error) {
          // console.error("Login failed:", error);
        }
      },
    }),

    resendOtpRegister: builder.mutation<AuthResponse, { email: string }>({
      query: (data) => ({
        url: ApiEndpoint.resendOTP,
        method: "POST",
        body: { email: data.email },
      }),
    }),

    login: builder.mutation<AuthResponse, loginApiRequest>({
      query: (data) => ({
        url: ApiEndpoint.login,
        method: "POST",
        body: { username: data.username, password: data.password },
      }),

      async onQueryStarted(args, { dispatch, queryFulfilled }) {
        try {
          const result = await queryFulfilled;
          if (result?.data?.status === "success") {
          }
        } catch (error) {
          // console.error("Login failed:", error);
        }
      },
    }),
  }),
});

export const {
  useLoginMutation,
  useRegisterMutation,
  useValidateRegisterOtpMutation,
  useForgotpasswordMutation,
  useResendOtpRegisterMutation,
  useResetpasswordMutation,
  useChangepasswordMutation,
  useValidateOtpForgotPasswordMutation,
  useLogoutMutation,
  useDeleteAccountMutation,
} = authApiCall;
