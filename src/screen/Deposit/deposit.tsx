import React, { useCallback, useEffect, useRef, useState } from "react";
import { FlatList, StyleSheet, View } from "react-native";
import Appcolors from "@services/constants/colors";
import { hp, wp } from "@services/constants/dimension";
import { fonts } from "@services/constants/fontCustom";
import { MyButton } from "@component/common/button";
import { MyTextInput } from "@component/common/textInput";
import { Ionicons } from "@expo/vector-icons";
import { useVerifyPromoCodeMutation } from "@api/promo";
import { useSelector } from "react-redux";
import { getUser } from "@redux/slices/authSlice";
import { ErrorToast } from "@component/common/toast";
import { MyText } from "@component/common/text";

const DepositAmount = (props: any) => {
  const { promo, setPromo, amount, setAmount, customAmt } = props;
  const { setCustomAmt, promoCode, promoVerify, setPromoVerify } = props;
  const user = useSelector(getUser) || {};
  const [verifyPromoCode, { isLoading }] = useVerifyPromoCodeMutation<any>();

  useEffect(() => {
    if (promoCode) {
      promoCode(promoVerify?.promoCode);
    }
  }, [promoVerify]);

  const handlePromoVerify = () => {
    const payload = { userId: user?._id, promoCode: promo };
    try {
      verifyPromoCode(payload)
        .then((res: any) => {
          if (res?.error) {
            ErrorToast(
              res?.error?.data?.message || res?.error?.error || "Error"
            );
          } else {
            setPromoVerify(res?.data?.data);
            // SuccessToast(res?.data?.message || "Successfully verified");
          }
        })
        .catch((err) =>
          ErrorToast(err?.data?.message || err?.error || "Error")
        );
    } catch (error) {}
  };

  const promoMsg = promoVerify
    ? `PROMO APPLIED - ${promoVerify?.promoCodeDiscount}% ${promoVerify?.promoCodeDiscription}`
    : "";

  return (
    <View>
      {/* <View style={styles.staticAmt}> */}

      <FlatList
        data={["5", "10", "20", "100"]}
        overScrollMode="never"
        numColumns={2}
        keyExtractor={(item: any, index: number) => item + index}
        showsVerticalScrollIndicator={false}
        renderItem={({ item: el, index }: any) => {
          return (
            <View
              key={el}
              style={{
                flex: 1,
                marginLeft: index % 2 ? wp("1.5%") : 0,
                marginRight: index % 2 ? 0 : wp("1.5%"),
                marginTop: hp("1.5%"),
              }}
            >
              <MyButton
                onPress={() => {
                  setAmount(el);
                  setCustomAmt("");
                }}
                LGColor={amount !== el ? Appcolors.transparentgd : undefined}
                LGStyle={amount !== el ? styles.unselect : undefined}
                name={"$" + el}
                nameStyle={
                  amount !== el ? { color: Appcolors.white } : undefined
                }
              />
            </View>
          );
        }}
      />
      {/* </View> */}
      <MyTextInput
        value={customAmt}
        keyboardType={"numeric"}
        onChangeText={(text) => {
          setCustomAmt(text);
          setAmount("");
        }}
        placeholder={"ENTER CUSTOM AMOUNT"}
        placeholderTextColor={Appcolors.white}
        textInputStyle={{ fontFamily: fonts.Regular }}
        // container={{ flex: 1, marginTop: hp("2%") }}
        container={{ marginTop: hp("2%") }}
        numberOfLines={1}
        multiline={true}
      />
      <View
        style={{ flexDirection: "row", gap: wp("3%"), marginTop: -hp("0.5") }}
      >
        <MyTextInput
          value={promo}
          onChangeText={(text) => {
            setPromo(text);
            setPromoVerify(null);
          }}
          placeholder={"ENTER PROMO CODE"}
          placeholderTextColor={Appcolors.yellowl}
          textInputStyle={{
            fontFamily: fonts.Regular,
            color: promoVerify ? Appcolors.green : Appcolors.white,
          }}
          container={{ flex: 1, marginTop: 0 }}
          inputContainer={{
            borderColor: promoVerify
              ? Appcolors.green
              : promo
              ? Appcolors.grayinput
              : Appcolors.yellowl,
            borderWidth: promo ? wp("0.3%") : wp("0.2%"),
          }}
          numberOfLines={1}
          multiline={true}
        />
        <MyButton
          isLoading={isLoading}
          disable={promo == "" || promoVerify?.promoCode != undefined}
          onPress={handlePromoVerify}
          LGColor={
            promoVerify
              ? [Appcolors.green, Appcolors.green]
              : promo
              ? undefined
              : Appcolors.transparentgd
          }
          LGStyle={promo ? styles.sel : styles.unsel}
          name={
            <Ionicons
              name={promoVerify ? "checkmark" : "arrow-up"}
              size={40}
              color={
                promoVerify
                  ? undefined
                  : promo
                  ? Appcolors.black
                  : Appcolors.grayline
              }
            />
          }
          nameStyle={{ color: Appcolors.white }}
        />
      </View>
      {promoVerify ? (
        <MyText
          color={Appcolors.green}
          style={{ textAlign: "center", marginTop: -hp("2%") }}
        >
          {promoMsg}
        </MyText>
      ) : null}
    </View>
  );
};

export default DepositAmount;

const styles = StyleSheet.create({
  staticAmt: {
    flexWrap: "wrap",
    flexDirection: "row",
    gap: wp("4%"),
    marginTop: hp("2%"),
  },
  unselect: {
    borderWidth: wp("0.3%"),
    borderColor: Appcolors.grayinput,
  },
  unsel: {
    borderWidth: wp("0.3%"),
    borderColor: Appcolors.grayinput,
    paddingHorizontal: wp("2%"),
  },
  sel: {
    borderWidth: wp("0.3%"),
    borderColor: Appcolors.transparentgd[1],
    paddingHorizontal: wp("2%"),
  },
});
