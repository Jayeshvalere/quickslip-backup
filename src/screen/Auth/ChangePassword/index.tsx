import React, { useEffect, useMemo } from "react";
import { StyleSheet, Text, View } from "react-native";
import { AuthLayout } from "@component/common/layout";
import MyScrollView from "@component/common/myscroll";
import { hp, wp } from "@services/constants/dimension";
import { LogoText } from "@component/common/image";
import { MyTextInput } from "@component/common/textInput";
import { MyButton } from "@component/common/button";
import Appcolors from "@services/constants/colors";
import { fonts } from "@services/constants/fontCustom";
import { ErrorToast, SuccessToast } from "@component/common/toast";
import { useChangepasswordMutation } from "@api/auth";
import { validatePassword } from "@services/utils/passwordValidation";

const ChangePasswordScreen = (props: any) => {
  const { navigation, route } = props;
  const [oldpassword, setOldPassword] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [confirmPassword, setConfirmPassword] = React.useState("");
  const [changepassword, { isLoading }] = useChangepasswordMutation<any>();

  const payload = useMemo(() => {
    return {
      current_password: oldpassword,
      new_password: password,
      confirm_password: confirmPassword,
    };
  }, [oldpassword, password, confirmPassword]);

  const handleChangePassword = () => {
    if (!password || !confirmPassword || !oldpassword) {
      ErrorToast("Please fill all required fields");
      return;
    }

    const passStatus = validatePassword(password);
    if (!passStatus.status) {
      ErrorToast(passStatus?.message ? passStatus.message : "Invalid Password");
      return;
    }

    if (password !== confirmPassword) {
      ErrorToast("Passwords do not match");
      return;
    }

    changepassword(payload).then((res: any) => {
      if (res?.data) {
        if (res?.data?.status == "success") {
          SuccessToast(res?.data?.message || "Password Changed");
          navigation.goBack();
        } else {
          ErrorToast(res?.data?.message || "Error");
        }
      } else if (res?.error) {
        ErrorToast(res?.error?.data?.message || res?.error?.error || "Error");
      }
    });
  };

  return (
    <AuthLayout {...props}>
      <MyScrollView contentContainerStyle={styles.container}>
        <View style={{ alignItems: "center", gap: hp("2%") }}>
          <LogoText />
          <Text allowFontScaling={false} style={styles.hTxt}>
            Change Password
          </Text>
        </View>

        <View style={{ marginVertical: hp("3%") }}>
          <MyTextInput
            secureTextEntry={true}
            value={oldpassword}
            onChangeText={setOldPassword}
            label={"Enter old password"}
          />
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
            onPress={handleChangePassword}
            name={"submit"}
          />
          <MyButton
            onPress={() => navigation.goBack()}
            LGColor={Appcolors.graybtngd}
            name={"Cancel"}
            nameStyle={{ color: Appcolors.white }}
          />
        </View>
      </MyScrollView>
    </AuthLayout>
  );
};

export default ChangePasswordScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: wp("12%"),
    justifyContent: "center",
  },
  hTxt: {
    color: Appcolors.white,
    fontSize: 30,
    fontFamily: fonts.Bold,
  },
});
