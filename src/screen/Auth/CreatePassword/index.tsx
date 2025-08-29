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
import { navigating } from "@navigation/navigate";
import { useResetpasswordMutation } from "@api/auth";
import { validatePassword } from "@services/utils/passwordValidation";

const CreatePasswordScreen = (props: any) => {
  const { navigation, route } = props;
  const [password, setPassword] = React.useState("");
  const [confirmPassword, setConfirmPassword] = React.useState("");
  const [resetpassword, { data, error, isLoading }] =
    useResetpasswordMutation<any>();

  useEffect(() => {
    if (data) {
      if (data?.status == "success") {
        SuccessToast(data?.message || "Password Reset");
        navigating.navigate(Route.Login, {});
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
            Create new Password
          </Text>
        </View>

        <View style={{ marginVertical: hp("3%") }}>
          <MyTextInput
            secureTextEntry={true}
            value={password}
            maxLength={32}
            onChangeText={setPassword}
            label={"Enter new password"}
          />
          <MyTextInput
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            label={"Confirm new password"}
          />
        </View>

        <View style={{ marginHorizontal: wp("10%"), gap: hp("3%") }}>
          <MyButton
            isLoading={isLoading}
            onPress={() => {
              if (!password || !confirmPassword) {
                ErrorToast("Please fill all required fields");
                return;
              }
              const passStatus = validatePassword(password);
              if (!passStatus.status) {
                ErrorToast(
                  passStatus?.message ? passStatus.message : "Invalid Password"
                );
                return;
              }

              if (!password) {
                ErrorToast("Please enter a password.");
                return;
              }
              if (!confirmPassword) {
                ErrorToast("Please confirm your password.");
                return;
              }

              if (password !== confirmPassword) {
                ErrorToast("Passwords do not match");
                return;
              }
              resetpassword({
                new_password: password,
                confirm_password: confirmPassword,
              });
            }}
            name={"submit"}
          />
        </View>
      </MyScrollView>
    </AuthLayout>
  );
};

export default CreatePasswordScreen;

const styles = StyleSheet.create({
  container: { paddingTop: hp("20%"), paddingHorizontal: wp("12%") },
  hTxt: {
    color: Appcolors.white,
    fontSize: 30,
    fontFamily: fonts.Bold,
  },
});
