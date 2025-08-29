import React, { useEffect, useRef, useState } from "react";
import { Image, Keyboard, Pressable, StyleSheet, View } from "react-native";
import Appcolors from "@services/constants/colors";
import { hp, wp } from "@services/constants/dimension";
import { MyText } from "@component/common/text";
import { Appstyles } from "@services/constants/stylesApp";
import { Images } from "@services/images";
import { Fontisto, MaterialCommunityIcons } from "@expo/vector-icons";
import { PAYMENT_MODE } from "@services/utils/utils";
import { SelectBank } from "@component/features/modal/selectBank";
import { useIsFocused } from "@react-navigation/native";

interface PaymentMethodProps {
  Method?: (type: string) => void;
  onBank?: (bank: BankItem) => void;
  route?: any; // We'll fix route types later
}

interface BankItem {
  _id: string;
  bankName: string;
  accountNumber: string;
}

const styles = StyleSheet.create({
  container: { marginTop: hp("2.5%"), gap: hp("1.3%"), marginBottom: hp("3%") },
  imgView: {
    height: wp("9%"),
    width: wp("16%"),
    borderWidth: wp("0.3%"),
    borderColor: Appcolors.white,
    borderRadius: 5,
    justifyContent: "center",
  },
  image: {
    height: wp("8%"),
    width: wp("10%"),
    alignSelf: "center",
    resizeMode: "contain",
  },
  line: { height: wp("0.2%"), backgroundColor: Appcolors.grayIcon },
  flexView: {
    flexDirection: "row",
    alignItems: "center",
    gap: wp("3%"),
  },
});

const data = [
  {
    id: 0,
    name: "CREDIT CARD/DEBIT CARD",
    type: PAYMENT_MODE[0],
    image: (
      <Image
        source={Images.visa}
        style={[styles.image, { width: wp("15%"), resizeMode: undefined }]}
      />
    ),
  },
  {
    id: 1,
    name: "APPLEPAY",
    type: PAYMENT_MODE[1],
    image: <Image source={Images.applepay} style={styles.image} />,
  },
  {
    id: 2,
    name: "BANK ACCOUNT",
    type: PAYMENT_MODE[2],
    image: (
      <Image
        source={Images.bank}
        style={[styles.image, { height: wp("6%") }]}
      />
    ),
  },
];

const PaymentMethod = (props: PaymentMethodProps) => {
  const { Method, onBank, route } = props;
  const [modalVisible, setModalVisible] = useState(false);
  const [select, setSelect] = useState(null);
  const [bankdetails, setBankDetails] = useState<any>(null);
  const isFocus = useIsFocused();

  useEffect(() => {
    if (route?.params?.mode === "BankSelect" && isFocus) {
      setModalVisible(true);
    }
  }, [isFocus]);

  return (
    <View style={styles.container}>
      {data.map((el: any) => {
        return (
          <>
            <View key={el.id} style={Appstyles.flexDirectionRowSpaceBt}>
              <Pressable
                onPress={() => {
                  setSelect(el.id);
                  if (Method) Method(el.type);
                  if (Keyboard.isVisible()) Keyboard.dismiss();
                  if (el.id === 2) {
                    setModalVisible(true);
                    setSelect(null);
                  } else setBankDetails(null);
                }}
                style={styles.flexView}
              >
                <Fontisto
                  name={
                    (el.id !== 2 && select === el.id) ||
                    (el.id === 2 && bankdetails?._id)
                      ? "radio-btn-active"
                      : "radio-btn-passive"
                  }
                  size={16}
                  color={Appcolors.white}
                />
                <View>
                  <MyText>{el.name}</MyText>
                  {bankdetails && el.id === 2 ? (
                    <MyText size={14} color={Appcolors.secondary}>
                      {bankdetails?.bankName?.substring(0, 20)} ****{" "}
                      {bankdetails?.accountNumber?.slice(-4)}
                    </MyText>
                  ) : null}
                </View>
              </Pressable>
              <View style={[styles.imgView]}>{el.image}</View>
            </View>
            {el.id !== 2 ? <View style={styles.line} /> : null}
          </>
        );
      })}
      <SelectBank
        {...props}
        setCheck={setBankDetails}
        check={bankdetails}
        visible={modalVisible}
        setVisible={setModalVisible}
        onSelect={(el: any) => {
          setBankDetails(el);
          if (onBank) onBank(el);
        }}
      />
    </View>
  );
};

export default PaymentMethod;
