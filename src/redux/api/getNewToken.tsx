import { Functions } from "@services/utils/functions";
import { navigating } from "@navigation/navigate";
import { Route } from "@navigation/screens";
import { Utils } from "@services/utils/utils";
import { STORE } from "@redux/store";
import { setRefreshToken, setToken } from "@redux/slices/authSlice";
import ApiEndpoint, { API_BASE_URL } from "@services/api/apiList";

export const RefreshTokenAPI = async () => {
  const refreshToken = await Functions._getRefreshToken();
  return new Promise(async (resolve, reject) => {
    if (await Functions.isNetwork()) {
      fetch(API_BASE_URL + ApiEndpoint.refreshToken, {
        method: "POST",
        headers: { refreshToken: `bearer ${refreshToken}` },
        // headers: {
        //   "Content-Type": "application/json",
        //   Authorization: `Bearer ${refreshToken}`,
        // },
      })
        .then(async (resp) => {
          let res = await resp.json();
          if (res?.data?.status == "success") {
            await Functions._setRefreshToken(res?.data?.data?.refreshToken);
            await Functions._setToken(res?.data?.data?.token);
            STORE.dispatch(setToken(res?.data?.data?.token));
            STORE.dispatch(setRefreshToken(res?.data?.data?.refreshToken));
          }
          resolve(res);
        })
        .catch(async (err) => {
          if (err?.status == 401) {
            await Functions._logout();
            navigating.reset(Route.Login, {});
          }
          reject(err?.response);
        });
    } else {
      reject({ message: Utils.NetworkTitle });
    }
  });
};

export const getNewToken = async () => {
  const refreshTokenResult: any = await RefreshTokenAPI();
  const rdata = refreshTokenResult.data;
  if (rdata && rdata?.status == "success") {
    return rdata?.data?.token;
  } else {
    await Functions._logout();
    navigating.navigate(Route?.Login, {});
    return null;
  }
};
