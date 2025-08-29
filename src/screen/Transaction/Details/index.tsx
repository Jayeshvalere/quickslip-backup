import React, { useState, useCallback } from "react";
import { Pressable, StyleSheet, Text, View, Linking } from "react-native";
import { Layout } from "@component/common/layout";
import Appcolors from "@services/constants/colors";
import { LinearGradient } from "expo-linear-gradient";
import { hp, wp } from "@services/constants/dimension";
import { MyText } from "@component/common/text";
import { fonts } from "@services/constants/fontCustom";
import { Appstyles } from "@services/constants/stylesApp";
import { PlayerText } from "@component/common/text/playerText";
import { useFocusEffect } from "@react-navigation/native";
import { QSLoader } from "@component/common/loader";
import { useTransactionDetailsQuery } from "@api/transaction";
import moment from "moment-timezone";
import * as Clipboard from "expo-clipboard";
import { SuccessToast } from "@component/common/toast";
import { Feather } from "@expo/vector-icons";
import { downloadFile } from "@services/utils/download";

const TransactionDetailScreen = (props: any) => {
  const { navigation, route } = props;
  const id = route.params?.id;
  const { refetch, isFetching, error } = useTransactionDetailsQuery(id);
  const [transaction, setTransaction] = useState<any>({});

  const RefetchData = useCallback(() => {
    setTransaction({});
    refetch().then(async (res) => setTransaction(res?.data?.data || {}));
  }, []);
  useFocusEffect(RefetchData);

  const copyToClipboard = async (text: any) => {
    if (text) {
      await Clipboard.setStringAsync(text);
      SuccessToast("Copy to clipboard");
    }
  };

  return (
    <Layout {...props} label={"Transaction Details"}>
      {Object.keys(transaction).length < 1 ? (
        <QSLoader
          RStyle={{ alignSelf: "center", flex: 1, justifyContent: "center" }}
          isLoading={isFetching}
          message={"No Details Found"}
        />
      ) : (
        <LinearGradient
          colors={Appcolors.referGd}
          start={{ x: 0, y: 1.5 }}
          end={{ x: 1, y: 0 }}
          style={{ margin: wp("4%"), borderRadius: 10 }}
        >
          <View style={styles.conta}>
            <View style={Appstyles.flexDirectionRowSpaceBt}>
              <MyText style={styles.referTxt}>
                {transaction?.paymentType} amount
              </MyText>
              <Feather
                onPress={
                  () =>
                    Linking.openURL(
                      "https://morth.nic.in/sites/default/files/dd12-13_0.pdf"
                    )
                  // downloadFile(
                  //   "https://morth.nic.in/sites/default/files/dd12-13_0.pdf"
                  // )
                }
                name="download"
                size={24}
                color={Appcolors.white}
              />
            </View>

            <MyText style={styles.referTxt2}>
              $ {parseFloat(transaction?.amount ?? "0").toFixed(2)}
            </MyText>

            <MyText size={25}>
              <Text style={{ color: Appcolors.green }}>
                {transaction?.status}{" "}
              </Text>
              {moment(transaction?.createdAt).format("DD MMM YYYY, hh:mm a")}
            </MyText>
          </View>
          <View style={styles.line} />
          <View
            style={[styles.conta, { gap: hp("2%"), marginBottom: hp("2%") }]}
          >
            {transaction?.paymentMode ? (
              <PlayerText
                text1={"Mode"}
                text2={transaction?.paymentMode?.replace("_", " ")}
                text2Color={Appcolors.primary}
              />
            ) : null}

            <View style={Appstyles.flexDirectionRowSpaceBt}>
              <PlayerText
                text1={"Transaction ID"}
                text2={transaction?.transactionId}
                text2Color={Appcolors.primary}
              />

              <Pressable
                onPress={() => copyToClipboard(`${transaction?.transactionId}`)}
                style={styles.copy}
              >
                <MyText size={14} color={Appcolors.yellowl}>
                  Copy
                </MyText>
              </Pressable>
            </View>
          </View>
        </LinearGradient>
      )}
    </Layout>
  );
};

export default TransactionDetailScreen;

const styles = StyleSheet.create({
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
    color: Appcolors.yellow,
    fontFamily: fonts.BoldItalic,
    fontSize: 30,
  },
  referTxt2: {
    fontFamily: fonts.ExtraBoldItalic,
    fontSize: 50,
  },
  line: {
    backgroundColor: Appcolors.green,
    height: wp("0.2%"),
    marginVertical: hp("1.5%"),
  },

  conta: { paddingHorizontal: wp("4%"), paddingTop: hp("1%") },
  copy: {
    borderWidth: wp("0.3%"),
    borderColor: Appcolors.yellowl,
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 5,
    gap: wp("2%"),
    padding: wp("1%"),
  },
});
