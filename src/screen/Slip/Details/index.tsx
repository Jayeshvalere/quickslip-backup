import React, { useEffect } from "react";
import { FlatList, StyleSheet, View } from "react-native";
import { KeyboardAwareLayout } from "@component/layout";
import { SlipPickItem } from "@component/renderItem/slipPick";
import { SelectWager } from "./selectWager";
import { useDispatch, useSelector } from "react-redux";
import {
  clearPickData,
  getPicksList,
  setPicksList,
  setWagerItemsList,
} from "@redux/picks";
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
    dispatch(setWagerItemsList(newData));
  };

  const handleInDe = (index: any, type: any) => {
    let newData = [...slipList];
    let currentValue = newData[index].updated_value;

    let pointsArr = newData[index]?.lable_value
      ?.slice()
      .sort((a: any, b: any) => parseFloat(a.points) - parseFloat(b.points));
    const currentValueIndex = pointsArr.findIndex(
      (el: any) => el.points === currentValue
    );

    if (type == "more") {
      // const nextGreater = newData[index]?.lable_value?.find(
      //   (el: any) => el?.points > currentValue
      // );
      if (currentValueIndex + 1 < pointsArr.length) {
        const nextGreater = pointsArr[currentValueIndex + 1];
        
        if (nextGreater) {
          newData[index] = {
            ...newData[index],
            //updated_value: `${Math.max(val + (isMore ? 1 : -1), 0)}`,
            updated_value: `${Math.max(nextGreater.points, 0)}`,
            updated_over: nextGreater?.over,
            updated_under: nextGreater?.under,
            isLiveScoring: 0,
          };
          dispatch(setPicksList(newData));
          dispatch(setWagerItemsList(newData));
        }
      }
    } else {
      // const nextSmaller = newData[index]?.lable_value
      //   ?.slice()
      //   .reverse()
      //   .find((el: any) => el.points < currentValue);
      if (currentValueIndex - 1 >= 0) {
        const nextSmaller = pointsArr[currentValueIndex - 1];
        
        if (nextSmaller) {
          newData[index] = {
            ...newData[index],
            updated_value: `${Math.max(nextSmaller.points, 0)}`,
            updated_over: nextSmaller?.over,
            updated_under: nextSmaller?.under,
            isLiveScoring: 0,
          };
          dispatch(setPicksList(newData));
          dispatch(setWagerItemsList(newData));
        }
      }
    }
  };

  const handleBet = (index: any, type: any) => {
    let newData = [...slipList];
    newData[index] = { ...newData[index], type, isLiveScoring: 0 };
    dispatch(setPicksList(newData));
    dispatch(setWagerItemsList(newData));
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
