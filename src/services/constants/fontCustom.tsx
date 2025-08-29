import * as Font from "expo-font";

export const AppFonts = async () => {
  await Font.loadAsync({
    BarlowCondensedThin: require("@assets/fonts/BarlowCondensed-Thin.ttf"),
    BarlowCondensedExtraLight: require("@assets/fonts/BarlowCondensed-ExtraLight.ttf"),
    BarlowCondensedLight: require("@assets/fonts/BarlowCondensed-Light.ttf"),
    BarlowCondensedRegular: require("@assets/fonts/BarlowCondensed-Regular.ttf"),
    BarlowCondensedMedium: require("@assets/fonts/BarlowCondensed-Medium.ttf"),
    BarlowCondensedSemiBold: require("@assets/fonts/BarlowCondensed-SemiBold.ttf"),
    BarlowCondensedBold: require("@assets/fonts/BarlowCondensed-Bold.ttf"),
    BarlowCondensedExtraBold: require("@assets/fonts/BarlowCondensed-ExtraBold.ttf"),
    BarlowCondensedBlack: require("@assets/fonts/BarlowCondensed-Black.ttf"),
    BarlowCondensedThinItalic: require("@assets/fonts/BarlowCondensed-ThinItalic.ttf"),
    BarlowCondensedExtraLightItalic: require("@assets/fonts/BarlowCondensed-ExtraLightItalic.ttf"),
    BarlowCondensedLightItalic: require("@assets/fonts/BarlowCondensed-LightItalic.ttf"),
    BarlowCondensedItalic: require("@assets/fonts/BarlowCondensed-Italic.ttf"),
    BarlowCondensedMediumItalic: require("@assets/fonts/BarlowCondensed-MediumItalic.ttf"),
    BarlowCondensedSemiBoldItalic: require("@assets/fonts/BarlowCondensed-SemiBoldItalic.ttf"),
    BarlowCondensedBoldItalic: require("@assets/fonts/BarlowCondensed-BoldItalic.ttf"),
    BarlowCondensedExtraBoldItalic: require("@assets/fonts/BarlowCondensed-ExtraBoldItalic.ttf"),
    BarlowCondensedBlackItalic: require("@assets/fonts/BarlowCondensed-BlackItalic.ttf"),
  });
};

//Call fonts with these Names
export const fonts = {
  Black: "BarlowCondensedBlack",
  BlackItalic: "BarlowCondensedBlackItalic",
  Bold: "BarlowCondensedBold",
  BoldItalic: "BarlowCondensedBoldItalic",
  ExtraBold: "BarlowCondensedExtraBold",
  ExtraBoldItalic: "BarlowCondensedExtraBoldItalic",
  ExtraLight: "BarlowCondensedExtraLight",
  ExtraLightItalic: "BarlowCondensedExtraLightItalic",
  Italic: "BarlowCondensedItalic",
  Light: "BarlowCondensedLight",
  LightItalic: "BarlowCondensedLightItalic",
  Medium: "BarlowCondensedMedium",
  MediumItalic: "BarlowCondensedMediumItalic",
  Regular: "BarlowCondensedRegular",
  SemiBold: "BarlowCondensedSemiBold",
  SemiBoldItalic: "BarlowCondensedSemiBoldItalic",
  Thin: "BarlowCondensedThin",
  ThinItalic: "BarlowCondensedThinItalic",
};
