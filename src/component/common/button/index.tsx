import React from "react";
import { TextStyle, ViewStyle } from "react-native";
import { Pressable, StyleSheet, Text } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import Appcolors from "@services/constants/colors";
import { hp, wp } from "@services/constants/dimension";
import fontSize from "@services/constants/fontSize";
import { fonts } from "@services/constants/fontCustom";
import { DotIndicator } from "react-native-indicators";

interface MyButtonProps {
  LGColor?: string[];
  LGStyle?: ViewStyle;
  nameStyle?: TextStyle;
  style?: ViewStyle;
  name?: string | any;
  isLoading?: boolean;
  disable?: boolean;
  onPress?: () => void;
}

export const MyButton: React.FC<MyButtonProps> = (props) => {
  const { LGColor, LGStyle, nameStyle, name, ...rest } = props;
  const { isLoading, disable } = props;

  return (
    <Pressable disabled={isLoading || disable} {...rest}>
      <LinearGradient
        colors={LGColor || Appcolors.bluebtngd}
        style={[styles.container, LGStyle]}
      >
        {isLoading ? (
          <DotIndicator color={Appcolors.black} size={6} />
        ) : (
          <Text allowFontScaling={false} style={[styles.nameStyle, nameStyle]}>
            {name}
          </Text>
        )}
      </LinearGradient>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  container: {
    height: hp("6%"),
    borderRadius: 5,
    justifyContent: "center",
    alignItems: "center",
  },
  nameStyle: {
    color: Appcolors.black,
    fontSize: fontSize.xxxlarge,
    fontFamily: fonts.SemiBold,
    textTransform: "uppercase",
  },
});
