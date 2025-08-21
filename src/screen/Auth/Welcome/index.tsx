import React from "react";
import { Image, StyleSheet, Text, View } from "react-native";
import { AuthLayout } from "@component/layout";
import { hp, wp } from "@services/dimension";
import { MyButton } from "@component/button";
import { Route } from "@navigation/screens";
import { AnimatView, fade } from "@component/animation";
import { Images } from "@services/images";
import Appcolors from "@services/colors";
import { fonts } from "@services/fontCustom";

const WelcomeScreen = (props: any) => {
  const { navigation, route } = props;

  return (
    <AuthLayout {...props}>
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <AnimatView
          animation={fade?.fadeIn}
          duration={3000}
          style={styles.wtxtcontainer}
        >
          <Text allowFontScaling={false} style={styles.wtxt}>
            WELCOME TO
          </Text>
          <Image source={Images.logotext} style={styles.logot} />
        </AnimatView>

        <View style={{ width: wp("65%"), gap: hp("2%"), marginTop: hp("3%") }}>
          <MyButton
            LGColor={Appcolors.whitebtngd}
            onPress={() => navigation.navigate(Route.DrawerTab)}
            name={"VIEW LOBBY"}
          />

          <MyButton
            onPress={() =>
              navigation.navigate(Route.DrawerTab, {
                screen: Route.Deposit,
              })
            }
            name={"DEPOSIT FUNDS"}
          />
        </View>
      </View>
    </AuthLayout>
  );
};

export default WelcomeScreen;

const styles = StyleSheet.create({
  wtxtcontainer: {
    gap: hp("1%"),
    marginBottom: hp("3%"),
    alignItems: "center",
  },
  wtxt: {
    color: Appcolors.white,
    fontSize: 32,
    fontFamily: fonts.Regular,
  },
  logot: {
    height: wp("10%"),
    width: wp("50%"),
    resizeMode: "contain",
  },
});
