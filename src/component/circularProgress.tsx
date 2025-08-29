import "react-native-gesture-handler";
import React, { useMemo } from "react";
import { AnimatedCircularProgress } from "react-native-circular-progress";
import { ViewStyle } from "react-native";
import { MyText } from "./common/text";
import { fonts } from "@services/constants/fontCustom";
import Appcolors from "@services/constants/colors";
import { wp } from "@services/constants/dimension";
import { Utils } from "@services/utils/utils";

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
  }, []);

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
