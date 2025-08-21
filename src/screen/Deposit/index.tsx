import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { StyleSheet, Text, View } from "react-native";
import { KeyboardAwareLayout } from "@component/layout";
import Appcolors from "@services/colors";
import MyScrollView from "@component/myscroll";
import { hp, wp } from "@services/dimension";
import { MyText } from "@component/text";
import { fonts } from "@services/fontCustom";
import PaymentMethod from "@component/paymentMethod";
import { MyButton } from "@component/button";
import DepositAmount from "./deposit";
import { CopyRight } from "@component/copyright";
import { DepositSuccess } from "@component/modal/depositSuccess";
import { useFocusEffect, useIsFocused } from "@react-navigation/native";
import { useDepositWithdrawMutation } from "@api/transaction";
import { PAYMENT_TYPE, Utils } from "@services/utils";
import { useSelector } from "react-redux";
import { getUser } from "@redux/authSlice";
import { ErrorToast, SuccessToast } from "@component/toast";
import { useGetProfileQuery } from "@api/profile";
import { Route } from "@navigation/screens";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { navigating } from "@navigation/navigate";

const DepositScreen = (props: any) => {
  const { navigation, route } = props;
  const insets = useSafeAreaInsets();
  const promoCode = route?.params?.promo?.promoCode || "";
  const comeback = route?.params?.comesBack || false;
  const paymentVerify = route?.params?.verificationUrl || "";
  const user = useSelector(getUser);
  const [visible, setVisible] = useState(false);
  const [loader, setLoading] = useState(false);
  const [promo, setPromo] = useState("");
  const [amount, setAmount] = useState("20");
  const [customAmt, setCustomAmt] = useState("");
  const [VerpromoCode, setVerPromoCode] = useState("");
  const [method, setMethod] = useState("online");
  const [promoVerify, setPromoVerify] = useState<any>(null);
  const [bank, setBank] = useState({});
  const [depositWithdraw, { isLoading }] = useDepositWithdrawMutation<any>();
  const { refetch: getProfile } = useGetProfileQuery(user?._id);
  const isFocus = useIsFocused();
  useEffect(() => {
    if (isFocus) setPromo(promoCode);
    if (comeback && paymentVerify) {
      setLoading(true);
      handlePaymentVerify(paymentVerify)
        .then((res: any) => {
          if (res?.data?.status == "success") {
            setVisible(true);
            getProfile();
          }
        })
        .finally(() => setLoading(false));
    }
  }, [isFocus]);

  const handlePaymentVerify = async (url: any) => {
    try {
      const response = await fetch(url);
      if (!response.ok) {
        return { status: "error", data: response.status };
      }
      let data = await response.json();
      return { status: "success", data };
    } catch (error) {
      return { status: "error", data: error };
    }
  };

  const RefetchData = useCallback(() => {
    return () => {
      setPromo("");
      setAmount("");
      setVerPromoCode("");
      setCustomAmt("");
      setPromoVerify(null);
    };
  }, []);
  useFocusEffect(RefetchData);

  const payload = useMemo(() => {
    return {
      userId: user?._id,
      paymentType: PAYMENT_TYPE[1],
      paymentMode: method,
      amount: amount || customAmt || "0",
      bank: bank,
      promoCode: VerpromoCode || "",
    };
  }, [method, amount, customAmt, bank, VerpromoCode]);

  const handleDeposit = () => {
    if (!amount && !customAmt) {
      ErrorToast("Please select or enter deposit amount");
      return;
    }
    if (parseFloat(amount || customAmt) <= 0) {
      ErrorToast("Amount must be more than zero");
      return;
    }
    // if (!method) {
    //   ErrorToast("Please select payment method");
    //   return;
    // }

    depositWithdraw(payload).then((res: any) => {
      if (res?.data) {
        if (res?.data?.status == "success") {
          if (res?.data?.approvalUrl) {
            navigating.reset(Route.PaymentScreen, {
              url: res?.data?.approvalUrl,
              amount: payload?.amount,
              promoCode: payload?.promoCode,
              screenName: route?.name,
            });
            // navigation.navigate(Route.PaymentScreen, {
            //   url: res?.data?.approvalUrl,
            //   screenName: route?.name,
            // });
          } else {
            ErrorToast("Paypal response failed");
          }
        } else {
          ErrorToast(res?.data?.message || "Error");
        }
      } else if (res?.error) {
        ErrorToast(res?.error?.data?.message || res?.error?.error || "Error");
      }
    });
  };

  return (
    <KeyboardAwareLayout
      {...props}
      style={{ marginBottom: Utils.isIOS ? insets.bottom : 10 }}
    >
      {/* <MyScrollView
        style={styles.container}
        contentContainerStyle={{ paddingBottom: hp("5%") }}
      > */}
      <View style={styles.container}>
        {/* <MyText style={styles.HTxt}>SELECT PAYMENT METHOD</MyText>
        <PaymentMethod {...props} Method={setMethod} onBank={setBank} /> */}

        <View>
          <MyText style={styles.HTxt}>SELECT DEPOSIT AMOUNT</MyText>
          <DepositAmount
            {...props}
            promo={promo}
            setPromo={setPromo}
            amount={amount}
            setAmount={setAmount}
            customAmt={customAmt}
            promoCode={setVerPromoCode}
            setCustomAmt={setCustomAmt}
            promoVerify={promoVerify}
            setPromoVerify={setPromoVerify}
          />

          <View
            style={{
              gap: hp("2%"),
              marginTop: hp("2%"),
              marginBottom: hp("4%"),
            }}
          >
            <MyButton
              isLoading={isLoading || loader}
              onPress={handleDeposit}
              name={"DEPOSIT $" + (amount || customAmt || "0")}
            />
            <MyButton
              disable={isLoading || loader}
              onPress={() => {
                navigating.reset(Route.Home, {}, Route.DrawerTab);
              }}
              name={"CANCEL"}
              LGColor={Appcolors.graybtngd}
              nameStyle={{ color: Appcolors.white }}
            />
          </View>
        </View>

        <CopyRight />
      </View>
      {/* </MyScrollView> */}
      <DepositSuccess visible={visible} setVisible={setVisible} />
    </KeyboardAwareLayout>
  );
};

export default DepositScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: wp("8%"),
    paddingTop: hp("1.5%"),
    justifyContent: "space-between",
  },
  HTxt: { textAlign: "center", fontSize: 24, fontFamily: fonts.Medium },
});
