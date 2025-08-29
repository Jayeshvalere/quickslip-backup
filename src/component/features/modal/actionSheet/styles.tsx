import Appcolors from "@services/constants/colors";
import { hp, wp } from "@services/constants/dimension";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    backgroundColor: Appcolors.bgGd[1],
  },
  flex: {
    flexDirection: "row",
    alignItems: "center",
    gap: wp("6%"),
    flex: 1,
  },
  flex1: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginVertical: hp("2%"),
    marginHorizontal: wp("5%"),
  },
});
