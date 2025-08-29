import React from "react";
import { View, StyleSheet } from "react-native";
import { MyText } from "@component/common/text";
import Appcolors from "@services/constants/colors";
import { hp, wp } from "@services/constants/dimension";
import { fonts } from "@services/constants/fontCustom";
import Modal from "react-native-modal";
import { MyButton } from "@component/common/button";
import { AnimatView, slide } from "@component/common/animation";
import { Route } from "@navigation/screens";
import { navigating } from "@navigation/navigate";

interface DepositSuccessProps {
  visible: boolean;
  setVisible: (visible: boolean) => void;
}

export const DepositSuccess = (props: DepositSuccessProps) => {
  const { visible, setVisible } = props;
  const onClose = () => setVisible(false);

  return (
    <Modal
      {...props}
      isVisible={visible}
      backdropOpacity={0}
      style={styles.container}
    >
      <View style={[styles.modalContent]}>
        <View style={{}} />
        <AnimatView animation={slide.slideInDown}>
          <MyText style={styles.Htext}>DEPOSIT</MyText>
          <MyText style={[styles.Htext, { marginTop: -hp("2.5%") }]}>
            SUCCESSFUL
          </MyText>
        </AnimatView>

        <View style={{ gap: hp("2%"), marginHorizontal: wp("10%") }}>
          <MyButton
            onPress={() => {
              onClose();
              navigating.reset(Route.Wallet, {}, Route.BottomTab);
            }}
            LGColor={Appcolors.greenbtngd}
            name={"VIEW WALLET"}
          />
          <MyButton
            onPress={() => {
              onClose();
              navigating.reset(Route.Home, {}, Route.BottomTab);
            }}
            LGColor={Appcolors.whitebtngd}
            name={"VIEW LOBBY"}
          />
        </View>
        <View style={{ marginBottom: hp("12%") }} />
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: undefined,
    margin: undefined,
  },
  modalContent: {
    backgroundColor: "rgba(0, 0, 0, 0.85)",
    justifyContent: "center",
    gap: hp("2%"),
    flex: 1,
  },
  Htext: {
    fontSize: 64,
    textAlign: "center",
    color: Appcolors.secondary,
    fontFamily: fonts.ExtraBoldItalic,
  },
});
