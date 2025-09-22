import "react-native-gesture-handler";
import React, { useMemo } from "react";
import { AnimatedCircularProgress } from "react-native-circular-progress";
import { ViewStyle } from "react-native";
import { MyText } from "./text";
import { fonts } from "@services/fontCustom";
import Appcolors from "@services/colors";
import { wp } from "@services/dimension";
import { Utils } from "@services/utils";

interface CircleProgressProps {
  value?: number;
  total?: number;
  style?: ViewStyle;
  color?: string;
}

export const CircleProgress = (props: CircleProgressProps) => {
  const { value = 0, total = 0, style, color = Appcolors.primary } = props;

  const TxtColor = useMemo(() => {
    if (color === Appcolors.transparentgd[0]) return Appcolors.white;
    return color;
  }, [value, total]);

  return (
    <AnimatedCircularProgress
      size={Utils.isIOS ? wp("27%") : wp("25%")}
      width={wp("1.5%")}
      backgroundWidth={wp("1.5%")}
      fill={(value / total) * 100}
      tintColor={color}
      backgroundColor={Appcolors.grayProgress}
      arcSweepAngle={318}
      rotation={202}
      lineCap={"round"}
      style={style}
      children={() => (
        <MyText
          size={28}
          style={{ fontFamily: fonts.SemiBold, color: TxtColor }}
        >
          {value}
        </MyText>
      )}
    />
  );
};
