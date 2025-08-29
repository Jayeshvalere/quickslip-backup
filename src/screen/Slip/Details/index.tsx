import React, { useEffect } from "react";
import { FlatList, StyleSheet, View } from "react-native";
import { KeyboardAwareLayout } from "@component/common/layout";
import { SlipPickItem } from "@component/features/renderItem/slipPick";
import { SelectWager } from "./selectWager";
import { useDispatch, useSelector } from "react-redux";
import { clearPickData, getPicksList, setPicksList } from "@redux/slices/picks";
import { useIsFocused } from "@react-navigation/native";

const SlipDetailScreen = (props: any) => {
  const { navigation, route } = props;
  const isEdit = route?.params?.type === "edit";
  const isFocus = useIsFocused();
  const slipList = useSelector(getPicksList);
  const dispatch = useDispatch();

  useEffect(() => {
    const unsubscribe = navigation.addListener("focus", () => {});
    const unsubscribeFocus = navigation.addListener("blur", () => {
      if (isEdit) {
        dispatch(clearPickData());
      }
    });
    return () => {
      unsubscribe();
      unsubscribeFocus();
    };
  }, [isFocus]);

  const onRemove = (index: any) => {
    let newData = [...slipList];
    newData.splice(index, 1);
    dispatch(setPicksList(newData));
  };

  const handleInDe = (index: any, type: any) => {
    const isMore = type == "more";
    let newData = [...slipList];
    let val = parseFloat(newData[index].updated_value);
    newData[index] = {
      ...newData[index],
      updated_value: `${Math.max(val + (isMore ? 1 : -1), 0)}`,
    };
    dispatch(setPicksList(newData));
  };

  const handleBet = (index: any, type: any) => {
    let newData = [...slipList];
    newData[index] = { ...newData[index], type };
    dispatch(setPicksList(newData));
  };

  const renderItem = ({ item, index }: any) => {
    return (
      <View key={index}>
        <SlipPickItem
          onRemove={() => onRemove(index)}
          onLessMore={(type: any) => handleInDe(index, type)}
          onBet={(type: any) => handleBet(index, type)}
          item={item}
          index={index}
        />
      </View>
    );
  };

  return (
    <KeyboardAwareLayout
      {...props}
      label={"PICKS SELECTION"}
      label2={" - " + slipList.length + " SELECTED"}
    >
      <FlatList
        data={slipList}
        keyExtractor={(item: any, index: number) => item + index}
        showsVerticalScrollIndicator={false}
        renderItem={renderItem}
        initialNumToRender={10}
        style={{ flex: 1 }}
      />
      {slipList.length > 0 ? <SelectWager {...props} /> : null}
    </KeyboardAwareLayout>
  );
};

export default SlipDetailScreen;

const styles = StyleSheet.create({});
