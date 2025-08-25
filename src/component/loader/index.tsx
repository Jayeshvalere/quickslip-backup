import React from "react";
import { View, StyleSheet, Image, ViewStyle } from "react-native";
import Appcolors from "@services/colors";
import { Images } from "@services/images";
import { hp, wp } from "@services/dimension";
import { BarIndicator } from "react-native-indicators";
import { MyText } from "@component/text";
import { Appstyles } from "@services/stylesApp";

interface QSLoaderProps {
  isLoading?: boolean;
  RStyle?: ViewStyle;
  message?: string;
}

export const QSLoader: React.FC<QSLoaderProps> = ({
  isLoading,
  RStyle,
  message,
}) => {
  return (
    <View style={RStyle ? RStyle : Appstyles.flexCenter}>
      <Image source={Images.logo} style={Appstyles.LoaderLogo} />
      {!isLoading ? (
        <MyText style={{ textAlign: "center", marginTop: hp("2%") }}>
          {message || "No data found"}
        </MyText>
      ) : (
        <View style={{ height: hp("3%"), marginTop: hp("2%") }}>
          <BarIndicator color={Appcolors.primary} size={30} />
        </View>
      )}
    </View>
  );
};
