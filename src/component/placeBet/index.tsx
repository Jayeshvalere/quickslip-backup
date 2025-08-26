import React, { memo } from "react";
import { FlatList, View } from "react-native";
import { PlayerItem } from "@component/renderItem/lobby";
import { useDispatch, useSelector } from "react-redux";
import { getPicksList, setPicksList } from "@redux/picks";
import { checkExist } from "@services/functions";
import { ErrorToast } from "@component/toast";

const PlayersPlaceBet = memo((props: any) => {
  const {
    contentContainerStyle,
    data,
    onPressImage,
    onEndReached,
    onEndReachedThreshold,
    ListFooterComponent,
  } = props;
  const { style } = props;
  const slipList = useSelector(getPicksList) || [];
  const dispatch = useDispatch();

  const calculateOdds = (updatedValue: any) => {
    return (1 / (parseFloat(updatedValue) + 1)).toFixed(2);
  };

  const handleInDe = (item: any, stat: any, type: any) => {
    const index = slipList.findIndex((el: any) => checkExist(el, item, stat));
    const isMore = type == "more";
    let newData = [...slipList];
    if (index !== -1) {
      let val = parseFloat(newData[index].updated_value);
      newData[index] = {
        ...newData[index],
        updated_value: `${Math.max(val + (isMore ? 1 : -1), 0)}`,
      };
      // const updatedOdds = calculateOdds(newData[index].updated_value);
      // newData[index] = {
      //   ...newData[index],
      //   odds: updatedOdds,
      // };
      dispatch(setPicksList(newData));
    }
  };

  const handleBet = (item: any, stat: any, type: any) => {
    const index = slipList.findIndex((el: any) => checkExist(el, item, stat));
    let newData = [...slipList];
    if (index !== -1) {
      if (newData[index]?.type === type) {
        newData.splice(index, 1);
      } else {
        // newData[index] = {
        //   ...newData[index],
        //   updated_value: stat.lable_value,
        //   type,
        // };
      }
    } else {
      if (newData.length < 10) {
        newData.push({
          ...item,
          ...stat,
          updated_value: stat.lable_value,
          type,
        });
      } else {
        ErrorToast("Maximum of 10 selections allowed");
      }
    }
    dispatch(setPicksList(newData));
  };

  const onPress = (item: any) => onPressImage(item);

  const renderItem = ({ item, index }: any) => {
    const { stat, ...itemWithoutStat } = item || {};
    return (
      <View key={index}>
        <PlayerItem
          onBetPress={(st: any, ty: any) => handleBet(itemWithoutStat, st, ty)}
          onPressLess={(st: any) => handleInDe(itemWithoutStat, st, "less")}
          onPressMore={(st: any) => handleInDe(itemWithoutStat, st, "more")}
          onPressImage={onPressImage ? onPress : undefined}
          item={item}
          index={index}
        />
      </View>
    );
  };

  return (
    <FlatList
      overScrollMode="never"
      keyboardShouldPersistTaps={"handled"}
      data={data}
      keyExtractor={(item: any, index: number) =>
        item?._id?.toString() || index.toString()
      }
      showsVerticalScrollIndicator={false}
      renderItem={renderItem}
      initialNumToRender={10}
      contentContainerStyle={contentContainerStyle}
      style={style}
      onEndReached={onEndReached}
      onEndReachedThreshold={onEndReachedThreshold}
      ListFooterComponent={ListFooterComponent}
      maxToRenderPerBatch={10} // Control batch size
      windowSize={10} // Reduce window size
      removeClippedSubviews={true} // Remove off-screen items
      updateCellsBatchingPeriod={50} // Batch update
    />
  );
});

export default PlayersPlaceBet;
