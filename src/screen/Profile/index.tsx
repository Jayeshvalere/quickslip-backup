import React, { useCallback, useMemo, useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { KeyboardAwareLayout, Layout } from "@component/common/layout";
import Appcolors from "@services/constants/colors";
import { hp, wp } from "@services/constants/dimension";
import { Images } from "@services/images";
import * as ImagePicker from "expo-image-picker";
import { Octicons } from "@expo/vector-icons";
import { MyTextInput } from "@component/common/textInput";
import MyScrollView from "@component/common/myscroll";
import { useSelector } from "react-redux";
import { getUser, setUser } from "@redux/slices/authSlice";
import { LinkText } from "@component/common/text";
import DateTimePicker from "@react-native-community/datetimepicker";
import { Utils } from "@services/utils/utils";
import moment from "moment-timezone";
import { ErrorToast, SuccessToast } from "@component/common/toast";
import { MyButton } from "@component/common/button";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Route } from "@navigation/screens";
import { useGetProfileQuery, useUpdateProfileMutation } from "@api/profile";
import { useCheckUserNameMutation } from "@api/profile";
import { useFocusEffect } from "@react-navigation/native";
import { BASE_URL } from "@services/api/apiList";
import { Functions } from "@services/utils/functions";
import { Image } from "expo-image";

const now = new Date();
const eighteenYearsAgo = new Date();
eighteenYearsAgo.setFullYear(now.getFullYear() - 18);
const maxDate = eighteenYearsAgo;

const ProfileScreen = (props: any) => {
  const { navigation, route } = props;
  const insets = useSafeAreaInsets();
  const marginBottom = Utils.isIOS ? insets.bottom : hp("2%");
  const user = useSelector(getUser);
  const { refetch } = useGetProfileQuery(user?._id);
  const [updateProfile, { isLoading }] = useUpdateProfileMutation();
  const [checkUserName, { isLoading: isChecking }] = useCheckUserNameMutation();
  const [image, setImage] = useState("");
  const [username, setUsername] = useState(user?.username || "");
  const [dob, setDob] = useState(user?.dob || "");
  const [date, setDate] = useState<any>(new Date());
  const [show, setShow] = useState<boolean>(false);

  const RefetchData = useCallback(() => {
    refetch().then(async (res) => {
      if (res?.data) {
        const userD = res?.data?.userData;
        if (userD?.dob) setDob(userD?.dob);
        if (userD?.email) setUsername(userD?.username);
        if (userD?.profile_image) setImage(BASE_URL + userD?.profile_image);
        else setImage("");
      }
    });
  }, []);
  useFocusEffect(RefetchData);

  const payload = useMemo(() => {
    return {
      username: username,
      dob: dob,
      profile_image: image
        ? image.includes(BASE_URL)
          ? undefined
          : Functions.imagebody(image)
        : undefined,
    };
  }, [username, dob, image]);

  const updProfile = () => {
    updateProfile(payload).then((res: any) => {
      if (res?.error) {
        ErrorToast(res?.error?.data?.message || res?.error?.error || "Error");
      } else {
        SuccessToast(res?.data?.message || "Profile updated successfully");
        RefetchData();
      }
    });
  };

  const handleUpdate = () => {
    if (username !== user?.username) {
      checkUserName(username).then((res: any) => {
        if (res.data?.status == "success") {
          updProfile();
        } else {
          ErrorToast(
            res?.error?.data?.message || res?.error?.error || "Invalid username"
          );
        }
      });
    } else {
      updProfile();
    }
  };

  const handleUploadImage = async () => {
    try {
      let result = await ImagePicker.launchImageLibraryAsync({
        allowsEditing: false,
        quality: 0.8,
      });
      if (!result.canceled) {
        setImage(result?.assets[0].uri);
      }
    } catch (e: any) {}
  };

  const onChange = (event: any, selectedDate: any) => {
    if (Utils.isAndroid) setShow(false);
    const currentDate = selectedDate;
    if (event.type === "set") {
      setDate(currentDate);
      if (Utils.isAndroid) setDob(moment(currentDate).format("MM/DD/YYYY"));
    }
  };

  return (
    <KeyboardAwareLayout {...props} label={"My Profile"}>
      <View style={{ marginHorizontal: wp("12%"), flex: 1, marginBottom }}>
        <MyScrollView contentContainerStyle={styles.container}>
          <View style={{ alignSelf: "center", marginVertical: hp("3%") }}>
            <Image
              source={image ? { uri: image } : Images.nonprofile}
              style={styles.profileImage}
              placeholder={Images.nonprofile}
            />
            <Pressable onPress={handleUploadImage} style={styles.editIcon}>
              <Octicons name="pencil" size={12} color={Appcolors.primary} />
            </Pressable>
          </View>

          <MyTextInput
            value={username}
            onChangeText={setUsername}
            label={"username"}
          />

          <MyTextInput value={user?.email} editable={false} label={"email"} />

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
                  style={{ marginTop: -hp("2%") }}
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
        </MyScrollView>
        <View style={{ gap: hp("2%"), marginHorizontal: wp("8%") }}>
          <MyButton
            isLoading={isLoading || isChecking}
            onPress={handleUpdate}
            name={"Update"}
          />
          <MyButton
            onPress={() => navigation.navigate(Route.ChangePassword)}
            LGColor={Appcolors.whitebtngd}
            name={"Change Password"}
          />
        </View>
      </View>
    </KeyboardAwareLayout>
  );
};

export default ProfileScreen;

const styles = StyleSheet.create({
  container: { justifyContent: "center", flex: 1 },
  profileImage: {
    height: wp("20%"),
    width: wp("20%"),
    borderRadius: 100,
    borderWidth: wp("0.8%"),
    borderColor: Appcolors.grayBorder,
  },
  editIcon: {
    height: wp("5%"),
    width: wp("5%"),
    borderRadius: 100,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: Appcolors.grayBg,
    alignSelf: "flex-end",
    marginTop: -hp("2.5%"),
    marginRight: wp("2%"),
  },
});
