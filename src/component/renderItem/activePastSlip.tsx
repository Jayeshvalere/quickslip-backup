import React, { memo, useMemo, useState, useEffect } from "react";
import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { MaterialIcons } from "@expo/vector-icons";
import colors from "@services/colors";
import { hp, wp } from "@services/dimension";
import { CardLayout } from "@component/layout/card";
import { PlayerText } from "@component/text/playerText";
import { PlayerImage } from "@component/image";
import { CircleProgress } from "@component/circularProgress";
import { Appstyles } from "@services/stylesApp";
import { MyText } from "@component/text";
import { fonts } from "@services/fontCustom";
import { Route } from "@navigation/screens";
import moment from "moment-timezone";
import { SLIP_RESULT, MATCH_STATUS, PLAYER_RESULT } from "@services/utils";
import { abbreviations, Utils } from "@services/utils";
import { useDispatch } from "react-redux";
import {
  setEditPickValue,
  setPicksList,
  setWagerItemsList,
} from "@redux/picks";

interface txtType {
  text: string;
  value: number;
  lable_name: string;
  market_name: string;
}

const ArrowButton = memo((props: txtType) => {
  const { text, value, lable_name, market_name } = props;
  const abbreviation = abbreviations?.[market_name]
  ? abbreviations?.[market_name]
  : market_name?.length < 11
  ? market_name
  : `${market_name.substring(0, 10)}`;
  return (
    <View style={istyle.btnBg}>
      <LinearGradient colors={colors.yellowgd} style={istyle.arrowcont}>
        <MaterialIcons
          size={Utils.isIOS ? 18 : 16}
          name={text === "More" ? "arrow-upward" : "arrow-downward"}
          color={colors.black}
        />
      </LinearGradient>
      <MyText color={colors.yellow} style={istyle.boldText}>
        {text}
      </MyText>
      <MyText
        numberOfLines={1}
        color={colors.primary}
        style={[istyle.boldText, { maxWidth: wp("12%") }]}
      >
        {value}
      </MyText>
      <MyText style={istyle.pointsText}>{abbreviation}</MyText>
    </View>
  );
});

const PlayerList = memo((props: any) => {
  const { childData, isActive } = props;
  const { index, item } = childData;
  const resultStatus = item?.resultStatus;
  const matchStatus = item?.matchStatus;

  const inProgress = resultStatus === PLAYER_RESULT[3];
  const isWon = resultStatus === PLAYER_RESULT[1];
  const isLoss = resultStatus === PLAYER_RESULT[0];

  const isMatchCancelled = matchStatus === MATCH_STATUS[0];
  const isMatchDelay = matchStatus === MATCH_STATUS[1];

  const borderColor = useMemo(() => {
    return isWon ? colors.green : isLoss ? colors.red : colors.grayBorder;
  }, [isWon, isLoss]);

  const color = useMemo(() => {
    if (inProgress) return colors.white;
    if (isWon) return colors.green;
    if (isLoss) return colors.red;
    return colors.transparentgd[0];
  }, [inProgress, isWon, isLoss]);

  const name = item?.playerName || "-";
  const image = item?.profileImage;
  const role = item?.playerRole || "";
  const teamSName = item?.teamShortName || item?.teamName || "";
  const opponentTeamSName =
    item?.opponentTeamShortName || item?.opponentTeamName || "";
  const startsAt = item?.matchDateTime || "";
  const updated_value = item?.updated_value || "";
  // const lable_value = item?.lable_value || "";
  const lable_value = item?.isLiveScoring;
  const lable_name = item?.lable_name || "";
  const market_name = item?.market_name || "";
  const isLess = item?.type === "less";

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
    <CardLayout LGcolor={colors.slipcardgd} mainStyle={{ borderColor }}>
      <View style={Appstyles.flexDirectionRowSpaceBt}>
        <View style={{ gap: wp("2%") }}>
          <View style={istyle.row}>
            <PlayerImage image={image} />
            <PlayerText
              text1={text1}
              text2={text2}
              maxWidth={wp("45%")}
              text2Color={colors.primary}
            />
          </View>
          {isMatchCancelled || isMatchDelay ? (
            <MyText color={isMatchCancelled ? colors.red : colors.yellowl}>
              {isMatchCancelled ? "Cancelled" : "Delayed"}
            </MyText>
          ) : null}

          <ArrowButton
            text={isLess ? "Less" : "More"}
            value={updated_value}
            lable_name={lable_name}
            market_name={market_name}
          />
        </View>

        <CircleProgress
          total={updated_value}
          value={lable_value}
          color={color}
        />
      </View>
    </CardLayout>
  );
});

export const ActivePastItem = (props: any) => {
  const { item, index, isActive, navigation } = props;
  const dispatch = useDispatch();

  const slipData = item?.slipData || [];
  const slipResultStatus = item?.slipResultStatus || "";
  const isSlipWon = item?.slipResultStatus === SLIP_RESULT[1];
  // const isSlipEditable = [true, "true"].includes(item?.isSlipEditable);

  const borderColor = useMemo(() => {
    // if (isSlipEditable) return colors.grayBorder;
    return isSlipWon ? colors.green : colors.white;
    // }, [isSlipEditable, isSlipWon]);
  }, [isSlipWon]);

  const winAmount = item?.winAmount || "";
  const entryAmount = item?.entryAmount || "";
  const numberOfPlayer = item?.numberOfPlayer || "";
  const wagerValue = item?.wagerValue || "";
  const totalPayout = item?.totalPayout || "";
  // const safePlayPayout = item?.safe_play_payout || "";
  // const safePlayMaxPlayer = item?.safe_play_max_number_of_player || "";

  const typeSafe = item?.playingType === "safe_play";
  const dateTime = moment(item?.createdAt).format("M/D/YYYY -  hh:mmA");

  const fullPlayText = `${numberOfPlayer}/${numberOfPlayer} PAYOUT - $${totalPayout}`;
  // const safePlayText1 = `${numberOfPlayer}/${numberOfPlayer} PAYOUT - $${safePlayPayout}`;
  // const safePlayText2 = `${safePlayMaxPlayer}/${numberOfPlayer} PAYOUT - $${totalPayout}`;

  // const resultTxt = useMemo(() => {
  //   if (!slipResultStatus) return typeSafe ? safePlayText1 : fullPlayText;
  //   const outcome = isSlipWon ? "win" : "loss";
  //   return `${outcome} - $${isSlipWon ? winAmount : entryAmount}`;
  // }, [slipResultStatus, isSlipWon, winAmount, entryAmount]);

  const resultTxt = useMemo(() => {
    if (!slipResultStatus) {
      if (typeSafe) {
        // return mapped elements for safe play
        return (
          <View style={{ alignItems: "center" }}>
            {item?.safeFullPlayArray?.map((safeItem: any, idx: number) => {
              const correct = safeItem?.label?.split(" ")[0];
              return (
                <MyText
                  key={idx}
                  size={20}
                  color={colors.white}
                  style={istyle.boldText}
                >
                  {`${correct}/${numberOfPlayer} PAYOUT - $${safeItem?.payout}`}
                </MyText>
              );
            })}
          </View>
        );
      } else {
        // return simple text for full play
        return (
          <MyText size={20} color={colors.white} style={istyle.boldText}>
            {fullPlayText}
          </MyText>
        );
      }
    }
    // for resolved slip (win/loss)
    const outcome = isSlipWon ? "win" : "loss";
    return (
      <MyText
        size={20}
        color={slipResultStatus === "loss" ? colors.grayTxt : colors.white}
        style={istyle.boldText}
      >
        {`${outcome} - $${isSlipWon ? winAmount : entryAmount}`}
      </MyText>
    );
  }, [
    slipResultStatus,
    isSlipWon,
    winAmount,
    entryAmount,
    typeSafe,
    item?.safeFullPlayArray,
  ]);

  const onPress = () => {
    // if (isSlipEditable) {
    //   let { slipData, ...restData } = item || {};
    //   dispatch(setPicksList(slipData));
    //   dispatch(setWagerItemsList(slipData));
    //   dispatch(setEditPickValue(restData));
    //   navigation.navigate(Route.SlipDetails, { data: item, type: "edit" });
    // }
  };

  return (
    <Pressable onPress={onPress} style={[istyle.playercont, { borderColor }]}>
      <View style={istyle.textcont}>
        <MyText size={20} style={istyle.boldText}>
          ${entryAmount} - {numberOfPlayer} PICK -{" "}
          <Text style={{ color: isActive ? colors.primary : colors.green }}>
            {/* {typeSafe ? "" : wagerValue} {typeSafe ? "SAFE PLAY" : "FULL PLAY"} */}
            {typeSafe ? "SAFE PLAY" : "FULL PLAY"}
          </Text>
        </MyText>
        <MyText size={16}>{dateTime}</MyText>
      </View>

      <FlatList
        data={slipData}
        scrollEnabled={false}
        keyExtractor={(_, index) => index.toString()}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={istyle.flatListContent}
        style={istyle.flatList}
        renderItem={(dta: any) => (
          <PlayerList
            childData={{ item: dta?.item, index: dta?.index }}
            isActive={isActive}
          />
        )}
      />

      <View style={istyle.textcontb}>
        {/* <MyText
          size={20}
          color={slipResultStatus === "loss" ? colors.grayTxt : colors.white}
          style={istyle.boldText}
        >
          {resultTxt}
        </MyText> */}

        {/* {typeSafe && isActive ? (
          <MyText size={20} style={istyle.boldText}>
            {safePlayText2}
          </MyText>
        ) : null} */}
        {resultTxt}
      </View>
    </Pressable>
  );
};

const istyle = StyleSheet.create({
  playercont: {
    marginTop: hp("1%"),
    paddingVertical: hp("1%"),
    borderTopWidth: wp("0.3%"),
    borderBottomWidth: wp("0.3%"),
  },
  textcont: {
    ...Appstyles.flexDirectionRowSpaceBt,
    marginHorizontal: wp("4%"),
  },
  textcontb: {
    marginTop: hp("1%"),
    alignItems: "center",
    flexDirection: "row",
    alignSelf: "center",
    gap: wp("6%"),
  },
  btnBg: {
    backgroundColor: colors.graySlipBtn,
    height: hp("4%"),
    maxWidth: wp("55%"),
    borderRadius: 5,
    flexDirection: "row",
    alignItems: "center",
    gap: wp("2%"),
    paddingHorizontal: wp("2%"),
    alignSelf: "flex-start",
  },
  arrowcont: {
    height: wp("5%"),
    width: wp("5%"),
    borderRadius: 100,
    borderWidth: wp("0.2%"),
    borderColor: colors.yellow,
    justifyContent: "center",
    alignItems: "center",
  },
  boldText: {
    fontFamily: fonts.SemiBold,
  },
  pointsText: {
    fontFamily: fonts.SemiBold,
    maxWidth: wp("25%"),
  },
  row: {
    flexDirection: "row",
    gap: wp("4%"),
  },
  flatListContent: {
    paddingLeft: wp("5%"),
  },
  flatList: {
    marginHorizontal: -wp("1%"),
  },
});
