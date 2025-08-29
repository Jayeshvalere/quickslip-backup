import React, { useEffect, useMemo, useState } from "react";
import { FlatList, Pressable, StyleSheet, View } from "react-native";
import { useCountryListQuery } from "@api/country";
import { CardLayout } from "@component/common/layout/card";
import { MyText } from "@component/common/text";
import { PlayerText } from "@component/common/text/playerText";
import { SearchInput } from "@component/common/textInput/search";
import { AntDesign, Entypo, MaterialIcons } from "@expo/vector-icons";
import Appcolors from "@services/constants/colors";
import { hp, wp } from "@services/constants/dimension";
import { fonts } from "@services/constants/fontCustom";
import { Appstyles } from "@services/constants/stylesApp";
import ActionSheet, { SheetManager } from "react-native-actions-sheet";
import { useDispatch, useSelector } from "react-redux";
import { getCcList, setCcList } from "@redux/slices/country";
import { QSLoader } from "@component/common/loader";
import { styles } from "./styles";

interface CountryItem {
  cc: string;
  name: string;
}

interface RenderCountryListProps {
  item: CountryItem;
  index: number;
  handlePress: (item: CountryItem) => void;
  select: string[];
}

function CountrySheet() {
  const selectCc = useSelector(getCcList) || [];
  const [select, setSelect] = useState<string[]>(selectCc || []);

  const dispatch = useDispatch();
  const [countryData, setCountryData] = useState<any>([]);
  const [data, setData] = useState<any>([]);

  const { data: apiData, isFetching } = useCountryListQuery();

  useEffect(() => {
    if (apiData) {
      setCountryData(apiData);
      setData(apiData);
    }
  }, [apiData]);

  const handleSort = () => {
    const sortedData = sortArrayBySelected(select, countryData);
    setCountryData(sortedData);
  };

  function sortArrayBySelected(
    selected: string[],
    data: CountryItem[]
  ): CountryItem[] {
    const selectedSet = new Set(selected);
    const select = [];
    const unselect = [];
    for (const item of data) {
      if (selectedSet.has(item.cc)) select.push(item);
      else unselect.push(item);
    }
    select.sort((a, b) => selected.indexOf(a.cc) - selected.indexOf(b.cc));
    return [...select, ...unselect];
  }

  const handlePress = (el: CountryItem) => {
    let sta = [...select];
    if (sta.includes(el?.cc)) setSelect(sta.filter((i: string) => i !== el.cc));
    else setSelect([...sta, el?.cc]);
  };

  const renderItem = ({
    item,
    index,
  }: {
    item: CountryItem;
    index: number;
  }) => {
    return (
      <RenderCountryList
        item={item}
        index={index}
        handlePress={handlePress}
        select={select}
      />
    );
  };

  const searchPlayer = (text: string) => {
    if (typeof text !== "string") {
      setCountryData([]);
      return;
    }

    const dta =
      data?.filter((item: CountryItem) => {
        const item_data = `${item?.name || ""}`.toUpperCase();
        const text_data = text.toUpperCase();
        return item_data.indexOf(text_data) > -1;
      }) || [];

    setCountryData(dta);
  };

  return (
    <ActionSheet closable={false} containerStyle={styles.container}>
      <Pressable style={styles.flex1}>
        {select.length > 0 ? (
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
                setCountryData(apiData);
              }}
              color={Appcolors.primary}
            >
              Clear All
            </MyText>
          </>
        ) : (
          <>
            <MaterialIcons
              name="my-location"
              size={24}
              color={Appcolors.white}
            />
            <MyText style={{ fontFamily: fonts.SemiBold }}>
              Select location for league
            </MyText>
          </>
        )}

        <View style={{ width: wp("20%"), alignItems: "flex-end" }}>
          {select.length > 0 ? (
            <MyText
              onPress={() => {
                dispatch(setCcList(select));
                SheetManager.hide("country-sheet");
              }}
              color={Appcolors.primary}
            >
              Done ({select.length})
            </MyText>
          ) : null}
        </View>
      </Pressable>
      <FlatList
        data={countryData}
        bounces={false}
        keyboardShouldPersistTaps={"handled"}
        overScrollMode="never"
        keyExtractor={(item: CountryItem, index: number) => item.cc + index}
        showsVerticalScrollIndicator={false}
        renderItem={renderItem}
        initialNumToRender={10}
        style={{ height: hp("60%") }}
        ListEmptyComponent={
          <View style={{ height: hp("50%"), justifyContent: "center" }}>
            <QSLoader
              RStyle={{ alignSelf: "center" }}
              isLoading={isFetching}
              message={
                !apiData || apiData.length < 1
                  ? "No data found"
                  : "Please search for another country"
              }
            />
          </View>
        }
      />
      <SearchInput
        onChange={searchPlayer}
        onClear={searchPlayer}
        mainStyle={{ marginTop: hp("0.5%") }}
      />
    </ActionSheet>
  );
}

export default CountrySheet;

const RenderCountryList = React.memo<RenderCountryListProps>((props) => {
  const { item, index, handlePress, select } = props;
  return (
    <View key={index}>
      <CardLayout
        style={{ paddingVertical: hp("1%") }}
        mainStyle={{ borderColor: Appcolors.transparentgd[1] }}
      >
        <View style={[Appstyles.flexDirectionRowSpaceBt, { gap: wp("4%") }]}>
          <Pressable onPress={() => handlePress(item)} style={styles.flex}>
            <Entypo name="location" size={24} color={Appcolors.primary} />
            <PlayerText
              text1={item?.name}
              maxWidth={wp("65%")}
              text2Color={Appcolors.secondary}
            />
          </Pressable>

          <MaterialIcons
            onPress={() => handlePress(item)}
            name={
              select.includes(item?.cc)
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
