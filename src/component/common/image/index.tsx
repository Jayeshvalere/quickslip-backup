import React from "react";
import { Pressable, Image as DefaultImage } from "react-native";
import { hp, wp } from "@services/constants/dimension";
import { Images } from "@services/images";
import { AnimatView, fade } from "@component/common/animation";
import { Appstyles, LogoStyle } from "@services/constants/stylesApp";
import { Image } from "expo-image";
import { Utils } from "@services/utils/utils";

export const LogoText = () => {
  return (
    <AnimatView
      animation={fade?.fadeIn}
      duration={3000}
      style={{ alignItems: "center", gap: hp("1%") }}
    >
      <Image source={Images.logo} style={LogoStyle.logo} />
      <Image source={Images.logotext} style={LogoStyle.logot} />
    </AnimatView>
  );
};

interface PlayerImageProps {
  item?: any; // We'll fix this when we do player types
  onPressImage?: (item: any) => void;
  image?: string;
}

export const PlayerImage = (props: PlayerImageProps) => {
  const { item, onPressImage, image } = props;
  return (
    <Pressable onPress={onPressImage ? () => onPressImage(item) : undefined}>
      {Utils.isAndroid ? (
        <Image
          source={image ? { uri: image } : Images.nonprofile}
          placeholder={Images.nonprofile}
          style={Appstyles.playerImg}
        />
      ) : (
        <DefaultImage
          source={image ? { uri: image } : Images.nonprofile}
          defaultSource={Images.nonprofile}
          style={Appstyles.playerImg}
        />
      )}
    </Pressable>
  );
};
