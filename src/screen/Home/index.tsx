import React, { useCallback, useEffect, useMemo, useState } from "react";
import { StyleSheet, View } from "react-native";
import { Layout } from "@component/layout";
import { LeagueList } from "./league";
import { PlayerStatDetail } from "@component/modal/player";
import { useGetPlayerListQuery, useGetSportsLeagueQuery } from "@api/lobby";
import { hp } from "@services/dimension";
import { QSLoader } from "@component/loader";
import { PicksAbsolute } from "@component/absolute/picks";
import { useSelector } from "react-redux";
import { getIsSelectWagerLoading, getPicksList } from "@redux/picks";
import { getUser } from "@redux/authSlice";
import { useFocusEffect } from "@react-navigation/native";
import PlayersPlaceBet from "@component/placeBet";
import { Appstyles } from "@services/stylesApp";
import { useGetProfileQuery } from "@api/profile";
import { SheetManager } from "react-native-actions-sheet";
import { getCcList } from "@redux/country";
import { Loading } from "@services/hooks";
import { updatedData } from "@services/hooks";

const LobbyScreen = (props: any) => {
  const [visible, setVisible] = useState(false);
  const [reloading, setReLoad] = useState(false);
  const [initialLoad, setInitialLoad] = useState(true);

  const [selectedPlayer, setSelectedPlayer] = useState({});
  const [leagueId, setLeagueId] = useState("");

  const ccList = useSelector(getCcList) || [];
  const slipList = useSelector(getPicksList) || [];
  const user = useSelector(getUser) || [];

  const [players, setPlayers] = useState([]);
  const [leagues, setLeagues] = useState([]);

  const { refetch: getProfile } = useGetProfileQuery(user?._id);
  // const freshPlayers = players; // state updated from refetchP
  // useValidSlips(freshPlayers, "home");

  const leagueParams = useMemo(() => {
    return "?country=" + ccList?.toString();
  }, [ccList]);

  const {
    data,
    isFetching: leagueFetch,
    refetch,
    error,
  } = useGetSportsLeagueQuery(leagueParams, {
    // skip: ccList.length < 1,
  });

  const { isFetching, refetch: refetchP } = useGetPlayerListQuery(leagueId, {
    skip: !leagueId,
  });

  const isSelectWagerLoading = useSelector(getIsSelectWagerLoading);

  // const RefetchData = useCallback(() => {
  //   // if (ccList?.length > 0) {
  //   refetch().then(async (res) => {
  //     setLeagues(res?.data?.data || []);
  //     if (initialLoad) {
  //       setLeagueId(res?.data?.data?.[0]?.leagueId);
  //       setInitialLoad(false);
  //     }
  //   });
  //   if (leagueId) getPlayers();
  //   getProfile();
  //   // } else {
  //   //   SheetManager.show("country-sheet");
  //   // }
  // }, [ccList]);

  const RefetchData = useCallback(() => {
    refetch().then(async (res) => {
      setLeagues(res?.data?.data || []);
      if (initialLoad) {
        const firstLeagueId = res?.data?.data?.[0]?.leagueId;
        if (firstLeagueId) {
          setLeagueId(firstLeagueId); // ⬅️ triggers useEffect below
        }
        setInitialLoad(false);
      } else if (leagueId) {
        getPlayers(); // ⬅️ only runs when leagueId already exists
      }
    });

    getProfile();
  }, [leagueId, initialLoad, refetch, getProfile, ccList]);

  useFocusEffect(
    useCallback(() => {
      // call once on focus
      RefetchData();

      // call every 5 minutes
      const interval = setInterval(() => {
        RefetchData();
      }, 5 * 60 * 1000);

      // cleanup
      return () => clearInterval(interval);
    }, [RefetchData])
  );

  const getPlayers = () => {
    refetchP()
      .then((res) => {
        setPlayers(updatedData(res?.data?.data || []));
      })
      .catch(() => setPlayers([]))
      .finally(() => setReLoad(false));
  };

  useEffect(() => {
    if (leagueId) {
      getPlayers();
    }
  }, [leagueId]);

  // useFocusEffect(RefetchData);

  const handleLeaguePress = (leagueID: any) => {
    setReLoad(true);
    if (leagueID === leagueId) {
      getPlayers();
    } else {
      setPlayers([]);
      setLeagueId(leagueID);
    }
  };

  // const PlayerData = useMemo(() => {
  //   return players
  //     .map((player: any) => ({
  //       ...player,
  //       stat: player?.stat?.filter((el: any) => el?.isVisible),
  //     }))
  //     .filter((player) => player?.stat?.length > 0);
  // }, [players]);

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
        // data={PlayerData}
        contentContainerStyle={{
          paddingBottom: slipList.length > 0 ? hp("7%") : undefined,
        }}
      />
      {isSelectWagerLoading ? <Loading visible={isSelectWagerLoading} /> : null}

      {leagues.length < 1 || players?.length < 1 ? (
        <View style={Appstyles.loader}>
          <QSLoader
            RStyle={{ alignSelf: "center" }}
            isLoading={isFetching || leagueFetch || reloading}
            message={
              leagues.length < 1
                ? "No  Sport's League found"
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
