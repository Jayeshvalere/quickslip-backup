import React from "react";
import { View, StyleSheet, Image } from "react-native";
import { MyText } from "@component/common/text";
import Appcolors from "@services/constants/colors";
import { hp, wp } from "@services/constants/dimension";
import { fonts } from "@services/constants/fontCustom";
import Modal from "react-native-modal";
import { GradientText } from "@component/common/text/gradient";
import { Images } from "@services/images";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Utils } from "@services/utils/utils";
import { MyButton } from "@component/common/button";
import { AnimatView, flip, slide, zoom } from "@component/common/animation";
import { Route } from "@navigation/screens";
import { useDispatch } from "react-redux";
import { clearPickData } from "@redux/slices/picks";
import { navigating } from "@navigation/navigate";

interface SlipSubmittedProps {
  visible: boolean;
  setVisible: (visible: boolean) => void;
  navigation: any; // We'll fix navigation types later
}

export const SlipSubmitted = (props: SlipSubmittedProps) => {
  const { visible, setVisible, navigation } = props;
  const onClose = () => setVisible(false);
  const insets = useSafeAreaInsets();
  const pBottom = Utils.isAndroid ? hp("2%") : insets.bottom;
  const dispatch = useDispatch();

  return (
    <Modal
      {...props}
      isVisible={visible}
      style={{ justifyContent: undefined, margin: undefined }}
    >
      <View style={[styles.modalContent, { paddingBottom: pBottom }]}>
        <AnimatView animation={slide.slideInDown}>
          <GradientText height={hp("12%")} style={styles.htxt} text={"Slip"} />
          <GradientText
            height={hp("12%")}
            style={{ ...styles.htxt, marginTop: -hp("2%") }}
            text={"Submitted"}
          />
        </AnimatView>

        <AnimatView animation={flip.flipInX} duration={3000}>
          <Image source={Images.submit} style={styles.image} />
        </AnimatView>

        <AnimatView animation={zoom.zoomIn} duration={3000}>
          <MyText style={styles.mTxt}>
            {"Congrats!\nyou're that much closer\nto hitting it big!"}
          </MyText>
        </AnimatView>

        <AnimatView animation={slide.slideInDown}>
          <View style={styles.slipCont}>
            <View style={{ flex: 1 }}>
              <MyButton
                onPress={() => {
                  onClose();
                  dispatch(clearPickData());
                  navigating.reset(Route.SlipList, {}, Route.BottomTab);
                }}
                LGColor={Appcolors.yellowbtngd}
                name={"view slip"}
              />
            </View>
            <View style={{ flex: 1 }}>
              <MyButton
                onPress={() => {
                  onClose();
                  dispatch(clearPickData());
                  navigating.reset(Route.Home, {}, Route.BottomTab);
                }}
                name={"lobby"}
              />
            </View>
          </View>
        </AnimatView>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalContent: {
    paddingTop: Utils.isAndroid ? hp("4%") : hp("6.5%"),
    backgroundColor: "rgba(0, 0, 0, 0.7)",
    justifyContent: "space-between",
    flex: 1,
  },
  htxt: {
    fontSize: 80,
    fontFamily: fonts.Bold,
    textAlign: "center",
  },
  image: {
    height: hp("50%"),
    width: wp("90%"),
    resizeMode: "contain",
    alignItems: "center",
    marginTop: -hp("15%"),
  },
  mTxt: {
    fontFamily: fonts.BoldItalic,
    textAlign: "center",
    fontSize: 35,
    letterSpacing: 0.1,
    lineHeight: 33,
  },
  slipCont: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: hp("1%"),
    gap: wp("4%"),
    marginHorizontal: wp("5%"),
  },
});
