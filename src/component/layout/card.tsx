import React from "react";
import { StyleSheet, View } from "react-native";
import colors from "@services/colors";
import { LinearGradient } from "expo-linear-gradient";
import { hp, wp } from "@services/dimension";

export const CardLayout = (props: any) => {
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
