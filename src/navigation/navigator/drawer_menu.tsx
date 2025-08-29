import React from "react";
import { createDrawerNavigator } from "@react-navigation/drawer";
import { DrawerNavigationOptions } from "@react-navigation/drawer";
import CustomDrawerContent from "../component/side_menu";
import { hp } from "@services/constants/dimension";
import { drawerScreens } from "../screens";
import { Utils } from "@services/utils/utils";

const Drawer = createDrawerNavigator();
const screenOptions: DrawerNavigationOptions = {
  headerShown: false,
  drawerType: "front",
  drawerStyle: { marginTop: Utils.isIOS ? hp("12%") : hp("10%") },
};

const MyDrawer: React.FC = () => (
  <Drawer.Navigator
    screenOptions={screenOptions}
    drawerContent={(props) => <CustomDrawerContent {...props} />}
    backBehavior={"history"}
  >
    {drawerScreens.map((screen) => (
      <Drawer.Screen
        key={screen.name}
        name={screen.name}
        component={screen.component}
      />
    ))}
  </Drawer.Navigator>
);

export default MyDrawer;
