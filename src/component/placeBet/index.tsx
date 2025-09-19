import React, { memo, useMemo, useRef } from "react";
import { FlatList, View } from "react-native";
import { PlayerItem } from "@component/renderItem/lobby";
import { useDispatch, useSelector } from "react-redux";
import { getPicksList, setPicksList, setWagerItemsList } from "@redux/picks";
import { checkExist } from "@services/functions";
import { ErrorToast } from "@component/toast";
import {
  LegendList,
  LegendListRef,
  LegendListRenderItemProps,
} from "@legendapp/list";

const PlayersPlaceBet = memo((props: any) => {
  const {
    contentContainerStyle,
    data,
    onPressImage,
    // onEndReached,
    // onEndReachedThreshold,
    // ListFooterComponent,
  } = props;
  const { style } = props;
  const listRef = useRef<LegendListRef | null>(null);

  const slipList = useSelector(getPicksList) || [];
  const dispatch = useDispatch();

  const handleInDe = (item: any, stat: any, type: any) => {
    const index = slipList.findIndex((el: any) => checkExist(el, item, stat));
    let newData = [...slipList];
    let pointsArr = stat?.lable_value
      ?.slice()
      .sort((a: any, b: any) => parseFloat(a.points) - parseFloat(b.points));
    const currentValue = newData[index].updated_value;
    const currentValueIndex = pointsArr.findIndex(
      (el: any) => el.points === currentValue
    );

    if (type == "more") {
      if (currentValueIndex + 1 < pointsArr.length) {
        const nextGreater = pointsArr[currentValueIndex + 1];
        
        if (nextGreater) {
          if (index !== -1) {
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
      }

      // const nextGreater = stat?.lable_value?.find(
      //   (el: any) => el?.points > currentValue
      // );
    } else {
      if (currentValueIndex - 1 >= 0) {
        const nextSmaller = pointsArr[currentValueIndex - 1];
        
        if (nextSmaller) {
          if (index !== -1) {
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

      // const nextSmaller = stat?.lable_value
      //   ?.slice()
      //   .reverse()
      //   .find((el: any) => el.points < currentValue);
    }
  };

  const handleBet = (item: any, stat: any, type: any) => {
    const index = slipList.findIndex((el: any) => checkExist(el, item, stat));
    const lable_value_New = stat?.lable_value?.find((el: any) => el?.isMain);
    const multiplierOver_New = stat?.lable_value?.find(
      (el: any) => el?.isMain
    )?.over;
    const multiplierUnder_New = stat?.lable_value?.find(
      (el: any) => el?.isMain
    )?.under;
    let newData = [...slipList];
    if (index !== -1) {
      if (newData[index]?.type === type) {
        newData.splice(index, 1);
      } else {
      }
    } else {
      if (newData.length < 10) {
        newData.push({
          ...item,
          ...stat,
          //updated_value: stat.lable_value,
          updated_value: lable_value_New?.points,
          type,
          updated_over: multiplierOver_New,
          updated_under: multiplierUnder_New,
          isLiveScoring: 0,
        });
      } else {
        ErrorToast("Maximum of 10 selections allowed");
      }
    }
    dispatch(setPicksList(newData));
    dispatch(setWagerItemsList(newData));
  };

  const onPress = (item: any) => onPressImage(item);

  const renderItem = ({ item, index }: LegendListRenderItemProps<any>) => {
    const { stat, ...itemWithoutStat } = item || {};
    return (
      <View>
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
    // <FlatList
    //   overScrollMode="never"
    //   keyboardShouldPersistTaps={"handled"}
    //   data={data}
    //   keyExtractor={(item: any, index: number) =>
    //     item?._id?.toString() || index.toString()
    //   }
    //   showsVerticalScrollIndicator={false}
    //   renderItem={renderItem}
    //   initialNumToRender={10}
    //   contentContainerStyle={contentContainerStyle}
    //   style={style}
    //   onEndReached={onEndReached}
    //   onEndReachedThreshold={onEndReachedThreshold}
    //   ListFooterComponent={ListFooterComponent}
    //   maxToRenderPerBatch={10} // Control batch size
    //   windowSize={10} // Reduce window size
    //   removeClippedSubviews={true} // Remove off-screen items
    //   updateCellsBatchingPeriod={50} // Batch update
    // />

    // <FlatList
    //   overScrollMode="never"
    //   keyboardShouldPersistTaps={"handled"}
    //   data={data}
    //   keyExtractor={(item: any, index: number) => item + index}
    //   showsVerticalScrollIndicator={false}
    //   renderItem={renderItem}
    //   initialNumToRender={10}
    //   contentContainerStyle={contentContainerStyle}
    //   style={style}
    //   maxToRenderPerBatch={10} // Control batch size
    //   windowSize={10} // Reduce window size
    //   removeClippedSubviews={true} // Remove off-screen items
    //   updateCellsBatchingPeriod={50}
    // />

    <LegendList
      data={data}
      renderItem={renderItem}
      showsVerticalScrollIndicator={false}
      // keyExtractor={(item: any, index: number) =>
      //   `${item?._id || "no-id"}_${index}`
      // }
      keyExtractor={(item: any, index: number) =>
        item?._id?.toString() ?? `no-id-${index}`
      }
      recycleItems={true}
      contentContainerStyle={contentContainerStyle}
      style={style}
      extraData={slipList}
      // Recommended if data can change
      maintainVisibleContentPosition
      ref={listRef}
      initialNumToRender={10}
      maxToRenderPerBatch={10} // Control batch size
      windowSize={10} // Reduce window size
      removeClippedSubviews={false} // Remove off-screen items
      updateCellsBatchingPeriod={50}
    />
  );
});

export default PlayersPlaceBet;
