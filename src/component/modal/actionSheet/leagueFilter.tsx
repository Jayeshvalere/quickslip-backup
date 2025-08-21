import React, { useEffect, useMemo, useState } from "react";
import { FlatList, Pressable, StyleSheet, View } from "react-native";
import { CardLayout } from "@component/layout/card";
import { MyText } from "@component/text";
import { PlayerText } from "@component/text/playerText";
import { SearchInput } from "@component/textInput/search";
import { AntDesign, Entypo, MaterialIcons } from "@expo/vector-icons";
import Appcolors from "@services/colors";
import { hp, wp } from "@services/dimension";
import { fonts } from "@services/fontCustom";
import { Appstyles } from "@services/stylesApp";
import ActionSheet, { SheetManager } from "react-native-actions-sheet";
import { useDispatch, useSelector } from "react-redux";
import { QSLoader } from "@component/loader";
import { getCcList } from "@redux/country";
import { useGetSportsLeagueQuery } from "@api/lobby";
import { styles } from "./styles";
import { getLeagueIds, setLeagueIds } from "@redux/league";
import { DotIndicator } from "react-native-indicators";

function LeagueFilterSheet() {
  const ccList = useSelector(getCcList) || [];
  const leagueIds = useSelector(getLeagueIds) || [];
  const [select, setSelect] = useState<any>(leagueIds);
  const [search, setSearch] = useState("");
  const dispatch = useDispatch();

  const [filterData, setFilterData] = useState<any>([]);

  const leagueParams = useMemo(() => {
    return `?country=${ccList?.toString()}` + `&search=${search}`;
  }, [ccList, search]);

  const { data, isFetching } = useGetSportsLeagueQuery(leagueParams, {
    skip: ccList.length < 1,
  });

  const leagueData = useMemo(() => {
    setFilterData(data?.data || []);
    return data?.data || [];
  }, [data]);

  const handleSort = () => {
    const sortedData = sortArrayBySelected(select, leagueData);
    setFilterData(sortedData);
  };

  function sortArrayBySelected(selected: any, data: any) {
    const selectedSet = new Set(selected);
    const select = [];
    const unselect = [];
    for (const item of data) {
      if (selectedSet.has(item._id)) select.push(item);
      else unselect.push(item);
    }
    select.sort((a, b) => selected.indexOf(a.cc) - selected.indexOf(b._id));
    return [...select, ...unselect];
  }

  const handlePress = (el: any) => {
    let sta = [...select];
    if (sta.includes(el?._id)) setSelect(sta.filter((i: any) => i !== el._id));
    else setSelect([...sta, el?._id]);
  };

  const renderItem = ({ item, index }: any) => {
    return (
      <RenderLeagueList
        item={item}
        index={index}
        handlePress={handlePress}
        select={select}
      />
    );
  };

  // const searchPlayer = (text: any) => {
  //   if (typeof text !== "string") {
  //     setFilterData([]);
  //     return;
  //   }

  //   const dta =
  //     leagueData?.filter((item: any) => {
  //       const item_data = `${item?.leagueName || ""}`.toUpperCase();
  //       const text_data = text.toUpperCase();
  //       return item_data.indexOf(text_data) > -1;
  //     }) || [];

  //   setFilterData(dta);
  // };

  return (
    <ActionSheet containerStyle={styles.container}>
      <Pressable style={styles.flex1}>
        {!select.length ? (
          <>
            <View style={{ marginLeft: wp("1.5%"), width: wp("20%") }} />
            <MyText style={{ fontFamily: fonts.SemiBold }}>
              Filter League List
            </MyText>
          </>
        ) : (
          <>
            <Pressable
              onPress={handleSort}
              style={{ marginLeft: wp("1.5%"), width: wp("20%") }}
            >
              <AntDesign name="caretup" size={12} color={Appcolors.primary} />
              <View style={{ marginVertical: -2 }} />
              <AntDesign name="caretdown" size={12} color={Appcolors.primary} />
            </Pressable>
            <MyText
              onPress={() => {
                setSelect([]);
                setFilterData(leagueData);
              }}
              color={Appcolors.primary}
            >
              Clear All
            </MyText>
          </>
        )}
        <View style={{ width: wp("20%"), alignItems: "flex-end" }}>
          <MyText
            onPress={() => {
              dispatch(setLeagueIds(select));
              SheetManager.hide("league-sheet");
            }}
            color={Appcolors.primary}
          >
            Apply {select.length ? `(${select.length})` : ""}
          </MyText>
        </View>
      </Pressable>
      <FlatList
        data={filterData}
        bounces={false}
        keyboardShouldPersistTaps={"handled"}
        overScrollMode="never"
        keyExtractor={(item: any, index: number) => item + index}
        showsVerticalScrollIndicator={false}
        renderItem={renderItem}
        initialNumToRender={10}
        style={{ height: hp("60%") }}
        ListHeaderComponent={
          isFetching && filterData.length > 1 ? (
            <View style={{ height: hp("1%") }}>
              <DotIndicator color={Appcolors.primary} size={5} />
            </View>
          ) : undefined
        }
        ListEmptyComponent={
          <View style={{ height: hp("50%"), justifyContent: "center" }}>
            <QSLoader
              RStyle={{ alignSelf: "center" }}
              isLoading={isFetching}
              message={
                !leagueData || leagueData.length < 1
                  ? "No Data found"
                  : "Please search for another league"
              }
            />
          </View>
        }
      />
      <SearchInput
        onChange={setSearch}
        onClear={() => setSearch("")}
        // onChange={searchPlayer}
        // onClear={searchPlayer}
        mainStyle={{ marginTop: hp("0.5%") }}
      />
    </ActionSheet>
  );
}

export default LeagueFilterSheet;

const RenderLeagueList = React.memo((props: any) => {
  const { item, index, handlePress, select } = props;
  return (
    <View key={index}>
      <CardLayout
        style={{ paddingVertical: hp("1%") }}
        mainStyle={{ borderColor: Appcolors.transparentgd[1] }}
      >
        <View style={[Appstyles.flexDirectionRowSpaceBt, { gap: wp("4%") }]}>
          <Pressable onPress={() => handlePress(item)} style={styles.flex}>
            <MaterialIcons
              name="sports-esports"
              size={24}
              color={Appcolors.primary}
            />
            <PlayerText
              text1={item?.leagueName}
              maxWidth={wp("65%")}
              text2Color={Appcolors.secondary}
            />
          </Pressable>

          <MaterialIcons
            onPress={() => handlePress(item)}
            name={
              select.includes(item?._id)
                ? "check-box"
                : "check-box-outline-blank"
            }
            size={24}
            color={Appcolors.primary}
          />
        </View>
      </CardLayout>
    </View>
  );
});
