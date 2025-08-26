import { createApi } from "@reduxjs/toolkit/query/react";
import { Functions } from "@services/functions";
import ApiEndpoint, { API_BASE_URL } from "@services/apiList";
import { fetchBaseQuery, BaseQueryFn } from "@reduxjs/toolkit/query/react";
import { FetchArgs, FetchBaseQueryError } from "@reduxjs/toolkit/query";
import { navigating } from "@navigation/navigate";
import { Route } from "@navigation/screens";
import { setUser } from "@redux/authSlice";
import { ErrorToast } from "@component/toast";
import { getNewToken } from "../getNewToken";

// Type definitions based on actual API responses
interface UserData {
  _id: string;
  username: string;
  email: string;
  profile_image: string;
  dob: string;
  status: string;
  type: string;
  isDeleted: boolean;
  isVerified: boolean;
  wallet: number;
  promoBalance: number;
  paypalEmailId: string;
  password?: string;
  winnings?: number;
  bonus?: number;
  token?: string;
  otp?: number;
  refreshToken?: string;
  isLoggedIn?: boolean;
  notificationEnabled?: boolean;
  promotionEnabled?: boolean;
  createdAt?: string;
  updatedAt?: string;
  __v?: number;
  referId?: string;
}

interface GetProfileResponse {
  status: string;
  message: string;
  userData: UserData;
}

interface CheckUsernameResponse {
  status: string;
  message: string;
}

interface UpdateProfileResponse {
  status: string;
  message: string;
  data: {
    userData: UserData;
  };
}

interface UpdateProfileRequest {
  userId?: string;
  username?: string;
  dob?: string;
  profile_image: string | { name: string; type: string; uri: any } | undefined;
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
    prepareHeaders: (headers, extraOptions) => {
      if (token) {
        headers.set("Authorization", `Bearer ${token}`);
        if (extraOptions?.endpoint === "updateProfile")
          headers.set("Content-Type", "multipart/form-data");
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

export const ProfileApiCall = createApi({
  reducerPath: "profileapicall",
  baseQuery,
  endpoints: (builder) => ({
    checkUserName: builder.mutation<CheckUsernameResponse, string>({
      query: (data) => ({
        url: ApiEndpoint.isvalidUsername,
        method: "POST",
        body: { username: data },
      }),
    }),
    getProfile: builder.query<GetProfileResponse, string>({
      query: (userId) => ApiEndpoint.getUserProfile + userId,
      async onQueryStarted(args, { dispatch, queryFulfilled }) {
        try {
          const result = await queryFulfilled;
          if (result?.data?.status === "success") {
            const data = result?.data?.userData || {};
            const isVerified = data?.isVerified;
            const isDeleted = data?.isDeleted;
            const isActive = data?.status === "active";
            if (isVerified && !isDeleted && isActive) {
              await Functions._setUserData(data);
              dispatch(setUser(data));
            } else {
              ErrorToast("Not active user.");
              await Functions._logout();
              navigating.navigate(Route?.Login, {});
            }
          }
        } catch (error) {}
      },
    }),
    updateProfile: builder.mutation<
      UpdateProfileResponse,
      UpdateProfileRequest
    >({
      query: (data) => {
        const formData = new FormData();
        // formData.append("userId", data.userId ?? "");
        formData.append("username", data.username ?? "");
        formData.append("dob", data.dob ?? "");
        formData.append("profile_image", data.profile_image as any);

        return {
          url: ApiEndpoint.updateProfile,
          method: "POST",
          body: formData,
        };
      },
    }),
  }),
});

export const {
  useGetProfileQuery,
  useUpdateProfileMutation,
  useCheckUserNameMutation,
} = ProfileApiCall;
