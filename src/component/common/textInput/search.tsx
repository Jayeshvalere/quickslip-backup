import React from "react";
import { Keyboard, StyleSheet, TextInput } from "react-native";
import { Image, ImageStyle, Pressable } from "react-native";
import { TextInputProps, TextStyle, View, ViewStyle } from "react-native";
import Appcolors from "@services/constants/colors";
import { hp, wp } from "@services/constants/dimension";
import { Images } from "@services/images";
import { fonts } from "@services/constants/fontCustom";
import { AntDesign } from "@expo/vector-icons";

interface SearchInputProps extends TextInputProps {
  containerStyle?: ViewStyle;
  imgStyle?: ImageStyle;
  style?: TextStyle;
  mainStyle?: ViewStyle;
  clearStyle?: ViewStyle;
  iconStyle?: ViewStyle;
  onChange?: any;
  onClear?: any;
}

export const SearchInput: React.FC<SearchInputProps> = (props: any) => {
  const { style, containerStyle, imgStyle, mainStyle } = props;
  const { clearStyle, iconStyle, onChange, onClear } = props;
  const [text, setText] = React.useState("");

  const onChangeText = (e: any) => {
    setText(e);
    if (onChange) onChange(e);
  };

  const handleClear = () => {
    setText("");
    if (onClear) onClear("");
    // if (Keyboard.isVisible()) Keyboard.dismiss();
  };

  return (
    <View style={[styles.bottom, mainStyle]}>
      <View style={[styles.searchContainer, containerStyle]}>
        <Image source={Images.search} style={[styles.searchImage, imgStyle]} />
        <TextInput
          {...props}
          value={text}
          onChangeText={onChangeText}
          allowFontScaling={false}
          style={[styles.textInput, style]}
        />
      </View>

      <Pressable onPress={handleClear} style={[styles.clear, clearStyle]}>
        <AntDesign
          name="close"
          size={20}
          color={Appcolors.white}
          style={iconStyle}
        />
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  bottom: {
    flexDirection: "row",
    marginHorizontal: wp("5%"),
    marginBottom: wp("2%"),
    gap: wp("4%"),
    alignItems: "center",
  },
  clear: {
    backgroundColor: Appcolors.graySearch,
    alignItems: "center",
    justifyContent: "center",
    height: wp("7%"),
    width: wp("7%"),
    borderRadius: 100,
  },
  searchContainer: {
    backgroundColor: Appcolors.graySearch,
    flexDirection: "row",
    alignItems: "center",
    height: hp("6%"),
    flex: 1,
    borderRadius: 10,
  },
  searchImage: {
    height: wp("7%"),
    width: wp("7%"),
    marginLeft: wp("4%"),
  },
  textInput: {
    flex: 1,
    color: Appcolors.white,
    fontFamily: fonts.Medium,
    fontSize: 20,
    letterSpacing: 1,
    paddingLeft: wp("4%"),
  },
});
