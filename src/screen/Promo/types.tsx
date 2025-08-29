import React, { memo, useEffect, useRef } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import Appcolors from "@services/constants/colors";
import { LinearGradient } from "expo-linear-gradient";
import { hp, wp } from "@services/constants/dimension";
import { MyText } from "@component/common/text";
import { fonts } from "@services/constants/fontCustom";
import { Route } from "@navigation/screens";
import { ShareContent, ShareText } from "@services/utils/functions";
import { PlayerImage } from "@component/common/image";
import { PlayerText } from "@component/common/text/playerText";
import { AntDesign, Fontisto } from "@expo/vector-icons";

export const EarnUsType = memo((props: any) => {
  const { navigation, item } = props;
  const value = item?.promoCodeDiscount ?? "0";
  const code = item?.promoCode ?? "";

  return (
    <LinearGradient colors={Appcolors.bluebtngd} style={{ borderRadius: 10 }}>
      <View style={{ padding: wp("2%") }}>
        <MyText style={styles.getbTxt}>GET</MyText>
        <View style={{ zIndex: 1 }}>
          <MyText
            adjustsFontSizeToFit={true}
            numberOfLines={1}
            color={Appcolors.black}
            style={styles.getbTxt2}
          >
            ${value}
          </MyText>
          <MyText
            adjustsFontSizeToFit={true}
            numberOfLines={1}
            style={[styles.getbTxt2, styles.shadow]}
          >
            ${value}
          </MyText>
        </View>

        <MyText style={[styles.getbTxt3]}>On US!</MyText>
      </View>
      <LinearGradient
        colors={Appcolors.referGd}
        start={{ x: 0, y: 1 }}
        end={{ x: 1.5, y: 0 }}
      >
        <View style={{ padding: wp("2%"), alignItems: "center" }}>
          <MyText size={25}>
            USE PROMO CODE: <Text style={styles.promocode}>{code}</Text>
          </MyText>
        </View>
      </LinearGradient>

      <Pressable
        onPress={() => navigation.navigate(Route.Deposit, { promo: item })}
        style={styles.container}
      >
        <MyText
          size={25}
          color={Appcolors.yellowl}
          style={{ fontFamily: fonts.BoldItalic }}
        >
          TAP HERE TO APPLY CODE
        </MyText>
      </Pressable>
    </LinearGradient>
  );
});

export const ReferType = memo((props: any) => {
  const { item } = props;
  const value = item?.baseReferralBonus ?? "0";
  const code = item?.code ?? "";
  const shareText = ShareContent(value, code);

  return (
    <LinearGradient
      colors={Appcolors.referGd}
      start={{ x: 0, y: 1 }}
      end={{ x: 1, y: 0 }}
      style={{ borderRadius: 10 }}
    >
      <View style={{ padding: wp("2%") }}>
        <MyText style={styles.referTxt}>REFER A FRIEND</MyText>
        <MyText
          adjustsFontSizeToFit={true}
          numberOfLines={1}
          style={styles.referTxt2}
        >
          GET ${value}
        </MyText>
        <Pressable
          onPress={() => ShareText(shareText)}
          style={[styles.container, { borderColor: Appcolors.greenLight }]}
        >
          <MyText size={25}>
            REFERRAL CODE: <Text style={styles.promocode}>{code}</Text>
          </MyText>
        </Pressable>
      </View>
    </LinearGradient>
  );
});

export const LightenBet = memo((props: any) => {
  const { navigation, route } = props;
  const text1 = "LUKA DONCIC (pg) - DAL";
  const text2 = "DAL 98 VS BOS 89 - FINAL";
  const lable = "POINTS";
  const value = "0.5";

  return (
    <LinearGradient
      colors={Appcolors.yellowbtngd}
      start={{ x: 0, y: 1 }}
      end={{ x: 1, y: 0 }}
      style={{ borderRadius: 10 }}
    >
      <View style={{ padding: wp("0.3%") }}>
        <View style={styles.title}>
          <Fontisto name={"flash"} size={24} color={Appcolors.black} />
          <MyText style={styles.titleTxt}>LIGHTNING BET</MyText>
          <Fontisto name={"flash"} size={24} color={Appcolors.black} />
        </View>
        <LinearGradient
          colors={Appcolors.bgGd}
          start={{ x: 0, y: 1 }}
          end={{ x: 1, y: 0 }}
          style={styles.lighPlayer}
        >
          <View style={{ flexDirection: "row", gap: wp("4%") }}>
            <PlayerImage />
            <PlayerText
              text1={text1}
              text2={text2}
              maxWidth={wp("55%")}
              text2Color={Appcolors.primary}
            />
          </View>
          <View style={{ flexDirection: "row", gap: wp("4%") }}>
            <View style={styles.ligcont}>
              <MyText size={20}>{lable}</MyText>
              <MyText style={styles.ligValue}>{value}</MyText>
            </View>

            <View style={styles.ligArrow}>
              <AntDesign name={"arrowup"} size={54} color={Appcolors.white} />
            </View>
          </View>
        </LinearGradient>
      </View>
    </LinearGradient>
  );
});

const styles = StyleSheet.create({
  getbTxt: {
    color: Appcolors.blackLight,
    fontFamily: fonts.ExtraBoldItalic,
    fontSize: 64,
    marginTop: -wp("3%"),
  },
  getbTxt2: {
    fontFamily: fonts.ExtraBoldItalic,
    fontSize: 160,
    marginTop: -hp("6.5%"),
    marginLeft: wp("10.5%"),
  },
  shadow: {
    position: "absolute",
    left: -wp("1%"),
    bottom: wp("1%"),
  },
  getbTxt3: {
    color: Appcolors.blackLight,
    fontFamily: fonts.ExtraBoldItalic,
    fontSize: 64,
    textAlign: "right",
    marginTop: -hp("7%"),
  },
  promocode: {
    fontFamily: fonts.SemiBold,
    color: Appcolors.yellowl,
    textTransform: "none",
  },
  container: {
    height: hp("6%"),
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: wp("0.4%"),
    borderColor: Appcolors.yellowl,
    margin: wp("4%"),
  },
  referTxt: {
    color: Appcolors.greenLight,
    fontFamily: fonts.BoldItalic,
    fontSize: 40,
    textAlign: "center",
  },
  referTxt2: {
    fontFamily: fonts.ExtraBoldItalic,
    fontSize: 90,
    textAlign: "center",
    maxWidth: wp("80%"),
  },
  title: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "center",
    gap: wp("2%"),
    marginBottom: wp("1%"),
  },
  titleTxt: {
    fontSize: 24,
    color: Appcolors.black,
    fontFamily: fonts.ExtraBoldItalic,
  },
  lighPlayer: {
    borderBottomLeftRadius: 10,
    borderBottomRightRadius: 10,
    alignItems: "center",
    padding: wp("4%"),
    gap: wp("4%"),
  },
  ligcont: {
    borderWidth: wp("0.2%"),
    borderRadius: 50,
    alignItems: "center",
    borderColor: Appcolors.white,
    width: wp("40%"),
    height: wp("18%"),
    justifyContent: "center",
  },
  ligValue: {
    fontSize: 40,
    fontFamily: fonts.Bold,
    marginTop: -hp("1%"),
    color: Appcolors.yellowl,
  },
  ligArrow: {
    borderWidth: wp("0.2%"),
    borderRadius: 100,
    alignItems: "center",
    borderColor: Appcolors.white,
    width: wp("18%"),
    height: wp("18%"),
    paddingVertical: wp("1%"),
    alignSelf: "center",
    justifyContent: "center",
  },
});
