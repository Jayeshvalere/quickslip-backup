import React, { useEffect } from "react";
import { StyleSheet, Text, View } from "react-native";
import { AuthLayout } from "@component/common/layout";
import MyScrollView from "@component/common/myscroll";
import { hp, wp } from "@services/constants/dimension";
import { LogoText } from "@component/common/image";
import { MyTextInput } from "@component/common/textInput";
import { MyButton } from "@component/common/button";
import { Route } from "@navigation/screens";
import Appcolors from "@services/constants/colors";
import { fonts } from "@services/constants/fontCustom";
import { ErrorToast, SuccessToast } from "@component/common/toast";
import { useForgotpasswordMutation } from "@api/auth";
import { Functions } from "@services/utils/functions";

const ForgotPasswordScreen = (props: any) => {
  const { navigation, route } = props;
  const [email, setEmail] = React.useState("");
  const [forgotpassword, { data, error, isLoading }] =
    useForgotpasswordMutation<any>();

  useEffect(() => {
    if (data) {
      if (data?.status == "success") {
        SuccessToast(data?.message || "Otp sent");
        navigation.navigate(Route.OtpVerify, { email });
      } else {
        ErrorToast(data?.message || "Error");
      }
    } else if (error) {
      ErrorToast(error?.data?.message || error?.error || "Error");
    }
  }, [error, data]);

  return (
    <AuthLayout {...props}>
      <MyScrollView style={styles.container}>
        <View style={{ alignItems: "center", gap: hp("2%") }}>
          <LogoText />
          <Text allowFontScaling={false} style={styles.hTxt}>
            Forgot Password
          </Text>
          <Text allowFontScaling={false} style={styles.txt}>
            Reset using email address
          </Text>
        </View>

        <View style={{ marginVertical: hp("3%") }}>
          <MyTextInput
            value={email}
            onChangeText={setEmail}
            label={"EMAIL ADDRESS"}
          />
        </View>

        <View style={{ marginHorizontal: wp("10%"), gap: hp("3%") }}>
          <MyButton
            isLoading={isLoading}
            onPress={() => {
              if (!email) {
                ErrorToast("Please fill all required fields");
                return;
              } else if (!Functions.isEmailValid(email)) {
                ErrorToast("Please fill valid email address");
                return;
              }
              forgotpassword({ email });
            }}
            name={"submit"}
          />
        </View>
      </MyScrollView>
    </AuthLayout>
  );
};

export default ForgotPasswordScreen;

const styles = StyleSheet.create({
  container: { paddingTop: hp("20%"), paddingHorizontal: wp("12%") },
  hTxt: {
    color: Appcolors.white,
    fontSize: 30,
    fontFamily: fonts.Bold,
  },
  txt: {
    color: Appcolors.graytext,
    fontSize: 16,
    fontFamily: fonts.Regular,
  },
});
