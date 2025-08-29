import React from "react";
import { StyleSheet, View, ViewStyle } from "react-native";
import colors from "@services/constants/colors";
import { LinearGradient } from "expo-linear-gradient";
import { hp, wp } from "@services/constants/dimension";

interface CardLayoutProps {
  children: any;
  style?: ViewStyle;
  mainStyle?: ViewStyle;
  LGcolor?: string[];
  start?: { x: number; y: number };
  end?: { x: number; y: number };
}

export const CardLayout = (props: CardLayoutProps) => {
  const { children, style, mainStyle, LGcolor, start, end } = props;

  return (
    <View style={[styles.playercont, mainStyle]}>
      <LinearGradient
        colors={LGcolor || colors.lobbycardgd}
        style={[styles.playergd, style]}
        start={start}
        end={end}
      >
        {children}
      </LinearGradient>
    </View>
  );
};

const styles = StyleSheet.create({
  playercont: {
    marginTop: hp("1%"),
    borderTopWidth: wp("0.3%"),
    borderBottomWidth: wp("0.3%"),
    borderColor: colors.grayBorder,
  },
  playergd: {
    paddingHorizontal: wp("5%"),
    paddingVertical: wp("1.5%"),
  },
});
