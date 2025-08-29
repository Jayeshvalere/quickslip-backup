import React from "react";
import { StyleSheet, Text, TextStyle, View } from "react-native";
import Appcolors from "@services/constants/colors";
import fontSize from "@services/constants/fontSize";
import { fonts } from "@services/constants/fontCustom";
import { hp } from "@services/constants/dimension";
import { DotIndicator } from "react-native-indicators";
import { Utils } from "@services/utils/utils";

interface LinkTextProps {
  style?: TextStyle;
  linkStyle?: TextStyle;
  message?: string;
  linkText?: string;
  onPress?: () => void;
  isLoading?: boolean;
}

export const LinkText: React.FC<LinkTextProps> = (props) => {
  const { style, linkStyle, message, linkText, onPress, isLoading } = props;
  return (
    <>
      {isLoading ? (
        <View style={{ marginTop: hp("3%"), height: hp("4%") }}>
          <DotIndicator size={8} color={Appcolors.primary} />
        </View>
      ) : (
        <Text allowFontScaling={false} style={[styles.text, style]}>
          {(message || "") + "\n"}

          <Text
            allowFontScaling={false}
            onPress={onPress}
            style={[styles.link, linkStyle]}
          >
            {linkText}
          </Text>
        </Text>
      )}
    </>
  );
};

export const MyText: React.FC<any> = (props) => {
  const { style, children, color, size } = props;
  return (
    <Text
      {...props}
      allowFontScaling={false}
      style={[
        styles.text20,
        { color: color || Appcolors.white, fontSize: size || fontSize.regular },
        style,
      ]}
    >
      {children}
    </Text>
  );
};

export const Text18: React.FC<any> = (props) => {
  const { style, children, color, size } = props;
  return (
    <Text
      {...props}
      allowFontScaling={false}
      style={[
        styles.text18,
        { color: color || Appcolors.white, fontSize: size || fontSize.regular },
        style,
      ]}
    >
      {children}
    </Text>
  );
};

const styles = StyleSheet.create({
  text: {
    fontSize: fontSize.medium,
    color: Appcolors.white,
    fontFamily: fonts.Regular,
    textAlign: "center",
    textTransform: "uppercase",
    marginTop: hp("3%"),
  },
  link: {
    fontFamily: fonts.SemiBold,
    color: Appcolors.primary2,
  },

  text20: {
    fontFamily: fonts.Regular,
    textTransform: "uppercase",
    includeFontPadding: false,
  },
  text18: {
    textTransform: "uppercase",
    fontFamily: fonts.Medium,
    lineHeight: Utils.isIOS ? 22.5 : 22,
  },
});
