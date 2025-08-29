import React, { useEffect } from "react";
import { StyleSheet, View } from "react-native";
import { AuthLayout } from "@component/common/layout";
import MyScrollView from "@component/common/myscroll";
import { hp, wp } from "@services/constants/dimension";
import { LogoText } from "@component/common/image";
import { MyTextInput } from "@component/common/textInput";
import { MyButton } from "@component/common/button";
import { LinkText } from "@component/common/text";
import { Route } from "@navigation/screens";
import { ErrorToast, SuccessToast } from "@component/common/toast";
import { navigating } from "@navigation/navigate";
import { useLoginMutation, useResendOtpRegisterMutation } from "@api/auth";
import { Functions } from "@services/utils/functions";
import { useDispatch } from "react-redux";
import { setRefreshToken, setToken, setUser } from "@redux/slices/authSlice";

const LoginScreen = (props: any) => {
  const { navigation, route } = props;
  const [login, { data, error, isLoading }] = useLoginMutation<any>();
  const [resendOtpRegister] = useResendOtpRegisterMutation<any>();
  const [username, setUsername] = React.useState("");
  const [password, setPassword] = React.useState("");
  const dispatch = useDispatch();

  useEffect(() => {
    if (data) {
      navHandle(data);
    } else if (error) {
      ErrorToast(error?.data?.message || error?.error || "Error");
    }
  }, [error, data]);

  const navHandle = async (data: any) => {
    if (data?.status == "success") {
      const result = data?.data || {};
      const isVerified = result?.userData?.isVerified;
      const isDeleted = result?.userData?.isDeleted;
      const isActive = result?.userData?.status === "active";
      if (isVerified && !isDeleted && isActive) {
        await Functions._setUserData(result?.userData);
        await Functions._setRefreshToken(result?.refreshToken);
        await Functions._setToken(result?.token);
        dispatch(setUser(result?.userData));
        dispatch(setToken(result.token));
        dispatch(setRefreshToken(result.refreshToken));
        // SuccessToast(data?.message || "Success");
        navigating.reset(Route.DrawerTab, {});
      } else if (!isVerified) {
        ErrorToast("Verify your email.");
        resendOtpRegister({ email: result?.userData?.email });
        navigation.navigate(Route.OtpVerify, {
          data: data?.data,
          type: "register",
        });
      } else {
        ErrorToast("Not active user.");
      }
    } else {
      ErrorToast(data?.message || "Error");
    }
  };

  return (
    <AuthLayout {...props}>
      <MyScrollView style={styles.container}>
        <LogoText />

        <View style={{ marginVertical: hp("3%") }}>
          <MyTextInput
            value={username}
            onChangeText={setUsername}
            label={"username"}
          />
          <MyTextInput
            value={password}
            onChangeText={setPassword}
            secureTextEntry={true}
            label={"password"}
          />
        </View>

        <View style={{ marginHorizontal: wp("10%"), gap: hp("3%") }}>
          <MyButton
            isLoading={isLoading}
            onPress={() => {
              if (!username || !password) {
                ErrorToast("Please fill all required fields");
                return;
              }
              const payload = { username, password };
              login(payload);
            }}
            name={"login"}
          />
          <MyButton
            onPress={() => navigation.navigate(Route.Register)}
            name={"sign up"}
          />
        </View>

        <LinkText
          onPress={() => navigation.navigate(Route.ForgotPassword)}
          message={"FORGOT USERNAME OR PASSWORD?"}
          linkText={"CLICK HERE"}
        />
      </MyScrollView>
    </AuthLayout>
  );
};

export default LoginScreen;

const styles = StyleSheet.create({
  container: { paddingTop: hp("20%"), paddingHorizontal: wp("12%") },
});
