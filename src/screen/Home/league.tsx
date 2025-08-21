import React, { useMemo, useState } from "react";
import { FlatList, View } from "react-native";
import { hp, wp } from "@services/dimension";
import { LeagueItem } from "@component/renderItem/lobby";
import { MaterialIcons } from "@expo/vector-icons";
import Appcolors from "@services/colors";
import { useSelector } from "react-redux";
import { getLeagueIds } from "@redux/league";
import { Text18 } from "@component/text";

export const LeagueList = (props: any) => {
  const { data, onPress, id, initialId } = props;
  const { onPressLocation, onPressFilter } = props;
  const [select, setSelect] = useState("");
  const legueIds = useSelector(getLeagueIds) || [];

  const leagueData = useMemo(() => {
    if (!data) return [];
    if (legueIds.length < 1) return data;
    return data.filter((item: any) => legueIds.includes(item?.leagueId));
  }, [data, legueIds]);

  const selectedLeagueId = useMemo(() => {
    if (id) return id;
    return leagueData?.[0]?.leagueId;
  }, [id, leagueData, initialId]);

  useMemo(() => {
    setSelect(selectedLeagueId);
  }, [selectedLeagueId]);

  const onSelect = (leagueID: any) => {
    console.log("onSelect",leagueID);
    setSelect(leagueID);
    if (onPress) onPress(leagueID);
  };

  const renderItem = ({ item, index }: any) => {
    console.log("renderItem",item);
    return (
      <View key={index}>
        <LeagueItem
          onPress={() => onSelect(item?.leagueId)}
          item={item?.leagueName}
          index={index}
          isFocus={select == item?.leagueId}
        />
      </View>
    );
  };

  return (
    <FlatList
      data={leagueData}
      horizontal={true}
      overScrollMode="never"
      keyExtractor={(item: any, index: number) => item + index}
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={{ paddingLeft: wp("5%") }}
      style={{ marginTop: hp("1%"), marginBottom: hp("0.6%") }}
      renderItem={renderItem}
      initialNumToRender={10}
      ListHeaderComponent={
        <View style={{ flexDirection: "row" }}>
          {/* <LeagueItem
            onPress={onPressLocation}
            icon={
              <MaterialIcons
                name={"location-on"}
                color={Appcolors.black}
                size={20}
                style={{ marginVertical: wp("0.5%") }}
              />
            }
          /> */}
          {/* {data.length > 0 ? (
            <LeagueItem
              onPress={onPressFilter}
              icon={
                <View style={{ flexDirection: "row" }}>
                  <MaterialIcons
                    name={"filter-alt"}
                    color={Appcolors.black}
                    size={20}
                    style={{ marginVertical: wp("0.5%") }}
                  />
                  {legueIds.length > 0 ? (
                    <Text18 color={Appcolors.black}>({legueIds.length})</Text18>
                  ) : null}
                </View>
              }
            />
          ) : null} */}
        </View>
      }
    />
  );
};
