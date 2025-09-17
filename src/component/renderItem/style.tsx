import { StyleSheet } from "react-native";
import colors from "@services/colors";
import { hp, wp } from "@services/dimension";
import fontSize from "@services/fontSize";
import { Appstyles } from "@services/stylesApp";

const styles = StyleSheet.create({
  matchcont: {
    marginRight: wp("3%"),
    borderRadius: 100,
  },
  matchBtn: {
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: wp("4%"),
    borderRadius: 100,
    borderWidth: wp("0.25%"),
    borderColor: colors.primary,
    marginBottom: wp("1%"),
  },
  playrstatgd: {
    marginRight: wp("2%"),
    padding: wp("1%"),
    borderRadius: 10,
    gap: wp("1.3%"),
    width: wp("22.25%"),
    justifyContent: "space-between",
    borderWidth: wp("0.25%"),
  },
  playerstatlabl: {
    textAlign: "center",
    maxWidth: wp("20%"),
    fontSize: fontSize.small,
  },
  playerstat: {
    borderWidth: wp("0.2%"),
    paddingHorizontal: wp("4%"),
    borderRadius: 50,
    width: wp("20%"),
  },
  arrowcont: {
    height: wp("7.4%"),
    width: wp("8.4%"),
    borderRadius: 6,
    padding: wp("3%"),
    borderWidth: wp("0.2%"),
    justifyContent: "center",
    alignItems: "center",
  },
  slparrowcont: {
    height: wp("7%"),
    width: wp("7%"),
    borderRadius: 100,
    borderWidth: wp("0.2%"),
    borderColor: colors.graydisable,
    justifyContent: "center",
    alignItems: "center",
  },
  points: {
    textAlign: "center",
    maxWidth: wp("16%"),
    fontSize: fontSize.regular,
  },
  slipflex: { flex: 1, flexDirection: "row", justifyContent: "space-between" },
  closeIcon: {
    backgroundColor: colors.grayIcon,
    borderRadius: 100,
    height: wp("4%"),
    width: wp("4%"),
    justifyContent: "center",
    alignItems: "center",
  },
  lessmore: { flexDirection: "row", gap: wp("4%"), marginRight: wp("3%") },
  lesmorflex: {
    flexDirection: "row",
    gap: wp("2%"),
    alignItems: "center",
  },
  tooltip: {
    backgroundColor: colors.grayBg,
    borderColor: colors.white,
    width: wp("30%"),
  },
  fire: { height: wp("6%"), width: wp("6%") },
});

export default styles;
