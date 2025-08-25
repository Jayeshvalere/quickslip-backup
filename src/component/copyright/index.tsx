import React from "react";
import { Image, Pressable, StyleSheet, View, ViewStyle } from "react-native";
import { hp, wp } from "@services/dimension";
import { Images } from "@services/images";
import { AnimatView, fade } from "@component/animation";
import { MyText } from "@component/text";

interface CopyRightProps {
  style?: ViewStyle;
}

export const CopyRight = (props: CopyRightProps) => {
  return (
    <AnimatView
      animation={fade?.fadeIn}
      duration={3000}
      style={{ alignItems: "center" }}
    >
      <Image
        source={Images.logo}
        style={{
          height: wp("9%"),
          width: wp("7%"),
          resizeMode: "contain",
        }}
      />
      <Image
        source={Images.logotext}
        style={{
          marginTop: -hp("0.5%"),
          height: wp("8%"),
          width: wp("28%"),
          resizeMode: "contain",
        }}
      />
      <MyText size={16}>CHARGES WILL BE UNDER QUICKSLIP ENT LLC</MyText>
    </AnimatView>
  );
};
