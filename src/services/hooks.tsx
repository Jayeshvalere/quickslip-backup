import { useFetchLocationMutation } from "@api/location";
import { setCoordinate } from "@redux/country";
import * as Location from "expo-location";
import { useDispatch, useSelector } from "react-redux";
import { useEffect, useMemo } from "react";
import { useSelectWagerMutation } from "@api/slip";
import { setWagerData, getWagerData, getWagerItemsList } from "@redux/picks";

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

  const [selectWager] = useSelectWagerMutation<any>();

  const wagerDataKey = useMemo(
    () =>
      wagerItemsList
        .map((el: any) => `${el._id}-${el.updated_value}-${el.type}`)
        .join("|"),
    [wagerItemsList]
  );

  useEffect(() => {
    if (wagerItemsList.length === 0) {
      dispatch(setWagerData(null));
      return;
    }

    const timer = setTimeout(async () => {
      try {
        const playerData = wagerItemsList.map(
          ({ _id, lable_name, lable_value, updated_value, type }: any) => ({
            _id,
            lable_name,
            lable_value,
            updated_value,
            type,
          })
        );
        const result = await selectWager({
          numberOfPlayer: playerData.length,
          playerData,
        }).unwrap();

        if (result?.data) {
          dispatch(setWagerData(result));
        }
      } catch (err) {
        console.error("Wager fetch error:", err);
      }
    }, 400); // debounce delay (ms)

    return () => clearTimeout(timer); // cleanup old timer
  }, [wagerDataKey, dispatch, selectWager]);

  return wagerData;
};

