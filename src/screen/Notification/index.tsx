import React, { useCallback, useState } from "react";
import { FlatList, StyleSheet, View } from "react-native";
import { Layout } from "@component/common/layout";
import Appcolors from "@services/constants/colors";
import { CardLayout } from "@component/common/layout/card";
import { Appstyles } from "@services/constants/stylesApp";
import { MyText } from "@component/common/text";
import { useGetNotificationQuery } from "@api/notification";
import { useFocusEffect } from "@react-navigation/native";
import { QSLoader } from "@component/common/loader";
import moment from "moment-timezone";
import { hp, wp } from "@services/constants/dimension";

const NotificationScreen = (props: any) => {
  const { refetch, isFetching } = useGetNotificationQuery();
  const [data, setData] = useState([]);

  const RefetchData = useCallback(() => {
    refetch().then(async (res) => {
      setData(res?.data?.data || []);
    });
  }, []);
  useFocusEffect(RefetchData);

  const renderItem = ({ item, index }: any) => {
    return (
      <View key={index} style={{ marginTop: hp("1%") }}>
        <CardLayout mainStyle={{ borderColor: Appcolors.transparentgd[1] }}>
          <View style={Appstyles.flexDirectionRowSpaceBt}>
            <MyText size={16} style={{ flex: 1, marginRight: wp("2%") }}>
              {item?.message}
            </MyText>
            <MyText size={14}>
              {moment(item?.createdAt).format("MM/DD/YYYY")}
            </MyText>
          </View>
        </CardLayout>
      </View>
    );
  };

  return (
    <Layout {...props} label={"Notifications"}>
      <FlatList
        data={data}
        overScrollMode="never"
        keyExtractor={(item: any, index: number) => item + index}
        showsVerticalScrollIndicator={false}
        renderItem={renderItem}
        initialNumToRender={10}
      />

      {data.length < 1 ? (
        <View style={[Appstyles.loader]}>
          <QSLoader
            RStyle={{ alignSelf: "center" }}
            isLoading={isFetching}
            message={"Notification not found."}
          />
        </View>
      ) : null}
    </Layout>
  );
};

export default NotificationScreen;

const styles = StyleSheet.create({
  container: {},
});
