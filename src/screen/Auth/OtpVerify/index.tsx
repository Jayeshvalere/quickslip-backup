import React, { useEffect, useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { AuthLayout } from "@component/common/layout";
import MyScrollView from "@component/common/myscroll";
import { hp, wp } from "@services/constants/dimension";
import { LogoText } from "@component/common/image";
import { MyButton } from "@component/common/button";
import Appcolors from "@services/constants/colors";
import { fonts } from "@services/constants/fontCustom";
import { Cursor, useBlurOnFulfill } from "react-native-confirmation-code-field";
import { useClearByFocusCell } from "react-native-confirmation-code-field";
import { CodeField } from "react-native-confirmation-code-field";
import { InputStyle, OtpStyles } from "@services/constants/stylesApp";
import { LinkText } from "@component/common/text";
import { useResendOtpRegisterMutation } from "@api/auth";
import { useForgotpasswordMutation } from "@api/auth";
import { useValidateOtpForgotPasswordMutation } from "@api/auth";
import { useValidateRegisterOtpMutation } from "@api/auth";
import { ErrorToast, SuccessToast } from "@component/common/toast";
import { navigating } from "@navigation/navigate";
import { Route } from "@navigation/screens";

interface OtpInputItemProps {
  index: number;
  symbol: string | null;
  isFocused: boolean;
}

const OtpVerifyScreen = (prop: any) => {
  const { navigation, route } = prop;
  const { params } = route;
  const isRegistering = params?.type == "register";
  const email = params?.data?.userData?.email || params?.email;
  const CELL_COUNT = 6;
  const [value, setValue] = useState<string>("");
  const ref = useBlurOnFulfill({ value, cellCount: CELL_COUNT });
  const [props, getCellOnLayoutHandler] = useClearByFocusCell({
    value,
    setValue,
  });

  const [validateRegisterOtp, { isLoading }] =
    useValidateRegisterOtpMutation<any>();

  const [resendOtpRegister, { isLoading: roLoading }] =
    useResendOtpRegisterMutation<any>();

  const [validateOtpForgotPassword, { isLoading: fpLoading }] =
    useValidateOtpForgotPasswordMutation<any>();

  const [forgotpassword, { isLoading: fLoading }] =
    useForgotpasswordMutation<any>();

  const handleResendOtp = () => {
    (isRegistering
      ? resendOtpRegister({ email })
      : forgotpassword({ email })
    ).then((res: any) => {
      if (res?.data) {
        if (res?.data?.status == "success") {
          SuccessToast(res?.data?.message || "Otp sent");
        } else {
          ErrorToast(res?.data?.message || res?.error || "Error");
        }
      } else {
        ErrorToast(res?.error?.data?.message || res?.error?.error || "Error");
      }
    });
  };

  const handleVerifyOtp = () => {
    (isRegistering
      ? validateRegisterOtp({ email, otp: value })
      : validateOtpForgotPassword({ otp: value })
    ).then((res: any) => {
      if (res?.data) {
        if (res?.data?.status == "success") {
          SuccessToast(res?.data?.message || "Otp verified");
          if (isRegistering) {
            navigating.reset(Route.Welcome, { data: res?.data?.data });
          } else {
            navigating.reset(Route.CreatePassword, { data: res?.data?.data });
          }
        } else {
          ErrorToast(res?.data?.message || res?.error || "Error");
        }
      } else {
        ErrorToast(res?.error?.data?.message || res?.error?.error || "Error");
      }
    });
  };

  const OtpInputItem: React.FC<OtpInputItemProps> = (iprops) => {
    const { index, symbol, isFocused } = iprops;
    return (
      <View
        key={index}
        style={[
          OtpStyles.otpInput,
          !isFocused && symbol ? OtpStyles.filledOtp : {},
        ]}
        onLayout={getCellOnLayoutHandler(index)}
      >
        <Text allowFontScaling={false} style={OtpStyles.otpText}>
          {symbol || (isFocused ? <Cursor /> : null)}
        </Text>
      </View>
    );
  };

  return (
    <AuthLayout {...props}>
      <MyScrollView style={styles.container}>
        <View style={{ alignItems: "center", gap: hp("2%") }}>
          <LogoText />
          <Text allowFontScaling={false} style={styles.hTxt}>
            Otp Verification
          </Text>
          <Text allowFontScaling={false} style={styles.txt}>
            We will send you a verification code
          </Text>
        </View>

        <View style={{ marginVertical: hp("3%") }}>
          <CodeField
            ref={ref}
            {...props}
            value={value}
            caretHidden={false}
            onChangeText={(text) => {
              setValue(text);
            }}
            cellCount={CELL_COUNT}
            rootStyle={OtpStyles.rootStyle}
            keyboardType="number-pad"
            textContentType="oneTimeCode"
            renderCell={OtpInputItem}
          />
          <Text allowFontScaling={false} style={[InputStyle.label]}>
            Enter verification code
          </Text>
        </View>

        <View style={{ marginHorizontal: wp("22%"), gap: hp("3%") }}>
          <MyButton
            isLoading={isLoading || fpLoading}
            onPress={() => {
              if (value.length < 6) {
                ErrorToast("Please enter verification code");
                return;
              }
              handleVerifyOtp();
            }}
            name={"verify"}
          />
        </View>
        <LinkText
          isLoading={fLoading || roLoading}
          onPress={handleResendOtp}
          message={"Didn’t receive the OTP ?"}
          linkText={"Resend"}
        />
      </MyScrollView>
    </AuthLayout>
  );
};

export default OtpVerifyScreen;

const styles = StyleSheet.create({
  container: { paddingTop: hp("20%") },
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
