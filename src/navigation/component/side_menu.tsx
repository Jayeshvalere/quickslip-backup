import React, { useState, useCallback } from "react";
import { StyleSheet, View } from "react-native";
import { hp, wp } from "@services/constants/dimension";
import { useSelector } from "react-redux";
import { getToken, getUser } from "@redux/slices/authSlice";
import { fonts } from "@services/constants/fontCustom";
import fontSize from "@services/constants/fontSize";
import colors from "@services/constants/colors";
import { LinearGradient } from "expo-linear-gradient";
import { DrawerContentScrollView, DrawerItem } from "@react-navigation/drawer";
import { Utils } from "@services/utils/utils";
import { Route } from "@navigation/screens";
import AlertModal from "@component/features/modal/alertModal";
import { Functions } from "@services/utils/functions";
import { navigating } from "@navigation/navigate";
import { useDeleteAccountMutation, useLogoutMutation } from "@api/auth";

export default function CustomDrawerContent(props: any) {
  const { state, descriptors, navigation } = props;
  const [modalVisible, setModalVisible] = useState(false);
  const [modalType, setModalType] = useState("");
  const token = useSelector(getToken);
  const user = useSelector(getUser);
  const [deleteAccount, { isLoading }] = useDeleteAccountMutation();
  const [logout, { isLoading: isLogoutLoading }] = useLogoutMutation();

  const handleNavigation = useCallback(
    (routeName: string, index: number) => {
      if (index === 1 && !token) {
        navigation.navigate(routeName);
      } else if (index === 0) {
        navigation.navigate(routeName, { screen: Route.Home });
      } else {
        navigation.navigate(routeName);
      }
    },
    [navigation, token]
  );

  const handlePress = useCallback(
    (route: any, index: number) => {
      const event = navigation.emit({
        type: "tabPress",
        target: route.key,
      });
      if (!event.defaultPrevented) {
        handleNavigation(route.name, index);
      }
    },
    [navigation, handleNavigation]
  );

  const renderDrawerItems = () => {
    return state.routes.map((route: any, index: number) => {
      const { options } = descriptors[route.key];
      const isFocused = state.index === index;
      const label =
        options.tabBarLabel !== undefined
          ? options.tabBarLabel
          : options.title !== undefined
          ? options.title
          : route.name;
      // const excludedIndices = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14];
      const excludedIndices = [10, 11, 12, 13, 14];
      if (!excludedIndices.includes(index)) {
        const marginT = Utils.isIOS ? -hp("5%") : -hp("2.5%");
        const marginTop = index === 0 ? marginT : undefined;

        return (
          <View key={index} style={{ marginTop }}>
            <View style={styles.labelCont}>
              <DrawerItem
                label={label}
                allowFontScaling={false}
                labelStyle={{
                  ...styles.label,
                  color: isFocused ? colors.primary : colors.white,
                }}
                onPress={() => handlePress(route, index)}
              />
            </View>
            {index !== state.routes.length - 15 && <View style={styles.line} />}
          </View>
        );
      }
      return null;
    });
  };

  // const handleModalAction = async () => {
  //   setModalVisible(false);
  //   const payload = { userId: user?._id };

  //   if (modalType === "logout") {
  //     await logout(payload);
  //   } else {
  //     await deleteAccount(payload);
  //   }
  //   await Functions._logout();
  //   navigation.closeDrawer();
  //   navigating.reset(Route.Login, {});
  // };
  const handleModalAction = async () => {
    setModalVisible(false);
    try {
      const payload = { userId: user?._id };

      if (modalType === "logout") {
        logout(payload).catch(console.error);
      } else {
        deleteAccount(payload).catch(console.error);
      }
      await Functions._logout();

      navigation.closeDrawer();
      navigating.reset(Route.Login, {});
    } catch (error) {
      console.error("Logout error:", error);
      navigation.closeDrawer();
      navigating.reset(Route.Login, {});
    }
  };

  return (
    <LinearGradient colors={colors.bgGd} style={styles.container}>
      <DrawerContentScrollView
        {...props}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollViewContainer}
        style={styles.scrollView}
      >
        {renderDrawerItems()}

        {token ? (
          <>
            <View style={styles.line} />
            <View style={styles.labelCont}>
              <DrawerItem
                label="Delete Account"
                labelStyle={styles.label}
                onPress={() => {
                  setModalVisible(true);
                  setModalType("delete");
                }}
              />
            </View>
            <View style={styles.line} />
            <View style={styles.labelCont}>
              <DrawerItem
                label="Logout"
                labelStyle={styles.label}
                onPress={() => {
                  setModalVisible(true);
                  setModalType("logout");
                }}
              />
            </View>
          </>
        ) : null}

        <AlertModal
          disabled={isLogoutLoading || isLoading}
          message={
            modalType === "logout"
              ? "Are you sure?\nYou want to sign out?"
              : "Are you sure?\nYou want to delete your account?"
          }
          buttonBtn={modalType === "logout" ? "Sign Out" : "Delete"}
          modalVisible={modalVisible}
          setModalVisible={setModalVisible}
          cancelButtonAction={() => setModalVisible(false)}
          signOutButtonAction={handleModalAction}
        />
      </DrawerContentScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scrollView: { flex: 1 },
  scrollViewContainer: { paddingBottom: hp("4%") },
  labelCont: {
    marginHorizontal: wp("1%"),
    marginVertical: -hp("0.5%"),
  },
  label: {
    color: colors.white,
    fontFamily: fonts.Regular,
    fontSize: fontSize.medium,
    width: wp("50%"),
    textTransform: "uppercase",
  },
  line: {
    height: wp("0.3%"),
    backgroundColor: colors.grayBorder,
    marginHorizontal: wp("5%"),
  },
});
