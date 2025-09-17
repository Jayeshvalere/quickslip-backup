import React, { memo, useMemo, useRef, useState } from "react";
import { Image, Pressable, StatusBar, View } from "react-native";
import colors from "@services/colors";
import { hp, wp } from "@services/dimension";
import { MyText, Text18 } from "@component/text";
import moment from "moment-timezone";
import styles from "./style";
import { CardLayout } from "@component/layout/card";
import { PlayerText } from "@component/text/playerText";
import { PlayerImage } from "@component/image";
import { Appstyles } from "@services/stylesApp";
import { EvilIcons, Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { Images } from "@services/images";
import Tooltip from "react-native-walkthrough-tooltip";
import { abbreviations, Utils } from "@services/utils";

export const SlipPickItem = memo((props: any) => {
  const { item, index, onRemove, onLessMore, onBet } = props;
  const [increDecre, setIncreDecre] = useState(false);
  const name = item?.playerName || "-";
  const image = item?.profileImage;
  const role = item?.playerRole || "";
  const teamSName = item?.teamShortName || item?.teamName || "";
  const opponentTeamSName =
    item?.opponentTeamShortName || item?.opponentTeamName || "";
  const startsAt = item?.matchDateTime || "";
  const value = item?.updated_value || "";
  const lable_name = item?.lable_name || "";
  const market_name = item?.market_name || "";
  const isLess = item?.type === "less";

  const abbreviation = abbreviations?.[market_name]
    ? abbreviations?.[market_name]
    : market_name?.length < 11
    ? market_name
    : `${market_name.substring(0, 10)}`;

  const getTimeZonWithFormate = useMemo(() => {
    let timezone = moment.tz.guess();
    let utcMoment = moment(startsAt);
    let istMoment = utcMoment.tz(timezone);
    return istMoment.format("MMM DD hh:mmA z");
  }, [startsAt]);

  const text1 = `${name || "-"}${role ? " (" + role + ")" : ""} - ${
    teamSName || "-"
  }`;
  const text2 = `VS. ${opponentTeamSName || "-"} - ${getTimeZonWithFormate}`;

  return (
    <CardLayout
      style={{ paddingRight: wp("3%") }}
      mainStyle={{ marginTop: index == 0 ? 0 : hp("1%") }}
    >
      <View style={{ flexDirection: "row", gap: wp("4%") }}>
        <PlayerImage image={image} {...props} />
        <View style={styles.slipflex}>
          <PlayerText text1={text1} text2={text2} maxWidth={wp("70%")} />
          <Pressable onPress={onRemove} style={styles.closeIcon}>
            <EvilIcons name="close" color={colors.white} size={16} />
          </Pressable>
        </View>
      </View>
      <View style={Appstyles.flexDirectionRowSpaceBt}>
        <View style={{ flexDirection: "row", gap: wp("2%") }}>
          <Tooltip
            topAdjustment={
              Utils.isAndroid ? -(StatusBar.currentHeight || 0) : 0
            }
            isVisible={increDecre}
            content={
              <View style={Appstyles.flexDirectionRowSpaceBt}>
                <Ionicons
                  onPress={onLessMore ? () => onLessMore("less") : undefined}
                  name="caret-down"
                  size={18}
                  color={colors.white}
                />
                <Text18 numberOfLines={1} style={styles.points}>
                  {value}
                </Text18>
                <Ionicons
                  onPress={onLessMore ? () => onLessMore("more") : undefined}
                  name="caret-up"
                  size={18}
                  color={colors.white}
                />
              </View>
            }
            placement="top"
            onClose={() => setIncreDecre(false)}
            parentWrapperStyle={{ borderRadius: 50 }}
            contentStyle={[styles.tooltip]}
            showChildInTooltip={false}
          >
            <MyText
              numberOfLines={1}
              onPress={() => setIncreDecre(true)}
              color={colors.primary}
              style={[Appstyles.BigSTxt, { maxWidth: wp("12%") }]}
            >
              {value}
            </MyText>
          </Tooltip>
          <MyText style={[Appstyles.BigSTxt, { maxWidth: wp("28%") }]}>
            {abbreviation}
          </MyText>
        </View>
        <View style={styles.lessmore}>
          <Pressable
            disabled={!item?.isDecrease}
            onPress={onBet ? () => onBet("less") : undefined}
            style={styles.lesmorflex}
          >
            <LinearGradient
              colors={isLess ? colors.yellowgd : colors.transparentgd}
              style={[
                styles.slparrowcont,
                { borderColor: isLess ? colors.yellow : colors.graydisable },
              ]}
            >
              <Image
                source={Images.arrowbottom}
                style={{
                  height: wp("7%"),
                  width: wp("7%"),
                  tintColor: isLess ? colors.black : colors.graydisable,
                }}
              />
            </LinearGradient>
            <MyText
              color={isLess ? colors.yellow : colors.graydisable}
              style={[Appstyles.BigSTxt]}
            >
              Less
            </MyText>
          </Pressable>

          <Pressable
            disabled={!item?.isIncrease}
            onPress={onBet ? () => onBet("more") : undefined}
            style={styles.lesmorflex}
          >
            <LinearGradient
              colors={isLess ? colors.transparentgd : colors.yellowgd}
              style={[
                styles.slparrowcont,
                { borderColor: isLess ? colors.graydisable : colors.yellow },
              ]}
            >
              <Image
                source={Images.arrowbottom}
                style={{
                  height: wp("7%"),
                  width: wp("7%"),
                  tintColor: isLess ? colors.graydisable : colors.black,
                  transform: [{ rotate: "180deg" }],
                }}
              />
            </LinearGradient>

            <MyText
              color={isLess ? colors.graydisable : colors.yellow}
              style={[Appstyles.BigSTxt]}
            >
              More
            </MyText>
          </Pressable>
        </View>
      </View>
    </CardLayout>
  );
});
