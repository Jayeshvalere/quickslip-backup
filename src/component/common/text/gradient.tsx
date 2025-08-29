import React from "react";
import { LinearGradient } from "expo-linear-gradient";
import MaskedView from "@react-native-masked-view/masked-view";
import { MyText } from ".";
import Appcolors from "@services/constants/colors";
import { hp } from "@services/constants/dimension";

export const GradientText = (props: any) => {
  const { text, height, gradient } = props;
  return (
    <MaskedView
      style={{ height: height ? height : hp("6%") }}
      maskElement={<MyText {...props}>{text}</MyText>}
    >
      <LinearGradient
        colors={gradient ? gradient : Appcolors.yellowbtngd}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={{ flex: 1 }}
      />
    </MaskedView>
  );
};
