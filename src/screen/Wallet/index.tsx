import React, { useCallback, useEffect, useRef } from "react";
import { FlatList, StyleSheet, Text, View } from "react-native";
import { Layout } from "@component/common/layout";
import Appcolors from "@services/constants/colors";
import { hp, wp } from "@services/constants/dimension";
import { MyText } from "@component/common/text";
import { fonts } from "@services/constants/fontCustom";
import { Appstyles } from "@services/constants/stylesApp";
import { MyButton } from "@component/common/button";
import WalletHistory from "./history";
import { Route } from "@navigation/screens";
import { useWalletHistoryQuery } from "@api/transaction";
import { useDispatch, useSelector } from "react-redux";
import { getUser, setUser } from "@redux/slices/authSlice";
import { BarIndicator } from "react-native-indicators";
import { useFocusEffect } from "@react-navigation/native";
import { Functions } from "@services/utils/functions";

const data = [
  {
    type: "DEPOSIT",
    date: "2024-09-12",
    amount: 40.0,
  },
  {
    type: "DEPOSIT",
    date: "2024-09-12",
    amount: 40.0,
  },
  {
    type: "WITHDRAWAL",
    date: "2024-09-20",
    amount: 40.0,
  },
  {
    type: "DEPOSIT",
    date: "2024-09-12",
    amount: 40.0,
  },
  {
    type: "WITHDRAWAL",
    date: "2024-09-20",
    amount: 40.0,
  },
  {
    type: "DEPOSIT",
    date: "2024-09-12",
    amount: 40.0,
  },
  {
    type: "DEPOSIT",
    date: "2024-09-12",
    amount: 40.0,
  },
  {
    type: "DEPOSIT",
    date: "2024-09-12",
    amount: 40.0,
  },
  {
    type: "DEPOSIT",
    date: "2024-09-12",
    amount: 40.0,
  },
  {
    type: "DEPOSIT",
    date: "2024-09-12",
    amount: 40.0,
  },
  {
    type: "WITHDRAWAL",
    date: "2024-09-20",
    amount: 40.0,
  },
  {
    type: "DEPOSIT",
    date: "2024-09-12",
    amount: 40.0,
  },
  {
    type: "DEPOSIT",
    date: "2024-09-12",
    amount: 40.0,
  },
  {
    type: "DEPOSIT",
    date: "2024-09-12",
    amount: 40.0,
  },
  {
    type: "DEPOSIT",
    date: "2024-09-12",
    amount: 40.0,
  },
  {
    type: "WITHDRAWAL",
    date: "2024-09-20",
    amount: 40.0,
  },
  {
    type: "DEPOSIT",
    date: "2024-09-12",
    amount: 40.0,
  },
  {
    type: "DEPOSIT",
    date: "2024-09-12",
    amount: 40.0,
  },
];

const WalletScreen = (props: any) => {
  const { navigation, route } = props;
  const user = useSelector(getUser);
  const dispatch = useDispatch();

  const { refetch, data, isFetching } = useWalletHistoryQuery(user?._id);
  useFocusEffect(
    useCallback(() => {
      refetch().then(async (res: any) => {
        if (res?.data) {
          await Functions._setUserData({
            ...user,
            wallet: res?.data?.data?.wallet,
            promoBalance: res?.data?.data?.promoFunds,
          });

          dispatch(
            setUser({
              ...user,
              wallet: res?.data?.data?.wallet,
              promoBalance: res?.data?.data?.promoFunds,
            })
          );
        }
      });
    }, [])
  );

  return (
    <Layout {...props}>
      <View style={styles.container}>
        <MyText style={styles.Htxt}>WALLET DETAILS</MyText>

        <View style={{ marginVertical: hp("2%"), gap: hp("1%") }}>
          <View style={Appstyles.flexDirectionRowSpaceBt}>
            <MyText size={24} style={{ fontFamily: fonts.Medium }}>
              AVAILABLE FUNDS
            </MyText>
            <MyText
              size={24}
              numberOfLines={1}
              style={{ fontFamily: fonts.Medium, maxWidth: wp("35%") }}
            >
              ${parseFloat(data?.data?.wallet ?? "0").toFixed(2)}
            </MyText>
          </View>
          <View style={Appstyles.flexDirectionRowSpaceBt}>
            <MyText style={styles.yellowTxt}>PROMO FUNDS</MyText>
            <MyText style={styles.yellowTxt}>
              ${parseFloat(data?.data?.promoFunds ?? "0").toFixed(2)}
            </MyText>
          </View>
        </View>

        <MyButton
          onPress={() => navigation.navigate(Route.Withdraw)}
          LGColor={Appcolors.greenbtngd}
          name={"MAKE WITHDRAW"}
        />

        <View style={Appstyles.line} />

        <WalletHistory
          data={data?.data?.transactionHistory || []}
          ListHeaderComponent={
            <MyText style={[styles.Htxt, { marginBottom: hp("0.5%") }]}>
              WALLET HISTORY
            </MyText>
          }
          ListEmptyComponent={
            isFetching ? (
              <View style={{ marginTop: hp("15%") }}>
                <BarIndicator size={30} color={Appcolors.primary} />
              </View>
            ) : (
              <MyText style={{ marginTop: hp("15%"), textAlign: "center" }}>
                No data found.
              </MyText>
            )
          }
        />
      </View>
    </Layout>
  );
};

export default WalletScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Appcolors.bgGd[1],
    paddingHorizontal: wp("10%"),
    paddingTop: hp("1.5%"),
  },
  Htxt: {
    fontFamily: fonts.Medium,
    fontSize: 32,
    textAlign: "center",
  },
  yellowTxt: {
    fontFamily: fonts.Medium,
    color: Appcolors.yellowl,
    fontSize: 24,
  },
});
