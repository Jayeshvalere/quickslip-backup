import { useFetchLocationMutation } from "@api/location";
import { setCoordinate } from "@redux/country";
import * as Location from "expo-location";
import { useDispatch, useSelector } from "react-redux";
import { useEffect, useMemo } from "react";
import { useSelectWagerMutation } from "@api/slip";
import {
  setWagerData,
  getWagerData,
  getWagerItemsList,
  setIsSelectWagerLoading,
} from "@redux/picks";
import { ActivityIndicator, StyleSheet, View } from "react-native";
import { Modal } from "react-native";
import Appcolors from "./colors";

export const useLocation = () => {
  const [fetchLocation, { isLoading, error, data }] =
    useFetchLocationMutation();
  const dispatch = useDispatch();

  const getCurrentLocation = async () => {
    let { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== "granted") {
      alert("Permission to access location was denied");
      return;
    }

    let location = await Location.getCurrentPositionAsync({});
    if (location?.coords) {
      const { latitude, longitude } = location.coords;
      dispatch(setCoordinate({ latitude, longitude }));

      try {
        const response = await fetchLocation({
          latitude: latitude?.toString(),
          longitude: longitude?.toString(),
        }).unwrap();
      } catch (error) {
        console.error("Error sending location:", error);
      }
    }
    return location;
  };

  return { getCurrentLocation, isLoading, error, data };
};

// Hook that only calls API when wagerItemsList changes
export const useWagerData = () => {
  const dispatch = useDispatch();
  const wagerItemsList = useSelector(getWagerItemsList) || [];
  const wagerData = useSelector(getWagerData);

  const [selectWager, { isLoading: isSelectWagerLoading }] =
    useSelectWagerMutation<any>();
  const wagerDataKey = useMemo(
    () =>
      wagerItemsList
        .map((el: any) => `${el._id}-${el.updated_value}-${el.type}`)
        .join("|"),
    [wagerItemsList]
  );

  useEffect(() => {
    dispatch(setIsSelectWagerLoading(isSelectWagerLoading));
  }, [isSelectWagerLoading, dispatch]);

  useEffect(() => {
    if (wagerItemsList.length < 2) {
      dispatch(setWagerData(null));
      return;
    }

    const handler = setTimeout(async () => {
      try {
        const result = await selectWager({ wagerItemsList }).unwrap();
        if (result?.data) {
          dispatch(setWagerData(result));
        }
      } catch (err) {
        console.error("Wager fetch error:", err);
      }
    }, 400); // debounce 400ms

    return () => clearTimeout(handler); // cancel if items change quickly

    //fetchWager();
  }, [wagerDataKey, dispatch, selectWager, wagerItemsList]);

  return wagerData;
};

export const Loading = ({ visible }: { visible: boolean }) => {
  return (
    <Modal
      transparent={true} // This is key for transparency
      animationType="none"
      visible={visible}
      onRequestClose={() => {}} // Required for Android
    >
      <View style={styles.modalBackground}>
        <View style={styles.activityIndicatorWrapper}>
          <ActivityIndicator size="small" color={Appcolors.primary} />
        </View>
      </View>
    </Modal>
  );
};
const styles = StyleSheet.create({
  modalBackground: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(0, 0, 0, 0.5)", // Semi-transparent black background
  },
  activityIndicatorWrapper: {
    height: 100,
    width: 100,
    borderRadius: 10,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
});



export const updatedData = (data: any) => {
  return data?.map((player: any) => {
    const updatedStats = player?.stat?.map((stat: any) => {
      let newLabel = stat?.market_name;

      if (newLabel === "Player Bases") {
        newLabel = "Total Bases";
      } else if (newLabel?.startsWith("Player ")) {
        newLabel = newLabel?.replace("Player ", "");
      }

      return {
        ...stat,
        market_name: newLabel,
      };
    });

    return {
      ...player,
      stat: updatedStats,
    };
  });
};

