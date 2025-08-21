import React from "react";
import { View, StyleSheet, Pressable } from "react-native";
import Appcolors from "@services/colors";
import { hp, wp } from "@services/dimension";
import { fonts } from "@services/fontCustom";
import Modal from "react-native-modal";
import BankList from "@component/bank";
import { MyText } from "@component/text";
import { Feather } from "@expo/vector-icons";

export const SelectBank = (props: any) => {
  const { visible, setVisible, onSelect, check, setCheck } = props;
  const onClose = () => setVisible(false);

  const selectFunc = (el: any) => {
    if (onSelect) onSelect(el);
    onClose();
  };

  const checkFunc = (item: any) => {
    setCheck(item);
    selectFunc(item);
  };

  return (
    <Modal
      {...props}
      isVisible={visible}
      backdropOpacity={0}
      onBackdropPress={onClose}
      onBackButtonPress={onClose}
      style={styles.container}
    >
      <View style={[styles.modalContent]}>
        <MyText style={{ textAlign: "center", marginTop: hp("1%") }}>
          Select Bank Account
        </MyText>
        <BankList
          {...props}
          onSelect={(el: any) => {
            return (
              <Pressable onPress={setCheck ? () => checkFunc(el) : undefined}>
                <Feather
                  name={check?._id === el?._id ? "check-square" : "square"}
                  size={24}
                  color={Appcolors.primary}
                />
              </Pressable>
            );
          }}
          onAdd={onClose}
          onPress={selectFunc}
        />
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: undefined,
    margin: undefined,
    marginTop: hp("25%"),
  },
  modalContent: {
    backgroundColor: Appcolors.bgGd[1],
    borderTopLeftRadius: 40,
    borderTopRightRadius: 40,
    justifyContent: "center",
    gap: hp("1%"),
    flex: 1,
  },
  Htext: {
    fontSize: 64,
    textAlign: "center",
    color: Appcolors.secondary,
    fontFamily: fonts.ExtraBoldItalic,
  },
});
