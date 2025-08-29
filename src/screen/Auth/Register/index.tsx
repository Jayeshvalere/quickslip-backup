import React, { useEffect, useState } from "react";
import { Pressable, StyleSheet, View } from "react-native";
import { AuthLayout } from "@component/common/layout";
import MyScrollView from "@component/common/myscroll";
import { hp, wp } from "@services/constants/dimension";
import { LogoText } from "@component/common/image";
import { MyTextInput } from "@component/common/textInput";
import { MyButton } from "@component/common/button";
import { LinkText } from "@component/common/text";
import { Route } from "@navigation/screens";
import DateTimePicker from "@react-native-community/datetimepicker";
import Appcolors from "@services/constants/colors";
import moment from "moment-timezone";
import { Utils } from "@services/utils/utils";
import { useRegisterMutation } from "@api/auth";
import { ErrorToast, SuccessToast } from "@component/common/toast";
import { Functions } from "@services/utils/functions";
import { validatePassword } from "@services/utils/passwordValidation";

const RegisterScreen = (props: any) => {
  const { navigation } = props;

  const now = new Date();
  const eighteenYearsAgo = new Date();
  eighteenYearsAgo.setFullYear(now.getFullYear() - 18);
  const maxDate = eighteenYearsAgo;

  const [register, { data, error, isLoading }] = useRegisterMutation<any>();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");
  const [dob, setDob] = useState("");
  const [refferal, setRefferal] = useState("");
  const [date, setDate] = useState<any>(new Date());
  const [show, setShow] = useState<boolean>(false);

  useEffect(() => {
    if (data) {
      if (data?.status == "success") {
        SuccessToast(data?.message || "Success");
        navigation.navigate(Route.OtpVerify, {
          data: data?.data,
          type: "register",
        });
      } else {
        ErrorToast(data?.message || "Success");
      }
    } else if (error) {
      ErrorToast(error?.data?.message || error?.error || "Error");
    }
  }, [error, data]);

  const onChange = (event: any, selectedDate: any) => {
    if (Utils.isAndroid) setShow(false);
    const currentDate = selectedDate;
    if (event.type === "set") {
      setDate(currentDate);
      if (Utils.isAndroid) setDob(moment(currentDate).format("MM/DD/YYYY"));
    }
  };

  const handleChangeText = (text: any) => {
    const isSpecialCharacter = /^[\W_]/.test(text);
    if (isSpecialCharacter) {
      ErrorToast("must not start with a special character.");
    } else {
      setUsername(text);
    }
  };

  return (
    <AuthLayout {...props}>
      <MyScrollView contentContainerStyle={styles.container}>
        <LogoText />

        <View style={{ marginVertical: hp("3%") }}>
          <MyTextInput
            value={username}
            onChangeText={handleChangeText}
            label={"username"}
          />
          <MyTextInput
            value={email}
            keyboardType={"email-address"}
            onChangeText={setEmail}
            label={"email address"}
          />
          <Pressable onPress={() => setShow(true)}>
            <MyTextInput
              editable={false}
              pointerEvents="none"
              value={dob}
              label={"Date of birth"}
            />
          </Pressable>

          {show ? (
            <>
              {Utils.isIOS ? (
                <LinkText
                  onPress={() => {
                    setDob(moment(date).format("MM/DD/YYYY"));
                    setShow(false);
                  }}
                  linkText="Done"
                  style={{ marginTop: undefined }}
                />
              ) : null}
              <DateTimePicker
                testID="dateTimePicker"
                maximumDate={maxDate}
                minimumDate={new Date(1900, 0, 1)}
                value={date}
                mode={"date"}
                display={"spinner"}
                onChange={onChange}
                textColor={Appcolors.primary}
              />
            </>
          ) : null}
          <MyTextInput
            value={password}
            onChangeText={setPassword}
            maxLength={32}
            secureTextEntry={true}
            label={"password"}
          />
          <MyTextInput
            value={refferal}
            onChangeText={setRefferal}
            label={"REFERRAL CODE "}
            SLabel={"(Optional)"}
          />
        </View>

        <View style={{ marginHorizontal: wp("10%") }}>
          <MyButton
            isLoading={isLoading}
            onPress={() => {
              if (!username || !password || !email || !dob) {
                ErrorToast("Please fill all required fields");
                return;
              } else if (!Functions.isEmailValid(email)) {
                ErrorToast("Please fill valid email address");
                return;
              } else {
                const passStatus = validatePassword(password);
                if (!passStatus.status) {
                  ErrorToast(
                    passStatus?.message
                      ? passStatus.message
                      : "Invalid Password"
                  );
                  return;
                }
              }
              const payload = {
                username,
                password,
                email,
                dob,
                referral_code: refferal,
              };
              register(payload);
            }}
            name={"sign up"}
          />
        </View>
      </MyScrollView>
    </AuthLayout>
  );
};

export default RegisterScreen;

const styles = StyleSheet.create({
  container: {
    paddingTop: hp("10%"),
    paddingHorizontal: wp("12%"),
    paddingBottom: hp("10%"),
  },
});
