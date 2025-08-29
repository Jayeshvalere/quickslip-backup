import React, { useCallback, useEffect, useMemo, useState } from "react";
import { StyleSheet, View } from "react-native";
import { Layout } from "@component/common/layout";
import { LeagueList } from "./league";
import { PlayerStatDetail } from "@component/features/modal/player";
import { useGetPlayerListQuery, useGetSportsLeagueQuery } from "@api/lobby";
import { hp } from "@services/constants/dimension";
import { QSLoader } from "@component/common/loader";
import { PicksAbsolute } from "@component/features/absolute/picks";
import { useSelector } from "react-redux";
import { getPicksList } from "@redux/slices/picks";
import { getUser } from "@redux/slices/authSlice";
import { useFocusEffect } from "@react-navigation/native";
import PlayersPlaceBet from "@component/features/placeBet";
import { Appstyles } from "@services/constants/stylesApp";
import { useGetProfileQuery } from "@api/profile";
import { SheetManager } from "react-native-actions-sheet";
import { getCcList } from "@redux/slices/country";

const LIMIT = 20; // 🔹 how many players per page

const LobbyScreen = (props: any) => {
  const [visible, setVisible] = useState(false);
  const [selectedPlayer, setSelectedPlayer] = useState({});
  const [leagueId, setLeagueId] = useState("");

  const [page, setPage] = useState(1); // ✅ pagination page
  const [players, setPlayers] = useState<any[]>([]);
  const [leagues, setLeagues] = useState<any[]>([]);
  const [hasMore, setHasMore] = useState(true);

  const ccList = useSelector(getCcList) || [];
  const slipList = useSelector(getPicksList) || [];
  const user = useSelector(getUser) || [];

  const { refetch: getProfile } = useGetProfileQuery(user?._id);

  const leagueParams = useMemo(() => {
    return "?country=" + ccList?.toString();
  }, [ccList]);

  const {
    data,
    isFetching: leagueFetch,
    refetch,
  } = useGetSportsLeagueQuery(leagueParams);

  const {
    data: playerData,
    isFetching,
    refetch: refetchP,
  } = useGetPlayerListQuery(
    { leagueID: leagueId, page, limit: LIMIT },
    { skip: !leagueId }
  );

  // ✅ append new players when page changes
  useEffect(() => {
    console.log("playerData", playerData);
    if (playerData?.data) {
      if (page === 1) {
        setPlayers(playerData.data);
      } else {
        setPlayers((prev) => [...prev, ...playerData.data]);
      }

      // if fewer items returned than LIMIT, no more pages
      if (playerData.data.length < LIMIT) {
        setHasMore(false);
      } else {
        setHasMore(true);
      }
    }
  }, [playerData]);

  const RefetchData = useCallback(() => {
    refetch().then((res) => {
      setLeagues(res?.data?.data || []);
      if (!leagueId && res?.data?.data?.[0]) {
        setLeagueId(res?.data?.data?.[0]?.leagueId);
      }
    });
    getProfile();
  }, [ccList]);

  useFocusEffect(RefetchData);

  const handleLeaguePress = (leagueID: any) => {
    console.log("leagueID", leagueID);
    setPlayers([]);
    setPage(1);
    setLeagueId(leagueID);
  };

  const loadMorePlayers = () => {
    console.log("loadMorePlayers", isFetching, hasMore);
    if (!isFetching && hasMore) {
      setPage((prev) => prev + 1);
    }
  };

  return (
    <Layout {...props}>
      <View>
        <LeagueList
          {...props}
          onPressLocation={() => SheetManager.show("country-sheet")}
          onPressFilter={() => SheetManager.show("league-sheet")}
          onPress={handleLeaguePress}
          data={leagues}
          id={leagueId}
          initialId={data?.data?.[0]?._id}
        />
      </View>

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
      />

      {leagues.length < 1 || players?.length < 1 ? (
        <View style={Appstyles.loader}>
          <QSLoader
            RStyle={{ alignSelf: "center" }}
            isLoading={isFetching || leagueFetch}
            message={
              leagues.length < 1
                ? "No Sport's League found"
                : "No Players Available"
            }
          />
        </View>
      ) : null}

      <PlayerStatDetail
        selectData={selectedPlayer}
        visible={visible}
        setVisible={setVisible}
      />

      {slipList.length > 0 ? <PicksAbsolute {...props} /> : null}
    </Layout>
  );
};

export default LobbyScreen;

const styles = StyleSheet.create({
  container: { flex: 1, marginTop: -hp("20%") },
});
