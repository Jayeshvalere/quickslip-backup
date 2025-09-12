import "react-native-gesture-handler";
import React, { useEffect } from "react";
import { LogBox } from "react-native";
import { Provider } from "react-redux";
import { STORE } from "@redux/store";
import MainApp from "./src";
import Appcolors from "@services/colors";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import * as Updates from "expo-updates";
import { LinearGradient } from "expo-linear-gradient";
import Toast from "react-native-toast-message";
import NetInfo from "@react-native-community/netinfo";
import { ErrorToast } from "@component/toast";
import { SheetProvider } from "react-native-actions-sheet";
import "@component/modal/actionSheet/sheet";
import { WagerManager } from "@component/WagerManager";

LogBox.ignoreLogs(["new NativeEventEmitter"]);
LogBox.ignoreAllLogs();

export default function App() {
  if (__DEV__) {
    import("./ReactotronConfig");
  }
  async function onFetchUpdateAsync() {
    try {
      const update = await Updates?.checkForUpdateAsync();
      if (update?.isAvailable) {
        await Updates?.fetchUpdateAsync();
        await Updates?.reloadAsync();
      }
    } catch (error) {}
  }

  useEffect(() => {
    onFetchUpdateAsync();
    const unsubscribe = NetInfo.addEventListener((state) => {
      if (!state.isConnected) {
        ErrorToast(
          "No Internet Connection",
          "Please check your internet connection and try again."
        );
      }
    });

    return () => {
      unsubscribe();
    };
  }, []);

  return (
    <Provider store={STORE}>
      <WagerManager />
      <LinearGradient colors={Appcolors.bgGd} style={{ flex: 1 }}>
        <GestureHandlerRootView style={{ flex: 1 }}>
          <SheetProvider>
            <MainApp />
            <Toast />
          </SheetProvider>
        </GestureHandlerRootView>
      </LinearGradient>
    </Provider>
  );
}
