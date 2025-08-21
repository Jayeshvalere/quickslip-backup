import { useFetchLocationMutation } from "@api/location";
import { setCoordinate } from "@redux/country";
import * as Location from "expo-location";
import { useDispatch } from "react-redux";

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
        console.log("Location sent successfully:", response);
      } catch (error) {
        console.error("Error sending location:", error);
      }
    }
    return location;
  };

  return { getCurrentLocation, isLoading, error, data };
};
