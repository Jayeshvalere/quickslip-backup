import React, { memo, useMemo } from "react";
import { FlatList, Pressable, View } from "react-native";
import colors from "@services/colors";
import { LinearGradient } from "expo-linear-gradient";
import { hp, wp } from "@services/dimension";
import { Text18 } from "@component/text";
import moment from "moment-timezone";
import styles from "./style";
import { CardLayout } from "@component/layout/card";
import { PlayerText } from "@component/text/playerText";
import { PlayerImage } from "@component/image";
import { PlayerStats } from "./playerStat";
import { useSelector } from "react-redux";
import { getPicksList } from "@redux/picks";
import { BASE_URL } from "@services/apiList";

export const LeagueItem = memo((props: any) => {
  const { item, index, isFocus, icon } = props;

  return (
    <Pressable {...props} style={styles.matchcont}>
      <LinearGradient
        colors={
          icon
            ? colors.whitebtngd
            : isFocus
            ? colors.bluebtngd
            : colors.lobbycardgd
        }
        style={[styles.matchBtn]}
      >
        {icon ? (
          icon
        ) : (
          <Text18 color={isFocus ? colors.black : colors.white}>{item}</Text18>
        )}
      </LinearGradient>
    </Pressable>
  );
});

export const PlayerItem = memo((props: any) => {
  const { item, index } = props;
  const slipList = useSelector(getPicksList) || [];
  const name = item?.playerName || "-";
  // const image = BASE_URL + item?.profileImage;
  const image = item?.profileImage;
  const role = item?.playerRole || "";
  const teamSName = item?.teamShortName || item?.teamName || "";
  const opponentTeamSName =
    item?.opponentTeamShortName || item?.opponentTeamName || "";
  const startsAt = item?.matchDateTime || "";
  const playerStat = item?.stat || [];

  const isPicked = useMemo(() => {
    return slipList.find(
      (el: any) =>
        el?._id == item?._id && el?.matchDateTime == item?.matchDateTime
    );
  }, [slipList, item]);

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

  const StatData = useMemo(() => {
    return playerStat.filter((el: any) => el?.isVisible);
  }, [playerStat]);

  return (
    <>
      {StatData.length > 0 ? (
        <CardLayout
          mainStyle={{
            borderColor: isPicked ? colors.yellow : colors.grayBorder,
            marginTop: index === 0 ? 0 : hp("1%"),
          }}
        >
          <View style={{ flexDirection: "row", gap: wp("4%") }}>
            <PlayerImage {...props} image={image} />
            <PlayerText text1={text1} text2={text2} />
          </View>
          <FlatList
            data={StatData}
            horizontal={true}
            overScrollMode="never"
            keyExtractor={(item: any, index: number) => item + index}
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingLeft: wp("5%") }}
            style={{ marginTop: hp("1%"), marginHorizontal: -wp("5%") }}
            renderItem={({ item, index }: any) => {
              return (
                <View key={index}>
                  <PlayerStats childItem={item} childIndex={index} {...props} />
                </View>
              );
            }}
          />
        </CardLayout>
      ) : null}
    </>
  );
});
