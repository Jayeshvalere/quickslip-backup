import { Platform, StyleSheet } from "react-native";
import colors from "./colors";
import { hp, wp } from "./dimension";
import { fonts } from "./fontCustom";
import fontSize from "./fontSize";

export const Appstyles = StyleSheet.create({
  flexCenter: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  flexDirectionRowCenter: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },
  flexDirectionRowAlignItem: {
    flexDirection: "row",
    alignItems: "center",
  },
  flexDirectionRowSpaceBt: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  flexDirectionRowSpaceAround: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
  },
  LoaderLogo: {
    height: wp("20%"),
    width: wp("20%"),
    resizeMode: "contain",
    alignSelf: "center",
  },
  playerImg: {
    height: wp("14%"),
    width: wp("14%"),
    borderWidth: wp("0.4%"),
    borderColor: colors.primary,
    borderRadius: 8,
  },
  BigTxt: {
    fontSize: Platform.OS === "ios" ? fontSize.large : 18.8,
    fontFamily: fonts.Bold,
    maxWidth: wp("42%"),
  },
  BigSTxt: {
    fontSize: fontSize.xlarge,
    fontFamily: fonts.SemiBold,
    maxWidth: wp("35%"),
  },
  line: {
    height: wp("0.2%"),
    backgroundColor: colors.grayIcon,
    marginTop: hp("2%"),
    marginBottom: hp("1.5%"),
  },
  loader: {
    // flex: 1,
    // justifyContent: "center",
    // alignItems: "center",
    // top: 0,
    // left: 0,
    // bottom: 0,
    // right: 0,
    // position: "absolute",
    flex: 1,
    marginTop: -hp("20%"),
  },
});

export const InputStyle = StyleSheet.create({
  container: { gap: wp("0.2%"), marginVertical: hp("1%") },
  inputContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: wp("0.3%"),
    borderColor: colors.grayinput,
    borderRadius: 5,
    height: hp("6%"),
  },
  input: {
    flex: 1,
    fontSize: fontSize.large,
    fontFamily: fonts.Medium,
    textAlign: "center",
    textAlignVertical: "center",
    color: colors.white,
  },
  label: {
    fontSize: fontSize.regular,
    color: colors.graytext,
    fontFamily: fonts.Regular,
    textAlign: "center",
    textTransform: "uppercase",
  },
});

export const OtpStyles = StyleSheet.create({
  rootStyle: {
    width: wp("90%"),
    alignSelf: "center",
    marginTop: hp("2%"),
  },
  otpInput: {
    width: wp("13.5%"),
    height: hp("6%"),
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.black,
    borderWidth: wp("0.3"),
    borderColor: colors.grayinput,
  },
  otpText: {
    textAlign: "center",
    fontSize: fontSize.xxlarge,
    fontFamily: fonts.Medium,
    color: colors.white,
  },
  filledOtp: {
    borderColor: colors.white,
    borderWidth: wp("0.3%"),
  },
});

export const LogoStyle = StyleSheet.create({
  logo: {
    height: wp("23%"),
    width: wp("18%"),
    resizeMode: "contain",
  },
  logot: {
    height: wp("10%"),
    width: wp("50%"),
    resizeMode: "contain",
  },

  logost: {
    height: wp("10%"),
    width: wp("30%"),
    resizeMode: "contain",
  },
});
