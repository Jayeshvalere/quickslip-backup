import React from "react";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import Appcolors from "@services/constants/colors";
import { LinearGradient } from "expo-linear-gradient";
import { Appstyles, LogoStyle } from "@services/constants/stylesApp";
import { hp, wp } from "@services/constants/dimension";
import { Images } from "@services/images";
import { Utils } from "@services/utils/utils";
import { MyText } from "@component/common/text";
import { Route } from "@navigation/screens";
import { useSelector } from "react-redux";
import { getUser } from "@redux/slices/authSlice";
import { navigating } from "@navigation/navigate";
import { MaterialIcons } from "@expo/vector-icons";
import fontSize from "@services/constants/fontSize";
import { fonts } from "@services/constants/fontCustom";

interface BackHeaderProps {
  label?: string;
  label2?: any;
  goBack?: () => void;
  navigation: any; // We'll fix navigation types later
}

interface HeaderProps {
  navigation: any; // We'll fix navigation types later
  onSetting?: () => void;
  onHelp?: () => void;
  onWallet?: () => void;
  disabled?: boolean;
  label?: string;
  label2?: any;
  goBack?: () => void;
}

export const BackHeader = (props: BackHeaderProps) => {
  const { label, label2, goBack, navigation } = props;
  return (
    <>
      {label ? (
        <View style={styles.toptxt}>
          <MaterialIcons
            onPress={goBack ? goBack : () => navigation.goBack()}
            size={26}
            color={Appcolors.black}
            name={"arrow-back"}
          />
          <MyText
            size={fontSize.large}
            style={{ fontFamily: fonts.Medium, flex: 1, textAlign: "center" }}
          >
            <Text style={{ color: Appcolors.black }}>{label}</Text>
            {label2}
          </MyText>
        </View>
      ) : null}
    </>
  );
};

export const Header = (props: HeaderProps) => {
  const { navigation, onSetting, onHelp, onWallet, disabled } = props;
  const user = useSelector(getUser);

  const balance = (
    parseFloat(user?.wallet ?? 0) + parseFloat(user?.promoBalance ?? 0)
  )?.toFixed(2);

  return (
    <>
      <View style={styles.container}>
        <LinearGradient colors={Appcolors.bgGd} style={styles.gradient}>
          <View style={Appstyles.flexDirectionRowSpaceBt}>
            <View
              style={[Appstyles.flexDirectionRowSpaceBt, { gap: wp("3%") }]}
            >
              <Pressable
                disabled={disabled}
                onPress={onSetting ? onSetting : () => navigation.openDrawer()}
                style={styles.iconBg}
              >
                <Image source={Images.setting} style={styles.setting} />
              </Pressable>
              <Pressable
                disabled={disabled}
                onPress={
                  onHelp ? onHelp : () => navigation.navigate(Route.HowToPlay)
                }
                style={styles.iconBg}
              >
                <Image source={Images.help} style={styles.help} />
              </Pressable>
            </View>
            <Pressable
              disabled={disabled}
              style={{ position: "absolute", left: wp("28%") }}
              onPress={() => navigation.navigate(Route.Home)}
            >
              <Image source={Images.logotext} style={LogoStyle.logost} />
            </Pressable>

            <Pressable
              disabled={disabled}
              onPress={
                onWallet
                  ? onWallet
                  : () => navigating.navigate(Route.Wallet, {}, Route.BottomTab)
              }
              style={styles.wallet}
            >
              <MyText numberOfLines={1} style={{ maxWidth: wp("22%") }}>
                ${balance}
              </MyText>
            </Pressable>
          </View>
        </LinearGradient>
      </View>
      <BackHeader {...props} />
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingTop: Utils.isIOS ? hp("7%") : hp("6%"),
    borderBottomWidth: wp("0.2%"),
    borderColor: Appcolors.grayBorder,
  },
  gradient: {
    paddingHorizontal: wp("5%"),
    paddingBottom: wp("3%"),
  },
  iconBg: {
    height: wp("8%"),
    width: wp("8%"),
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: Appcolors.grayBg,
  },
  setting: { height: wp("7%"), width: wp("7%") },
  help: {
    height: wp("4%"),
    width: wp("4%"),
    resizeMode: "contain",
  },
  wallet: {
    borderWidth: wp("0.25%"),
    borderRadius: 50,
    borderColor: Appcolors.white,
    height: wp("7%"),
    width: wp("24%"),
    justifyContent: "center",
    alignItems: "center",
  },
  toptxt: {
    backgroundColor: Appcolors.primary,
    alignItems: "center",
    paddingVertical: wp("2%"),
    flexDirection: "row",
    paddingHorizontal: wp("5%"),
  },
});
