import React, { useEffect, useMemo } from "react";
import { Pressable, StyleSheet, View, ViewStyle } from "react-native";
import { hp, wp } from "@services/dimension";
import Appcolors from "@services/colors";
import { Appstyles } from "@services/stylesApp";
import { MyText } from "@component/text";
import { LinearGradient } from "expo-linear-gradient";
import { MaterialIcons } from "@expo/vector-icons";
import { Route } from "@navigation/screens";
import { useSelector } from "react-redux";
import {
  getIsSelectWagerLoading,
  getPicksList,
  getWagerData,
} from "@redux/picks";
import { ErrorToast } from "@component/toast";
import { useSelectWagerMutation } from "@api/slip";
import { useWagerData } from "@services/hooks";
import { DotIndicator } from "react-native-indicators";

interface PicksAbsoluteProps {
  navigation: any; // We'll fix this later when we do navigation types
  style?: ViewStyle;
}

interface PickItem {
  _id: string;
  lable_value: string;
  updated_value: string;
  type: "less" | "more";
  matchDateTime: string;
}

export const PicksAbsolute = (props: PicksAbsoluteProps) => {
  const { navigation, style } = props;
  const slipList = useSelector(getPicksList) || [];
  // const wagerData = useWagerData();
  const wagerData = useSelector(getWagerData);
  const isSelectWagerLoading = useSelector(getIsSelectWagerLoading);
  // const maxMultiplier = 6;

  // const baseMultiplier = useMemo(() => {
  //   return parseFloat(((picks / 10) * maxMultiplier).toFixed(2));
  // }, [picks]);

  // const penalty = useMemo(() => {
  //   return slipList.reduce((penaltySum: number, item: PickItem) => {
  //     let lableValue = parseFloat(item.lable_value);
  //     let updatedValue = parseFloat(item.updated_value);
  //     let lessType = item.type === "less" && updatedValue > lableValue;
  //     let moreType = item.type === "more" && updatedValue < lableValue;
  //     if (lessType || moreType) return penaltySum + 0.5;
  //     return penaltySum;
  //   }, 0);
  // }, [slipList]);

  // const finalMultiplier = useMemo(() => {
  //   const adjustedMultiplier = baseMultiplier - penalty;
  //   return parseFloat(Math.max(adjustedMultiplier, 0).toFixed(2));
  // }, [baseMultiplier, penalty]);

  const uniquePlayerIDs = useMemo(() => {
    return new Set(
      slipList.map((el: PickItem) => `${el._id}_${el.matchDateTime}`)
    );
  }, [slipList]);
  const completeMultiplier = useMemo(() => {
    return parseFloat(
      uniquePlayerIDs.size > 1
        ? wagerData?.data?.full_play
        : slipList[0]?.type === "more"
        ? slipList[0]?.updated_over?.multiplier
        : slipList[0]?.updated_under?.multiplier
    ).toFixed(2);
  }, [uniquePlayerIDs, wagerData]);

  return (
    <View style={[styles.container, style]}>
      <MyText color={Appcolors.black} style={Appstyles.BigTxt}>
        {slipList.length} PICKS SELECTED
      </MyText>
      <Pressable
        onPress={() => {
          // if (parseFloat(completeMultiplier) > 10) {
          //   ErrorToast("Total multiplier cannot exceed 10x.");
          // } else
          if (uniquePlayerIDs.size >= 2) {
            navigation.navigate(Route.SlipDetails, { type: "create" });
          } else {
            ErrorToast("Please select at least two different players.");
          }
        }}
      >
        <LinearGradient colors={Appcolors.pickGd} style={styles.btnGd}>
          {isSelectWagerLoading ? (
            <DotIndicator
              style={{ marginRight: wp("8%"), marginLeft: wp("3%") }}
              color={Appcolors.primary}
              size={6}
            />
          ) : (
            <MyText style={[Appstyles.BigTxt, { color: Appcolors.primary }]}>
              {completeMultiplier}x
            </MyText>
          )}
          <MyText style={[Appstyles.BigTxt]}>WAGER</MyText>
          <LinearGradient colors={Appcolors.bluebtngd} style={styles.arrowcont}>
            <MaterialIcons
              size={18}
              name={"arrow-forward"}
              color={Appcolors.black}
            />
          </LinearGradient>
        </LinearGradient>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: Appcolors.yellow,
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    padding: wp("1%"),
    ...Appstyles.flexDirectionRowSpaceBt,
    paddingHorizontal: wp("5%"),
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
  },

  btnGd: {
    ...Appstyles.flexDirectionRowSpaceBt,
    height: hp("5%"),
    padding: wp("1%"),
    paddingHorizontal: wp("5%"),
    borderRadius: 45,
    gap: wp("1%"),
  },
  arrowcont: {
    height: wp("6%"),
    width: wp("6%"),
    borderRadius: 100,
    borderWidth: wp("0.2%"),
    borderColor: Appcolors.primary,
    justifyContent: "center",
    alignItems: "center",
    marginLeft: wp("2%"),
  },
});
