import React, { useEffect, useMemo, useState, useCallback } from "react";
import { StyleSheet, Text, View } from "react-native";
import { KeyboardAwareLayout } from "@component/common/layout";
import Appcolors from "@services/constants/colors";
import { useSelector } from "react-redux";
import { getPicksList } from "@redux/slices/picks";
import { hp, wp } from "@services/constants/dimension";
import PlayersPlaceBet from "@component/features/placeBet";
import { PicksAbsolute } from "@component/features/absolute/picks";
import { MyText } from "@component/common/text";
import { SearchInput } from "@component/common/textInput/search";
import { useSearchQuery } from "@api/search";
import { DotIndicator } from "react-native-indicators";
import { Appstyles } from "@services/constants/stylesApp";
import { QSLoader } from "@component/common/loader";
import { PlayerStatDetail } from "@component/features/modal/player";
import { getCcList } from "@redux/slices/country";

const LIMIT = 20; // 🔹 how many players per page

const SearchScreen = (props: any) => {
  const [selectedPlayer, setSelectedPlayer] = useState({});
  const [visible, setVisible] = useState(false);
  const ccList = useSelector(getCcList) || [];
  const [search, setSearch] = useState("");
  const [isSearch, setIsSearch] = useState(true);

  // ✅ pagination states
  const [page, setPage] = useState(1);
  const [players, setPlayers] = useState<any[]>([]);
  const [hasMore, setHasMore] = useState(true);

  // const params = useMemo(() => {
  //   return search;
  // }, [search]);

  const { data, isFetching } = useSearchQuery(
    { searchParams: search, page, limit: LIMIT, country: ccList?.toString() },
    { skip: !search }
  );
  const slipList = useSelector(getPicksList) || [];

  // ✅ append new players when page changes
  useEffect(() => {
    if (data?.data?.players) {
      console.log("data", page, data.data.players);
      if (page === 1) {
        // setPlayers([]);
        setPlayers(data.data.players);
      } else {
        setPlayers((prev) => [...prev, ...data.data.players]);
      }

      // if fewer items returned than LIMIT, no more pages
      if (data.data.players.length < LIMIT) {
        setHasMore(false);
      } else {
        setHasMore(true);
      }
    }
  }, [data]);

  const loadMorePlayers = () => {
    console.log("loadMorePlayers", isFetching, hasMore);
    if (!isFetching && hasMore) {
      setPage((prev) => prev + 1);
    }
  };

  // Reset pagination when search changes
  useEffect(() => {
    setPage(1);
    setHasMore(true);
  }, [search]);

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
        onEndReached={loadMorePlayers} // ✅ pagination hook
        onEndReachedThreshold={0.5}
        contentContainerStyle={{
          paddingBottom: slipList.length > 0 ? hp("7%") : undefined,
        }}
        ListFooterComponent={
          isFetching && page > 1 ? (
            <QSLoader RStyle={{ alignSelf: "center" }} isLoading />
          ) : null
        }
        style={{ flex: 1, marginVertical: hp("0.5%") }}
      />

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
