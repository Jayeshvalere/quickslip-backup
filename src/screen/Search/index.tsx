import React, { useEffect, useMemo, useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { KeyboardAwareLayout } from "@component/layout";
import Appcolors from "@services/colors";
import { useSelector } from "react-redux";
import { getIsSelectWagerLoading, getPicksList } from "@redux/picks";
import { hp, wp } from "@services/dimension";
import PlayersPlaceBet from "@component/placeBet";
import { PicksAbsolute } from "@component/absolute/picks";
import { MyText } from "@component/text";
import { SearchInput } from "@component/textInput/search";
import { useSearchQuery } from "@api/search";
import { DotIndicator } from "react-native-indicators";
import { Appstyles } from "@services/stylesApp";
import { QSLoader } from "@component/loader";
import { PlayerStatDetail } from "@component/modal/player";
import { getCcList } from "@redux/country";
import { Loading } from "@services/hooks";
import { updatedData } from "@services/hooks";

const SearchScreen = (props: any) => {
  const [selectedPlayer, setSelectedPlayer] = useState({});
  const [visible, setVisible] = useState(false);
  const ccList = useSelector(getCcList) || [];
  const [search, setSearch] = useState("");
  const [isSearch, setIsSearch] = useState(true);

  const params = useMemo(() => {
    return search + "&country=" + ccList?.toString();
  }, [search, ccList]);
  // const { data, isFetching } = useSearchQuery(params);
  const { data, isFetching } = useSearchQuery(params, {
    skip: !search, // ⬅️ don't call API when search is empty
  });
  const slipList = useSelector(getPicksList) || [];

  const players = useMemo(() => {
    const dta = data?.data?.players ?? [];
    return updatedData(dta.slice(0, 10));
  }, [data]);
  const isSelectWagerLoading = useSelector(getIsSelectWagerLoading);

  // const players = useMemo(() => {
  //   const dta = data?.data?.players ?? [];
  //   const players = dta.slice(0, 10);
  //   return players
  //     .map((player: any) => ({
  //       ...player,
  //       stat: player?.stat?.filter((el: any) => el?.isVisible),
  //     }))
  //     .filter((player: any) => player?.stat?.length > 0);
  // }, [data]);

  useEffect(() => {
    const unsubscribe = props.navigation.addListener("tabPress", (e: any) => {
      setIsSearch(true);
    });
    return unsubscribe;
  }, [props.navigation]);

  return (
    <KeyboardAwareLayout {...props}>
      {search && !isFetching ? (
        <View style={{ paddingTop: hp("1.5%"), alignItems: "center" }}>
          <MyText size={20} color={Appcolors.yellowl}>
            MATCHES FOUND - ({players.length})
          </MyText>
        </View>
      ) : null}
      {isFetching && players.length > 1 ? (
        <View style={{ height: hp("1%"), marginVertical: hp("1%") }}>
          <DotIndicator color={Appcolors.primary} size={5} />
        </View>
      ) : null}
      <PlayersPlaceBet
        {...props}
        onPressImage={(dta: any) => {
          setVisible(true);
          setSelectedPlayer(dta);
        }}
        data={players}
        style={{ flex: 1, marginVertical: hp("0.5%") }}
      />
      {isSelectWagerLoading ? <Loading visible={isSelectWagerLoading} /> : null}

      {players.length < 1 ? (
        <View style={Appstyles.loader}>
          <QSLoader
            RStyle={{ alignSelf: "center" }}
            isLoading={isFetching}
            message={
              search
                ? "Please search for another player"
                : "No Players Available"
            }
          />
        </View>
      ) : null}

      {isSearch ? (
        <SearchInput
          onClear={() => {
            setSearch("");
            if (!search) setIsSearch(false);
          }}
          onChange={setSearch}
          mainStyle={{ marginTop: hp("0.5%") }}
        />
      ) : null}

      {slipList.length > 0 ? (
        <PicksAbsolute
          {...props}
          style={{ position: isSearch ? undefined : "absolute" }}
        />
      ) : null}
      <PlayerStatDetail
        selectData={selectedPlayer}
        visible={visible}
        setVisible={setVisible}
      />
    </KeyboardAwareLayout>
  );
};

export default SearchScreen;

const styles = StyleSheet.create({});
