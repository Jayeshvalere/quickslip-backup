import React from "react";
import { View } from "react-native";
import colors from "@services/constants/colors";
import { wp } from "@services/constants/dimension";
import fontSize from "@services/constants/fontSize";
import { MyText } from "@component/common/text";

export const PlayerText = (props: any) => {
  const { text1, text1Color, text2, text2Color, maxWidth } = props;

  return (
    <View {...props}>
      <MyText
        style={{ maxWidth: maxWidth || wp("77%") }}
        size={text1Color || fontSize.medium}
      >
        {text1}
      </MyText>
      {text2 ? (
        <MyText
          style={{ maxWidth: maxWidth || wp("77%") }}
          color={text2Color || colors.green}
        >
          {text2}
        </MyText>
      ) : null}
    </View>
  );
};
