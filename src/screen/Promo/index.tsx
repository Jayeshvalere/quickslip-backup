import React, { useCallback, useState } from "react";
import { FlatList, StyleSheet, Text, View } from "react-native";
import { Layout } from "@component/layout";
import { hp, wp } from "@services/dimension";
import { EarnUsType, LightenBet, ReferType } from "./types";
import { usePromoListQuery } from "@api/promo";
import { useFocusEffect } from "@react-navigation/native";
import { QSLoader } from "@component/loader";
import { Appstyles } from "@services/stylesApp";
import { useSelector } from "react-redux";
import { getUser } from "@redux/authSlice";

const PromoScreen = (props: any) => {
  const { navigation, route } = props;
  const user = useSelector(getUser);
  const [promoList, setPromoList] = useState([]);
  const { isFetching, refetch } = usePromoListQuery(user?._id);

  const RefetchData = useCallback(() => {
    refetch().then(async (res) => setPromoList(res?.data?.data || []));
  }, []);
  useFocusEffect(RefetchData);
  console.log("promoList",promoList.length);
  const renderItem = ({ item, index }: any) => {
    
    return (
      <View key={index}>
        <View style={{ marginHorizontal: wp("10%"), marginTop: hp("2%") }}>
          {item?.type == "referralCode" ? (
            <ReferType item={item} {...props} />
          ) : item?.type == "promoCode" ? (
            <EarnUsType item={item} {...props} />
          ) : item?.type == "lightingBet" ? (
            <LightenBet item={item} {...props} />
          ) : null}
        </View>
      </View>
    );
  };

  return (
    <Layout {...props}>
      <FlatList
        data={promoList}
        overScrollMode="never"
        keyExtractor={(item: any, index: number) => item + index}
        showsVerticalScrollIndicator={false}
        renderItem={renderItem}
        initialNumToRender={10}
      />
      {promoList.length < 1 ? (
        <View style={Appstyles.loader}>
          <QSLoader
            RStyle={{ alignSelf: "center" }}
            isLoading={isFetching}
            message={"No Promo or Referral Available"}
          />
        </View>
      ) : null}
    </Layout>
  );
};

export default PromoScreen;

const styles = StyleSheet.create({});
