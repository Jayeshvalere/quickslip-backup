import React, { useCallback, useState } from "react";
import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import { Layout } from "@component/common/layout";
import Appcolors from "@services/constants/colors";
import { SearchInput } from "@component/common/textInput/search";
import { hp, wp } from "@services/constants/dimension";
import { CardLayout } from "@component/common/layout/card";
import { Appstyles } from "@services/constants/stylesApp";
import { PlayerText } from "@component/common/text/playerText";
import { FontAwesome6 } from "@expo/vector-icons";
import { Route } from "@navigation/screens";
import { MyText } from "@component/common/text";
import { useSelector } from "react-redux";
import { getUser } from "@redux/slices/authSlice";
import { useFocusEffect } from "@react-navigation/native";
import { useTransactionQuery } from "@api/transaction";
import moment from "moment-timezone";
import { QSLoader } from "@component/common/loader";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Utils } from "@services/utils/utils";
import { UIActivityIndicator } from "react-native-indicators";

const TransactionScreen = (props: any) => {
  const { navigation, route } = props;
  const user = useSelector(getUser);
  const insets = useSafeAreaInsets();
  const marginBottom = Utils.isIOS ? insets.bottom : hp("2%");
  const [search, setSearch] = useState("");
  const payload = `${user?._id}?search=${search}`;
  const { refetch, isFetching } = useTransactionQuery(payload);
  const [transactionList, setTransactionList] = useState([]);
  const [load, setLoad] = useState(false);
  const [loaded, setLoaded] = useState(false);

  const RefetchData = useCallback(() => {
    refetch().then(async (res) =>
      setTransactionList(res?.data?.data?.slice(0, 10) || [])
    );
    return () => {
      setLoad(false);
      setLoaded(false);
    };
  }, [search]);
  useFocusEffect(RefetchData);

  const ViewAll = () => {
    setLoad(true);
    refetch()
      .then(async (res) => setTransactionList(res?.data?.data || []))
      .finally(() => {
        setLoad(false);
        setLoaded(true);
      });
  };

  const renderItem = ({ item, index }: any) => {
    return (
      <View key={index}>
        <CardLayout
          style={{ paddingVertical: hp("1%") }}
          mainStyle={{ borderColor: Appcolors.transparentgd[1] }}
        >
          <Pressable
            onPress={() =>
              navigation.navigate(Route.TransactionDetails, { id: item?._id })
            }
            style={Appstyles.flexDirectionRowSpaceBt}
          >
            <PlayerText
              text1={item?.paymentType}
              text2={moment(item?.createdAt).format("DD MMM YYYY, hh:mm a")}
              maxWidth={wp("60%")}
              text2Color={Appcolors.secondary}
            />
            <View style={styles.flexView}>
              <MyText color={Appcolors.primary} style={{ maxWidth: wp("40%") }}>
                ${parseFloat(item?.amount ?? "0").toFixed(2)}
              </MyText>
              <FontAwesome6
                name={"chevron-right"}
                size={18}
                color={Appcolors.white}
              />
            </View>
          </Pressable>
        </CardLayout>
      </View>
    );
  };

  return (
    <Layout {...props} label={"Transaction"}>
      <View style={{ flex: 1, paddingTop: hp("2%") }}>
        <SearchInput onClear={() => setSearch("")} onChange={setSearch} />
        <FlatList
          data={transactionList}
          overScrollMode="never"
          keyExtractor={(item: any, index: number) => item + index}
          showsVerticalScrollIndicator={false}
          renderItem={renderItem}
          initialNumToRender={10}
          style={{ flex: 1 }}
        />
        {!loaded && transactionList.length > 0 ? (
          <Pressable
            onPress={ViewAll}
            style={[styles.viewAll, { marginBottom }]}
          >
            {load ? (
              <View style={{ height: hp("2%") }}>
                <UIActivityIndicator size={14} color={Appcolors.yellowl} />
              </View>
            ) : (
              <MyText size={14} color={Appcolors.yellowl}>
                View all
              </MyText>
            )}
          </Pressable>
        ) : null}
        {transactionList.length < 1 ? (
          <View style={Appstyles.loader}>
            <QSLoader
              RStyle={{ alignSelf: "center" }}
              isLoading={isFetching}
              message={
                search
                  ? "Please search for another transaction"
                  : "No Transaction Found"
              }
            />
          </View>
        ) : null}
      </View>
    </Layout>
  );
};

export default TransactionScreen;

const styles = StyleSheet.create({
  container: {},
  flexView: {
    flexDirection: "row",
    alignItems: "center",
    gap: wp("5%"),
  },
  viewAll: {
    borderWidth: wp("0.3%"),
    borderColor: Appcolors.yellowl,
    alignSelf: "center",
    borderRadius: 5,
    gap: wp("2%"),
    padding: wp("1%"),
    paddingHorizontal: wp("4%"),
    marginTop: wp("2%"),
  },
});
