import { View, Text, StyleSheet, Pressable } from "react-native";
import React from "react";
import Modal from "react-native-modal";
import Appcolors from "@services/constants/colors";
import { fonts } from "@services/constants/fontCustom";
import fontSize from "@services/constants/fontSize";
import { LinearGradient } from "expo-linear-gradient";
import { hp, wp } from "@services/constants/dimension";
import { DotIndicator } from "react-native-indicators";

interface AlertModalProps {
  modalVisible: boolean;
  message: string;
  disabled?: boolean;
  isLoading?: boolean;
  cancelButtonAction: () => void;
  signOutButtonAction: () => void;
  buttonBtn?: string;
}

const AlertModal: React.FC<AlertModalProps> = (props) => {
  return (
    <Modal
      backdropColor={"rgba(255,255,255,0.1)"}
      isVisible={props.modalVisible}
    >
      <LinearGradient colors={Appcolors.bgGd} style={styles.modalContainer}>
        <Text allowFontScaling={false} style={styles.modalTextColor}>
          {props.message}
        </Text>
        <View style={styles.buttonContainer}>
          <Pressable
            disabled={props.disabled || props.isLoading}
            onPress={props.cancelButtonAction}
            style={styles.cancelButtonContainer}
          >
            <Text allowFontScaling={false} style={styles.cancelButtonText}>
              Cancel
            </Text>
          </Pressable>
          <Pressable
            disabled={props.disabled || props.isLoading}
            onPress={props.signOutButtonAction}
            style={styles.signoutButtonContiner}
          >
            {props.isLoading ? (
              <DotIndicator color={Appcolors.black} size={4} />
            ) : (
              <Text allowFontScaling={false} style={styles.signOutButtonText}>
                {props.buttonBtn || "Ok"}
              </Text>
            )}
          </Pressable>
        </View>
      </LinearGradient>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalContainer: {
    borderRadius: 10,
    alignItems: "center",
    paddingVertical: wp("5%"),
    backgroundColor: Appcolors.black,
    borderWidth: wp("0.1%"),
    borderColor: Appcolors.white,
    gap: hp("4%"),
  },
  buttonContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: wp("10%"),
  },
  modalTextColor: {
    color: Appcolors.white,
    fontSize: fontSize.large,
    fontFamily: fonts.Medium,
    textAlign: "center",
  },
  signoutButtonContiner: {
    height: hp("4%"),
    width: wp("20%"),
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: Appcolors.black,
    borderWidth: 1,
    borderColor: Appcolors.primary,
    borderRadius: 8,
  },
  cancelButtonContainer: {
    height: hp("4%"),
    width: wp("20%"),
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: Appcolors.primary,
    borderWidth: 1,
    borderColor: Appcolors.primary,
    borderRadius: 8,
  },
  signOutButtonText: {
    color: Appcolors.primary,
    fontFamily: fonts.Medium,
    textTransform: "uppercase",
  },
  cancelButtonText: {
    color: Appcolors.black,
    fontFamily: fonts.Medium,
    textTransform: "uppercase",
  },
});

export default AlertModal;
