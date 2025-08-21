import React, { useEffect, useMemo } from "react";
import { StyleSheet, Text, View } from "react-native";
import { AuthLayout } from "@component/layout";
import MyScrollView from "@component/myscroll";
import { hp, wp } from "@services/dimension";
import { LogoText } from "@component/image";
import { MyTextInput } from "@component/textInput";
import { MyButton } from "@component/button";
import Appcolors from "@services/colors";
import { fonts } from "@services/fontCustom";
import { ErrorToast, SuccessToast } from "@component/toast";
import { useChangepasswordMutation } from "@api/auth";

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

    if (password.length < 8) {
      ErrorToast("Password must be at least 8 characters long");
      return;
    }

    const isValidPassword = /^(?=.*[A-Za-z0-9])[\w@-]+$/.test(password);
    if (!isValidPassword) {
      ErrorToast(
        "Password must contain letters or numbers",
        "Can't be only spaces or dots"
      );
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
