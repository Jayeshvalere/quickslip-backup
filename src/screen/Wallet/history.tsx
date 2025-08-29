import React, { memo, useEffect, useRef } from "react";
import { FlatList, StyleSheet, View } from "react-native";
import Appcolors from "@services/constants/colors";
import { hp, wp } from "@services/constants/dimension";
import { MyText } from "@component/common/text";
import { fonts } from "@services/constants/fontCustom";
import { Appstyles } from "@services/constants/stylesApp";
import moment from "moment-timezone";
import { PAYMENT_TYPE } from "@services/utils/utils";

const WalletHistory = (props: any) => {
  const { data } = props;

  const renderItem = ({ item, index }: any) => {
    const color =
      item.paymentType === PAYMENT_TYPE[1]
        ? Appcolors.white
        : Appcolors.secondary;
    return (
      <View
        key={index}
        style={[Appstyles.flexDirectionRowSpaceBt, { marginTop: hp("0.8%") }]}
      >
        <MyText style={{ fontFamily: fonts.Medium, color }}>
          {item?.paymentType} - {moment(item?.createdAt).format("MM/DD/YYYY")}
        </MyText>
        <MyText style={{ fontFamily: fonts.Medium, color }}>
          ${item?.amount?.toFixed(2)}
        </MyText>
      </View>
    );
  };

  return (
    <FlatList
      data={data}
      {...props}
      overScrollMode="never"
      keyExtractor={(item: any, index: number) => item + index}
      showsVerticalScrollIndicator={false}
      renderItem={renderItem}
      initialNumToRender={10}
      contentContainerStyle={{ paddingBottom: hp("1%") }}
      style={{ flex: 1 }}
    />
  );
};

export default memo(WalletHistory);

const styles = StyleSheet.create({});
