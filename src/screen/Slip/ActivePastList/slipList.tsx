import React from "react";
import { FlatList, View } from "react-native";
import { ActivePastItem } from "@component/features/renderItem/activePastSlip";

export const SlipList = (props: any) => {
  const { data } = props;

  const renderItem = ({ item, index }: any) => {
    return (
      <View key={index}>
        <ActivePastItem item={item} index={index} {...props} />
      </View>
    );
  };

  return (
    <FlatList
      data={data}
      overScrollMode="never"
      keyExtractor={(item: any, index: number) => item + index}
      showsVerticalScrollIndicator={false}
      renderItem={renderItem}
      initialNumToRender={10}
    />
  );
};
