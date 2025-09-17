import React, { memo, useEffect, useMemo, useRef, useState } from "react";
import { Image, Pressable, StatusBar, View } from "react-native";
import colors from "@services/colors";
import { LinearGradient } from "expo-linear-gradient";
import { hp, wp } from "@services/dimension";
import fontSize from "@services/fontSize";
import { MyText, Text18 } from "@component/text";
import { Images } from "@services/images";
import { Appstyles } from "@services/stylesApp";
import Appcolors from "@services/colors";
import Tooltip from "react-native-walkthrough-tooltip";
import styles from "./style";
import { useSelector } from "react-redux";
import { getPicksList } from "@redux/picks";
import { checkExist } from "@services/functions";
import { Ionicons } from "@expo/vector-icons";
import { abbreviations, Utils } from "@services/utils";
import LottieView from "lottie-react-native";
import { Lotties } from "@services/lottiefile";

export const PlayerStats = memo((props: any) => {
  const { childItem, onPressLess, onPressMore, item, onBetPress } = props;
  const [fulllable, setFulllable] = useState(false);
  const [increDecre, setIncreDecre] = useState(false);
  const slipList = useSelector(getPicksList) || [];

  const lable_value_New = useMemo(() => {
    return childItem?.lable_value?.find((el: any) => el?.isMain);
  }, [childItem]);
  const multiplierOver_New = useMemo(() => {
    return childItem?.lable_value?.find((el: any) => el?.isMain)?.over
      ?.multiplier;
  }, [childItem]);
  const multiplierUnder_New = useMemo(() => {
    return childItem?.lable_value?.find((el: any) => el?.isMain)?.under
      ?.multiplier;
  }, [childItem]);

  const lable_name = childItem?.lable_name;
  const market_name = childItem?.market_name;
  //const lable_value = childItem?.lable_value;
  const lable_value = lable_value_New?.points;
  const abbreviation = abbreviations?.[market_name]
    ? abbreviations?.[market_name]
    : market_name?.length < 11
    ? market_name
    : `${market_name.substring(0, 10)}`;

  const selectValue = useMemo(() => {
    return slipList.find((el: any) => checkExist(el, item, childItem));
  }, [slipList, item, childItem]);

  const points = useMemo(() => {
    return selectValue?.updated_value ?? lable_value;
  }, [selectValue, lable_value]);

  const multiplierOver = useMemo(() => {
    return selectValue?.updated_over?.multiplier ?? multiplierOver_New;
  }, [selectValue, multiplierOver_New]);
  const multiplierUnder = useMemo(() => {
    return selectValue?.updated_under?.multiplier ?? multiplierUnder_New;
  }, [selectValue, multiplierUnder_New]);

  const check = parseFloat(points) - parseFloat(lable_value ?? "0");

  const gdcolor = useMemo(() => {
    if (check === 0) return colors.transparentgd;
    if (
      (selectValue?.type === "less" && check < 0) ||
      (selectValue?.type === "more" && check > 0)
    ) {
      return colors.greenbtngd;
    }
    return colors.redGd;
  }, [check, selectValue?.type]);

  const gdBrdrColor = useMemo(() => {
    switch (gdcolor) {
      case colors.transparentgd:
        return colors.white;
      case colors.greenbtngd:
        return colors.green;
      case colors.redGd:
        return colors.red;
      default:
        return colors.white;
    }
  }, [gdcolor]);

  const getIconGdColor = (type: "less" | "more") => {
    if (selectValue?.type === type) {
      const isNeutral = check === 0;
      const isLessType = type === "less";
      const comparison = check * (isLessType ? -1 : 1);
      if (isNeutral) return colors.yellowgd;
      return comparison > 0 ? colors.greenbtngd : colors.redGd;
    }
    return colors.transparentgd;
  };

  const borderLessColor = useMemo(() => {
    const iconColor = getIconGdColor("less");
    return iconColor === colors.greenbtngd
      ? colors.green
      : iconColor === colors.redGd
      ? colors.red
      : iconColor === colors.yellowgd
      ? colors.yellow
      : colors.white;
  }, [getIconGdColor("less")]);

  const borderMoreColor = useMemo(() => {
    const iconColor = getIconGdColor("more");
    return iconColor === colors.greenbtngd
      ? colors.green
      : iconColor === colors.redGd
      ? colors.red
      : iconColor === colors.yellowgd
      ? colors.yellow
      : colors.white;
  }, [getIconGdColor("more")]);

  const borderColor = useMemo(() => {
    if (selectValue) {
      return selectValue.type === "less"
        ? borderLessColor
        : selectValue.type === "more"
        ? borderMoreColor
        : colors.yellow;
    }
    return "transparent";
  }, [selectValue, borderLessColor, borderMoreColor]);

  const placeBet = useMemo(() => {
    return slipList.some(
      (el: any) =>
        el?._id == item?._id && el?.matchDateTime == item?.matchDateTime
    );
  }, [slipList, item]);

  const checkStat = useMemo(() => {
    return slipList.some(
      (el: any) =>
        el?._id == item?._id &&
        el.lable_name == lable_name &&
        el?.matchDateTime == item?.matchDateTime
    );
  }, [slipList, item, lable_name]);

  const ButtonDisable = (type: any) => {
    const DisBtn = placeBet ? (checkStat ? false : true) : false;
    switch (type) {
      case "less":
        return !childItem?.isDecrease ? true : DisBtn;
      case "more":
        return !childItem?.isIncrease ? true : DisBtn;
      default:
        return false;
    }
  };

  return (
    <LinearGradient
      colors={colors.statcardgd}
      style={[styles.playrstatgd, { borderColor }]}
    >
      <View
        style={{ gap: wp("1%"), opacity: !placeBet ? 1 : checkStat ? 1 : 0.5 }}
      >
        <Tooltip
          topAdjustment={Utils.isAndroid ? -(StatusBar.currentHeight || 0) : 0}
          isVisible={fulllable}
          content={<MyText color={Appcolors.black}>{lable_name}</MyText>}
          placement="top"
          onClose={() => setFulllable(false)}
        >
          <MyText
            onPress={() => setFulllable(true)}
            numberOfLines={1}
            style={styles.playerstatlabl}
          >
            {abbreviation}
          </MyText>
        </Tooltip>

        <Tooltip
          topAdjustment={Utils.isAndroid ? -(StatusBar.currentHeight || 0) : 0}
          isVisible={increDecre}
          content={
            <View style={Appstyles.flexDirectionRowSpaceBt}>
              <Ionicons
                onPress={onPressLess ? () => onPressLess(childItem) : undefined}
                name="caret-down"
                size={18}
                color={Appcolors.white}
              />
              <Text18 numberOfLines={1} style={styles.points}>
                {points}
              </Text18>
              <Ionicons
                onPress={onPressMore ? () => onPressMore(childItem) : undefined}
                name="caret-up"
                size={18}
                color={Appcolors.white}
              />
            </View>
          }
          placement="top"
          onClose={() => setIncreDecre(false)}
          parentWrapperStyle={{ borderRadius: 50 }}
          contentStyle={[styles.tooltip]}
        >
          <LinearGradient
            colors={gdcolor}
            style={[
              { ...styles.playerstat, borderColor: gdBrdrColor },
              (increDecre || !selectValue) && { alignItems: "center" },
            ]}
          >
            <Pressable
              onPress={
                selectValue && selectValue?.lable_value.length > 1
                  ? () => setIncreDecre(true)
                  : undefined
              }
              style={{ flexDirection: "row", justifyContent: "space-between" }}
            >
              {selectValue && !increDecre && (
                <View style={{ height: hp("2.5%"), marginTop: wp("0.2%") }}>
                  <Ionicons
                    name="caret-up"
                    size={12}
                    opacity={selectValue?.lable_value.length > 1 ? 1 : 0.5}
                    color={
                      gdcolor === colors.transparentgd
                        ? colors.white
                        : colors.black
                    }
                  />
                  <View style={{ marginTop: -wp("0.8%") }} />
                  <Ionicons
                    name="caret-down"
                    size={12}
                    opacity={selectValue?.lable_value.length > 1 ? 1 : 0.5}
                    color={
                      gdcolor === colors.transparentgd
                        ? colors.white
                        : colors.black
                    }
                  />
                </View>
              )}
              <Text18
                color={
                  gdcolor === colors.transparentgd
                    ? colors.primary
                    : colors.black
                }
                size={fontSize.medium}
                numberOfLines={1}
                style={styles.points}
              >
                {points}
              </Text18>
            </Pressable>
          </LinearGradient>
        </Tooltip>
      </View>

      <View style={Appstyles.flexDirectionRowSpaceBt}>
        <View
          style={{
            gap: wp("0.2%"),
            opacity: !placeBet ? 1 : checkStat ? 1 : 0.5,
          }}
        >
          <Pressable
            disabled={ButtonDisable("more")}
            onPress={
              onBetPress ? () => onBetPress(childItem, "more") : undefined
            }
            style={styles.arrowcont}
          >
            <LinearGradient
              colors={getIconGdColor("more")}
              style={[
                styles.arrowcont,
                {
                  borderColor: borderMoreColor,
                  opacity: !childItem?.isIncrease
                    ? 0.5
                    : placeBet && borderMoreColor == colors.white
                    ? 0.5
                    : 1,
                },
              ]}
            >
              {borderMoreColor !== colors.red ? (
                <Image
                  source={Images.arrowbottom}
                  style={{
                    height: wp("6%"),
                    width: wp("6%"),
                    tintColor:
                      selectValue?.type === "more"
                        ? colors.black
                        : colors.white,
                    transform: [{ rotate: "180deg" }],
                  }}
                />
              ) : (
                <LottieView
                  autoPlay
                  style={styles.fire}
                  source={Lotties.fire}
                />
              )}
            </LinearGradient>
          </Pressable>
          <Text18
            color={colors.white}
            size={fontSize.xsmall}
            numberOfLines={1}
            style={{ maxWidth: wp("16%"), textAlign: "center" }}
          >
            {parseFloat(multiplierOver).toFixed(2)}
            <Text18 color={colors.white} size={fontSize.xxxsmall}>
              x
            </Text18>
          </Text18>
        </View>
        <View
          style={{
            gap: wp("0.2%"),
            opacity: !placeBet ? 1 : checkStat ? 1 : 0.5,
          }}
        >
          <Pressable
            disabled={ButtonDisable("less")}
            onPress={
              onBetPress ? () => onBetPress(childItem, "less") : undefined
            }
          >
            <LinearGradient
              colors={getIconGdColor("less")}
              style={[
                styles.arrowcont,
                {
                  borderColor: borderLessColor,
                  opacity: !childItem?.isDecrease
                    ? 0.5
                    : placeBet && borderLessColor == colors.white
                    ? 0.5
                    : 1,
                },
              ]}
            >
              {borderLessColor !== colors.red ? (
                <Image
                  source={Images.arrowbottom}
                  style={{
                    height: wp("6%"),
                    width: wp("6%"),
                    tintColor:
                      selectValue?.type === "less"
                        ? colors.black
                        : colors.white,
                  }}
                />
              ) : (
                <LottieView
                  autoPlay
                  style={styles.fire}
                  source={Lotties.fire}
                />
              )}
            </LinearGradient>
          </Pressable>
          <Text18
            color={colors.white}
            size={fontSize.xsmall}
            numberOfLines={1}
            style={{ maxWidth: wp("16%"), textAlign: "center" }}
          >
            {parseFloat(multiplierUnder).toFixed(2)}
            <Text18 color={colors.white} size={fontSize.xxxsmall}>
              x
            </Text18>
          </Text18>
        </View>
      </View>
    </LinearGradient>
  );
});
