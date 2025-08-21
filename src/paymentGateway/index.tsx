import React from "react";
import { Layout } from "@component/layout";
import WebView from "react-native-webview";
import Appcolors from "@services/colors";
import { useSelector } from "react-redux";
import { getUser } from "@redux/authSlice";
import { navigating } from "@navigation/navigate";
import { Route } from "@navigation/screens";
import { ErrorToast } from "@component/toast";
import { API_BASE_URL } from "@services/apiList";
import { PAYMENT_TYPE } from "@services/utils";

const PaymentScreen = (props: any) => {
  const { navigation, route } = props;
  const data = route?.params?.url;
  const name = route?.params?.screenName;
  const amount = route?.params?.amount || 0;
  const promoCode = route?.params?.promoCode || "";
  const user = useSelector(getUser);

  // const _onNavigationStateChange = (webViewState: any) => {
  //   const succussuri = "success?userId=";
  //   if ((webViewState?.url).includes(API_BASE_URL)) {
  //     if (name && (webViewState?.url).includes(succussuri)) {
  //       refetch();
  //       navigating.reset(Route.Deposit, { comesBack: true }, Route.DrawerTab);
  //     } else {
  //       ErrorToast("Payment Failed");
  //       navigating.reset(Route.Deposit, {}, Route.DrawerTab);
  //     }
  //   }
  // };

  const _onNavigationStateChange = async (webViewState: any) => {
    const succussuri = "/user/success";
    if ((webViewState?.url).includes(API_BASE_URL)) {
      if (name && (webViewState?.url).includes(succussuri)) {
        let verificationUrl =
          webViewState?.url +
          `&userId=${user?._id}&amount=${amount}&promoCode=${promoCode}&paymentType=${PAYMENT_TYPE[1]}`;
        navigating.reset(
          Route.Deposit,
          { comesBack: true, verificationUrl },
          Route.DrawerTab
        );
      } else {
        ErrorToast("Payment Failed");
        navigating.reset(Route.Deposit, {}, Route.DrawerTab);
      }
    }
  };

  return (
    <Layout {...props} disabled={true}>
      <WebView
        style={{ flex: 1, backgroundColor: Appcolors.white }}
        source={{ uri: data }}
        onNavigationStateChange={_onNavigationStateChange}
        javaScriptEnabled={true}
        domStorageEnabled={true}
        startInLoadingState={true}
      />
    </Layout>
  );
};

export default PaymentScreen;
