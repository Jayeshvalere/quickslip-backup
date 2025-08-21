import React, { useEffect, useMemo, useState } from "react";
import { StyleSheet, View } from "react-native";
import { KeyboardAwareLayout, Layout } from "@component/layout";
import Appcolors from "@services/colors";
import { MyText } from "@component/text";
import PaymentMethod from "@component/paymentMethod";
import { fonts } from "@services/fontCustom";
import { hp, wp } from "@services/dimension";
import { CopyRight } from "@component/copyright";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { MyTextInput } from "@component/textInput";
import { MyButton } from "@component/button";
import { useDepositWithdrawMutation } from "@api/transaction";
import { useGetProfileQuery } from "@api/profile";
import { useSelector } from "react-redux";
import { getUser } from "@redux/authSlice";
import { PAYMENT_TYPE, Utils } from "@services/utils";
import { ErrorToast, SuccessToast } from "@component/toast";
import { Route } from "@navigation/screens";
import { useIsFocused } from "@react-navigation/native";

const WithdrawScreen = (props: any) => {
  const { navigation, route } = props;
  const [amount, setAmount] = useState("");
  const [email, setEmail] = useState("");
  const [method, setMethod] = useState("");
  const [bank, setBank] = useState({});
  const insets = useSafeAreaInsets();
  const user = useSelector(getUser);
  const [depositWithdraw, { isLoading }] = useDepositWithdrawMutation<any>();
  const { refetch, data } = useGetProfileQuery(user?._id);
  const isFocus = useIsFocused();

  useEffect(() => {
    if (isFocus) {
      refetch();
      setEmail(data?.userData?.paypalEmailId || "");
    }
    return () => {
      setEmail("");
      setAmount("");
    };
  }, [isFocus]);

  const payload = useMemo(() => {
    return {
      userId: user?._id,
      paymentType: PAYMENT_TYPE[0],
      paymentMode: method,
      amount: amount || "0",
      bank: bank,
      paypalEmailId: email,
    };
  }, [method, amount, bank, email]);

  const handleDeposit = () => {
    if (!email) {
      ErrorToast("Please enter paypal email id");
      return;
    }

    if (!amount) {
      ErrorToast("Please enter withdraw amount");
      return;
    }
    if (parseFloat(amount) > parseFloat(user?.wallet)) {
      ErrorToast(`Insufficient funds`);
      return;
    }

    if (parseFloat(amount) <= 0) {
      ErrorToast("Amount must be more than zero");
      return;
    }

    // if (!method) {
    //   ErrorToast("Please select withdraw method");
    //   return;
    // }

    depositWithdraw(payload).then((res: any) => {
      if (res?.data) {
        if (res?.data?.status == "success") {
          setAmount("");
          if (res?.data?.approvalUrl) {
            // navigating.reset(Route.PaymentScreen, {
            //   url: res?.data?.approvalUrl,
            //   screenName: route?.name,
            // });
            navigation.navigate(Route.PaymentScreen, {
              url: res?.data?.approvalUrl,
              screenName: route?.name,
            });
          } else {
            SuccessToast(res?.data?.message || "Withdraw successfully");
            refetch();
            navigation.goBack();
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
      style={{ marginBottom: Utils.isIOS ? insets.bottom : 10 }}
      {...props}
    >
      <View style={{ flex: 1, justifyContent: "space-between" }}>
        <View style={{ padding: wp("12%"), paddingTop: hp("8%") }}>
          <MyText style={styles.HTxt}>ENTER Paypal Email Id </MyText>
          <MyTextInput
            value={email}
            onChangeText={setEmail}
            placeholder={"ENTER EMAIL ID"}
            placeholderTextColor={Appcolors.white}
            textInputStyle={{ fontFamily: fonts.Regular }}
            container={{ marginTop: hp("2%") }}
          />
          <MyText style={styles.HTxt}>ENTER WITHDRAW AMOUNT</MyText>
          <MyTextInput
            value={amount}
            onChangeText={(text) => {
              const filteredText = text.replace(/[^0-9]/g, "");
              setAmount(filteredText);
            }}
            keyboardType={"numeric"}
            placeholder={"ENTER AMOUNT"}
            placeholderTextColor={Appcolors.white}
            textInputStyle={{ fontFamily: fonts.Regular }}
            container={{ marginTop: hp("2%") }}
            numberOfLines={1}
            multiline={true}
          />

          {/* <MyText style={styles.HTxt}>SELECT WITHDRAW METHOD</MyText>
          <PaymentMethod {...props} Method={setMethod} onBank={setBank} /> */}

          <MyButton
            isLoading={isLoading}
            onPress={handleDeposit}
            name={"WITHDRAW $" + (amount || "0")}
            style={{ marginTop: hp("6%") }}
          />
        </View>

        <CopyRight />
      </View>
    </KeyboardAwareLayout>
  );
};

export default WithdrawScreen;

const styles = StyleSheet.create({
  container: {},
  HTxt: { textAlign: "center", fontSize: 24, fontFamily: fonts.Medium },
});
