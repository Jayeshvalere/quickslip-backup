import React, { useCallback, useMemo, useState } from "react";
import { Image, StyleSheet, Text, View } from "react-native";
import { KeyboardAwareLayout } from "@component/common/layout";
import { hp, wp } from "@services/constants/dimension";
import MyScrollView from "@component/common/myscroll";
import { MyTextInput } from "@component/common/textInput";
import { MyButton } from "@component/common/button";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Utils } from "@services/utils/utils";
import { Images } from "@services/images";
import { useAddbankMutation, useBankDetailsQuery } from "@api/bank";
import { useUpdatebankMutation } from "@api/bank";
import { useFocusEffect } from "@react-navigation/native";
import { ErrorToast, SuccessToast } from "@component/common/toast";
import { useSelector } from "react-redux";
import { getUser } from "@redux/slices/authSlice";
import { QSLoader } from "@component/common/loader";

const BankAddUpScreen = (props: any) => {
  const { navigation, route } = props;
  const type = route?.params?.type || "ADD";
  const bankId = route?.params?.bankId;
  const fromScreen = route?.params?.screenName || "";
  const [bankName, setBankName] = useState("");
  const [accountNumber, setAccountNumber] = useState("");
  const [holderName, setHolderName] = useState("");
  const [ibanNumber, setIbanNumber] = useState("");
  const insets = useSafeAreaInsets();
  const paddingBottom = Utils.isIOS ? insets.bottom : wp("4%");
  const user = useSelector(getUser);
  const [addbank, { isLoading }] = useAddbankMutation();
  const [updatebank, { isLoading: isUpdating }] = useUpdatebankMutation();
  const { refetch, isFetching, error } = useBankDetailsQuery(bankId, {
    skip: !bankId,
  });

  const RefetchData = useCallback(() => {
    if (bankId) {
      refetch().then(async (res) => {
        if (res?.data) {
          if (res?.data?.status === "success") {
            const data = res?.data?.data;
            setBankName(data?.bankName);
            setAccountNumber(data?.accountNumber);
            setHolderName(data?.accountHolderName);
            setIbanNumber(data?.IBANCode);
          }
        }
      });
    }

    return () => {
      setBankName("");
      setAccountNumber("");
      setHolderName("");
      setIbanNumber("");
    };
  }, [bankId, refetch]);
  useFocusEffect(RefetchData);

  const payload = useMemo(() => {
    return {
      userId: user?._id,
      bankName: bankName,
      accountNumber: accountNumber,
      accountHolderName: holderName,
      IBANCode: ibanNumber,
    };
  }, [bankName, accountNumber, holderName, ibanNumber]);

  const handleSubmit = () => {
    if (!bankName || !accountNumber || !holderName || !ibanNumber) {
      ErrorToast("All fields are required.");
      return;
    }
    (type === "UPDATE" ? updatebank({ ...payload, bankId }) : addbank(payload))
      .then((res: any) => {
        if (res.error) {
          let message = res?.error?.data?.message;
          let msg = message || res?.error?.error || "Error";
          ErrorToast(msg);
        } else {
          SuccessToast(res?.data?.message || `Successfully ${type}`);
          if (!fromScreen) navigation.goBack();
          else navigation.navigate(fromScreen, { mode: "BankSelect" });
        }
      })
      .catch((err) => ErrorToast(err?.data?.message || err?.error || "Error"));
  };

  return (
    <KeyboardAwareLayout
      {...props}
      label={type === "ADD" ? type + " Bank" : "Bank Details"}
    >
      {(error || isFetching) && type === "UPDATE" ? (
        <QSLoader
          RStyle={{ alignSelf: "center", flex: 1, justifyContent: "center" }}
          isLoading={isFetching}
          message={"No Details Found"}
        />
      ) : (
        <>
          <MyScrollView contentContainerStyle={styles.container}>
            <Image source={Images.bank} style={styles.image} />
            <MyTextInput
              value={bankName}
              onChangeText={(text) => setBankName(text.replace(/^\s+/, ""))}
              label={"Bank Name"}
            />
            <MyTextInput
              value={accountNumber}
              onChangeText={(text) =>
                setAccountNumber(text.replace(/^\s+/, ""))
              }
              label={"Account Number"}
            />
            <MyTextInput
              value={holderName}
              onChangeText={(text) => setHolderName(text.replace(/^\s+/, ""))}
              label={"Account Holder Name"}
            />
            <MyTextInput
              value={ibanNumber}
              onChangeText={(text) => setIbanNumber(text.replace(/^\s+/, ""))}
              label={"IBAN Number"}
            />
          </MyScrollView>
          <View style={{ marginHorizontal: wp("10%"), paddingBottom }}>
            <MyButton
              onPress={handleSubmit}
              disable={isFetching}
              isLoading={isLoading || isUpdating}
              name={type}
              style={{ marginTop: hp("8%") }}
            />
          </View>
        </>
      )}
    </KeyboardAwareLayout>
  );
};

export default BankAddUpScreen;

const styles = StyleSheet.create({
  container: { paddingTop: hp("4%"), paddingHorizontal: wp("12%") },
  image: {
    height: wp("15%"),
    width: wp("15%"),
    alignSelf: "center",
    marginBottom: hp("2%"),
  },
});
