import React, { useCallback, useEffect, useState } from "react";
import { StatusBar } from "expo-status-bar";
import { StyleSheet, View, Image } from "react-native";
import * as SplashScreen from "expo-splash-screen";
import { AppFonts } from "@services/constants/fontCustom";
import { Images } from "@services/images";
import { hp, wp } from "@services/constants/dimension";
import { useDispatch } from "react-redux";
import { setRefreshToken, setToken, setUser } from "@redux/slices/authSlice";
import { Functions } from "@services/utils/functions";
import Appcolors from "@services/constants/colors";
import { Appstyles } from "@services/constants/stylesApp";
import { Utils } from "@services/utils/utils";
import { Route } from "@navigation/screens";
import Navigations from "@navigation/navigator";

const MainApp = () => {
  const [appIsReady, setAppIsReady] = useState(false);
  const [isLoading, setLoading] = useState(true);
  const [ScreentoNav, setScreentoNav] = useState(Route.Login);
  const dispatch = useDispatch();

  useEffect(() => {
    prepare();
    userCheck();
  }, []);

  const userCheck = async () => {
    const token = await Functions._getToken();
    if (token) {
      dispatch(setToken(token));
      setScreentoNav(Route.DrawerTab);
    }

    const reftoken = await Functions._getRefreshToken();
    if (reftoken) {
      dispatch(setRefreshToken(reftoken));
    }

    const user = await Functions._getUserData();
    if (user) {
      dispatch(setUser(user));
    }
    setLoading(false);
  };

  const prepare = async () => {
    try {
      await AppFonts();
      await new Promise((resolve) => setTimeout(resolve, 2000));
    } catch (e) {
      // console.warn(e);
    } finally {
      setAppIsReady(true);
    }
  };

  const onLayoutRootView = useCallback(async () => {
    if (appIsReady) {
      await SplashScreen.hideAsync();
    }
  }, [appIsReady]);

  const LoadApp = () => {
    return (
      <View style={{ flex: 1 }}>
        <StatusBar
          style="light"
          translucent={true}
          backgroundColor={Appcolors.black}
        />
        <Image source={Images.splash} style={styles.loadContainer} />
      </View>
    );
  };

  const LoadMainApp = () => {
    return (
      <View style={{ flex: 1 }} onLayout={onLayoutRootView}>
        <StatusBar
          style="light"
          translucent={true}
          backgroundColor={Appcolors.black}
        />
        <Navigations toScreen={ScreentoNav} />
      </View>
    );
  };

  if (isLoading || !appIsReady) {
    return LoadApp();
  } else {
    return LoadMainApp();
  }
};

const styles = StyleSheet.create({
  loadContainer: {
    height: hp("100%"),
    width: wp("100%"),
    resizeMode: "contain",
  },
  button: {
    ...Appstyles.flexDirectionRowAlignItem,
    gap: wp("3%"),
    marginBottom: Utils?.isIOS ? wp("6%") : wp("4%"),
    marginHorizontal: wp("5%"),
  },
  contain: {
    flex: 1,
    marginHorizontal: wp("4%"),
    justifyContent: "center",
    gap: hp("2%"),
  },
});

export default MainApp;
