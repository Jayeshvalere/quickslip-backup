import React from "react";
import { View, StyleSheet, Pressable } from "react-native";
import Appcolors from "@services/constants/colors";
import { hp, wp } from "@services/constants/dimension";
import { fonts } from "@services/constants/fontCustom";
import Modal from "react-native-modal";
import BankList from "@component/features/bank";
import { MyText } from "@component/common/text";
import { Feather } from "@expo/vector-icons";

interface BankItem {
  _id: string;
  bankName: string;
  accountNumber: string;
}

interface SelectBankProps {
  visible: boolean;
  setVisible: (visible: boolean) => void;
  onSelect?: (item: BankItem) => void;
  check?: BankItem;
  setCheck: any;
}

export const SelectBank = (props: SelectBankProps) => {
  const { visible, setVisible, onSelect, check, setCheck } = props;
  const onClose = () => setVisible(false);

  const selectFunc = (el: BankItem) => {
    if (onSelect) onSelect(el);
    onClose();
  };

  const checkFunc = (item: BankItem) => {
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
          onSelect={(el: BankItem) => {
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
