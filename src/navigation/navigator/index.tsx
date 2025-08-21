import * as React from "react";
import { createNavigationContainerRef } from "@react-navigation/native";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { Route, stackScreens } from "../screens";

const Stack = createNativeStackNavigator();
export const navigationRef: any = createNavigationContainerRef();

interface AppProps {
  toScreen?: string;
}

function Navigations(props: AppProps) {
  const { toScreen } = props;
  const [initial, setInitial] = React.useState(toScreen || Route.Login);
  const name = navigationRef.current?.getCurrentRoute()?.name || "";

  return (
    <NavigationContainer
      ref={navigationRef}
      onStateChange={() => setInitial(name)}
      onReady={() => setInitial(name)}
    >
      <Stack.Navigator
        initialRouteName={initial}
        screenOptions={{ headerShown: false, animation: "none" }}
      >
        {stackScreens.map((screen) => (
          <Stack.Screen
            key={screen.name}
            name={screen.name}
            component={screen.component}
          />
        ))}
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default Navigations;
