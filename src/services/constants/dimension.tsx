import { heightPercentageToDP } from "react-native-responsive-screen";
import { widthPercentageToDP } from "react-native-responsive-screen";

export const wp = (value: any) => {
  return widthPercentageToDP(value);
};

export const hp = (value: any) => {
  return heightPercentageToDP(value);
};
