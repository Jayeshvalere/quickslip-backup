import React from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Images } from "@services/images";
import { hp, wp } from "@services/constants/dimension";
import { Utils } from "@services/utils/utils";
import colors from "@services/constants/colors";
import { fonts } from "@services/constants/fontCustom";
import fontSize from "@services/constants/fontSize";
import { LinearGradient } from "expo-linear-gradient";
import { MyText } from "@component/common/text";
import { Route } from "@navigation/screens";

const itemList: any = {
  Lobby: { active: Images.lobby, title: "Lobby" },
  Promo: { active: Images.promo, title: "Promo" },
  Slip: { active: Images.search, title: "Slips" },
  Search: { active: Images.search, title: "Search" },
  Wallet: { active: Images.deposit, title: "Deposit" },
};

export const TabBar = ({ state, descriptors, navigation }: any) => {
  const insets = useSafeAreaInsets();
  const pBottom = Utils.isAndroid ? hp("1%") : insets.bottom;

  const focusColor = (index: number, isFocused: boolean) => {
    if (state.routes.length - 1 === index) return colors.green;
    return isFocused ? colors.primary : colors.white;
  };

  return (
    <LinearGradient colors={colors.bgGd} style={styles.gradient}>
      <View style={[styles.container, { paddingBottom: pBottom }]}>
        {state.routes.map((route: any, index: number) => {
          const { options } = descriptors[route.key];
          const label = options.tabBarLabel ?? options.title ?? route.name;
          const isFocused = state.index === index;

          const onPress = () => {
            const event = navigation.emit({
              type: "tabPress",
              target: route.key,
              canPreventDefault: true,
            });

            if (index === 4) {
              navigation.navigate(Route.Deposit, route.params);
            } else if (!isFocused && !event.defaultPrevented) {
              navigation.navigate(route.name, route.params);
            }
          };

          const onLongPress = () => {
            navigation.emit({ type: "tabLongPress", target: route.key });
          };

          const isSlipTab = index === 2;
          const item = itemList[label];

          return (
            <TouchableOpacity
              key={index}
              accessibilityRole="button"
              accessibilityState={isFocused ? { selected: true } : {}}
              accessibilityLabel={options.tabBarAccessibilityLabel}
              testID={options.tabBarTestID}
              onPress={onPress}
              onLongPress={onLongPress}
              style={
                isSlipTab
                  ? isFocused
                    ? styles.fslip
                    : styles.slip
                  : styles.cont
              }
            >
              {isSlipTab ? (
                <LinearGradient
                  colors={isFocused ? colors.yellowbtngd : colors.transparentgd}
                  style={isFocused ? styles.slipgd : undefined}
                >
                  <MyText
                    color={isFocused ? colors.black : colors.white}
                    style={styles.stitle}
                  >
                    {item.title}
                  </MyText>
                </LinearGradient>
              ) : (
                <>
                  <Image
                    source={item.active}
                    style={[
                      styles.activeimage,
                      { tintColor: focusColor(index, isFocused) },
                    ]}
                  />
                  <Text
                    allowFontScaling={false}
                    style={[
                      styles.title,
                      { color: focusColor(index, isFocused) },
                    ]}
                  >
                    {item.title}
                  </Text>
                </>
              )}
            </TouchableOpacity>
          );
        })}
      </View>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  gradient: {
    backgroundColor: colors.black,
  },
  container: {
    flexDirection: "row",
  },
  activeimage: {
    width: wp("6%"),
    height: wp("6%"),
    resizeMode: "contain",
    marginBottom: 5,
    alignSelf: "center",
  },
  title: {
    fontSize: fontSize.xsmall,
    fontFamily: fonts.Regular,
    textTransform: "uppercase",
  },
  cont: {
    flex: 0.9,
    alignItems: "center",
    paddingTop: hp("1%"),
  },
  slip: {
    height: hp("5.2%"),
    marginTop: hp("1%"),
    alignSelf: "center",
    borderWidth: wp("0.3%"),
    borderColor: colors.white,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 10,
    marginHorizontal: wp("3%"),
    flex: 1,
  },
  fslip: {
    flex: 1,
    height: hp("5.2%"),
    marginTop: hp("1%"),
    alignSelf: "center",
    marginHorizontal: wp("3%"),
    borderWidth: wp("0.3%"),
    borderColor: colors.yellowl,
    borderRadius: 12,
  },
  stitle: {
    textTransform: "uppercase",
    fontSize: fontSize.xxlarge,
    fontFamily: fonts.BoldItalic,
  },
  slipgd: {
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 10,
    flex: 1,
  },
});
