import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { Pressable, StyleSheet, TextInput, View } from "react-native";
import { hp, wp } from "@services/dimension";
import Appcolors from "@services/colors";
import { MyText } from "@component/text";
import fontSize from "@services/fontSize";
import { fonts } from "@services/fontCustom";
import { LinearGradient } from "expo-linear-gradient";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Utils } from "@services/utils";
import MySwitch from "@component/switch";
import { MyTextInput } from "@component/textInput";
import { MyButton } from "@component/button";
import { SlipSubmitted } from "@component/modal/slipSubmitted";
import { useSelector } from "react-redux";
import {
  getEditPickValue,
  getIsSelectWagerLoading,
  getPicksList,
  getWagerData,
} from "@redux/picks";
import { ErrorToast } from "@component/toast";
import { useCreateSlipMutation, useEditSlipMutation } from "@api/slip";
import { useSelectWagerMutation } from "@api/slip";
import { getUser } from "@redux/authSlice";
import { useIsFocused } from "@react-navigation/native";
import { InputStyle } from "@services/stylesApp";
import NetInfo from "@react-native-community/netinfo";
import { DotIndicator } from "react-native-indicators";

export const SelectWager = (props: any) => {
  const { navigation, route } = props;
  const [isConnected, setIsConnected] = useState(true);
  const inputRef = useRef<any>(null);
  const isEdit = route?.params?.type === "edit";
  const isCreate = route?.params?.type === "create";
  const id = route?.params?.data?._id;

  const insets = useSafeAreaInsets();
  const user = useSelector(getUser) || {};
  const slipList = useSelector(getPicksList) || [];
  const editPickValue = useSelector(getEditPickValue) || {};
  // const [selectWager, { data: wager, error }] = useSelectWagerMutation<any>();
  const wager = useSelector(getWagerData);
  const [createSlip, { isLoading }] = useCreateSlipMutation<any>();
  const [editSlip, { isLoading: isEditing }] = useEditSlipMutation<any>();
  const pBottom = Utils.isAndroid ? hp("2%") : insets.bottom;
  const [safePlay, setSafePlay] = useState(false);
  const [entryamount, setEntryAmount] = useState("20");
  const [visible, setVisible] = useState(false);
  const fullValue = parseFloat(wager?.data?.full_play || "0");
  const safeValue = parseFloat(wager?.data?.safe_play || "0");
  const isFocus = useIsFocused();
  const isSelectWagerLoading = useSelector(getIsSelectWagerLoading);
  const [safeFullPlayArray, setSafeFullPlayArray] = useState<any[]>([]);
  const setEditableValue = () => {
    setEntryAmount((editPickValue?.entryAmount ?? 0).toString());
    setSafePlay(editPickValue?.playingType === "safe_play");
  };
  useEffect(() => {
    // getWager();
    if (isEdit) {
      setEditableValue();
    } else if (isCreate && entryamount === "0") {
      setEntryAmount("20");
    }
  }, [isFocus]);

  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener((state: any) => {
      setIsConnected(state?.isConnected);
    });
    return () => unsubscribe();
  }, []);

  // const playerData = useMemo(() => {
  //   return slipList.map((el: any) => ({
  //     _id: el._id,
  //     lable_name: el.lable_name,
  //     lable_value: el.lable_value,
  //     updated_value: el.updated_value,
  //     type: el.type,
  //   }));
  // }, [slipList]);

  // const getWager = useCallback(() => {
  //   const payload = { numberOfPlayer: playerData.length, playerData };
  //   selectWager(payload);
  // }, [playerData]);
  const calculateSafePlayPayout = (
    fullPlayPayout: number,
    slipLength: number
  ) => {
    const fullPayout = parseFloat(fullPlayPayout);

    if (slipLength === 3) {
      return [
        {
          label: "3 correct wins",
          payout: (fullPayout - (fullPayout * 50.5) / 100).toFixed(2),
        },
        {
          label: "2 correct wins",
          payout: (fullPayout - (fullPayout * 83.5) / 100).toFixed(2),
        },
      ];
    }

    if (slipLength === 4) {
      return [
        {
          label: "4 correct wins",
          payout: (fullPayout - (fullPayout * 41.5) / 100).toFixed(2),
        },
        {
          label: "3 correct wins",
          payout: (fullPayout - (fullPayout * 90.5) / 100).toFixed(2),
        },
      ];
    }

    if (slipLength === 5) {
      return [
        {
          label: "5 correct wins",
          payout: (fullPayout - (fullPayout * 51.5) / 100).toFixed(2),
        },
        {
          label: "4 correct wins",
          payout: (fullPayout - (fullPayout * 91.5) / 100).toFixed(2),
        },
        {
          label: "3 correct wins",
          payout: (fullPayout - (fullPayout * 98.5) / 100).toFixed(2),
        },
      ];
    }

    if (slipLength === 6) {
      return [
        {
          label: "6 correct wins",
          payout: (fullPayout - (fullPayout * 39.5) / 100).toFixed(2),
        },
        {
          label: "5 correct wins",
          payout: (fullPayout - (fullPayout * 95.5) / 100).toFixed(2),
        },
        {
          label: "4 correct wins",
          payout: (fullPayout - (fullPayout * 98.5) / 100).toFixed(2),
        },
      ];
    }

    return [];
  };

  const uniquePlayerIDs = useMemo(() => {
    return new Set(slipList.map((el: any) => el._id));
  }, [slipList]);

  const payout = useMemo(() => {
    const value = parseFloat(entryamount);
    if (isNaN(value) || value <= 0) return "0";
    const fullPlayPayout = parseFloat(
      (value * fullValue).toFixed(2)
    ).toString();
    console.log("fullPlayPayout", safePlay, slipList.length);
    if (safePlay && slipList.length > 2 && slipList.length < 7) {
      setSafeFullPlayArray([]);
      const safePlayPayoutArray = calculateSafePlayPayout(
        parseFloat(fullPlayPayout),
        slipList.length
      );
      const safePlayPayout = safePlayPayoutArray[0]?.payout;
      setSafeFullPlayArray(safePlayPayoutArray);
      return safePlayPayout;
    } else {
      setSafeFullPlayArray([]);
      setSafeFullPlayArray([
        {
          label: slipList.length + " correct wins",
          payout: fullPlayPayout,
        },
      ]);
      return fullPlayPayout;
    }
  }, [entryamount, safePlay, fullValue, slipList]);

  const payload = useMemo(() => {
    let pwager = wager?.data;
    let pyt = parseFloat(payout);
    let safePlayWValue = pwager?.safe_play_wager_value ?? "0";
    let safePlayPayout = (pyt * parseFloat(safePlayWValue)).toString();
    let safePlayMaxPlayer = pwager?.safe_play_max_number_of_player;
    return {
      userId: user?._id,
      slipData: slipList,
      playingType: safePlay ? "safe_play" : "full_play",
      entryAmount: entryamount,
      totalPayout: payout,
      numberOfPlayer: slipList.length,
      wagerValue: (safePlay ? safeValue : fullValue).toString() + "x",
      safe_play_max_number_of_player: safePlay ? safePlayMaxPlayer : "0",
      safe_play_payout: safePlay ? safePlayPayout : "0",
      safeFullPlayArray: safeFullPlayArray,
    };
  }, [
    wager,
    entryamount,
    payout,
    slipList,
    safePlay,
    safeValue,
    fullValue,
    safeFullPlayArray,
  ]);

  const handleSubmit = () => {
    if (!isConnected) {
      ErrorToast("No network connection.", "Please try again when connected.");
      return;
    }
    if (uniquePlayerIDs.size < 2)
      ErrorToast("Please select at least two different players.");
    else if (entryamount == "0")
      ErrorToast("Please enter entry amount to submit slip.");
    else if (payout == "0") ErrorToast("Payout must be more than 0.");
    // else if (fullValue > 10) ErrorToast("Full play must be less than 10.");
    // else if (safeValue > 10) ErrorToast("Safe play must be less than 10.");
    else if (isSelectWagerLoading)
      ErrorToast("Please wait for the wager to load.");
    else {
      // (isEdit ? editSlip({ ...payload, id }) : createSlip(payload))
      createSlip(payload)
        .then((res: any) => {
          if (res.error) {
            let message = res?.error?.data?.message;
            let msg = message || res?.error?.error || "Error";
            ErrorToast(msg);
          } else {
            if (isEdit) navigation.goBack();
            else setVisible(true);
          }
        })
        .catch((err) =>
          ErrorToast(err?.data?.message || err?.error || "Error")
        );
    }
  };

  return (
    <LinearGradient
      colors={Appcolors.wagercardgd}
      style={[styles.container, { paddingBottom: pBottom }]}
    >
      <View style={styles.headtxt}>
        <MyText
          size={fontSize.large}
          color={Appcolors.black}
          style={{ fontFamily: fonts.Medium }}
        >
          Select Wager
        </MyText>
      </View>
      <View style={{}}>
        <View style={[styles.switchCont, { marginHorizontal: wp("5%") }]}>
          {isSelectWagerLoading ? (
            <DotIndicator
              style={{ maxWidth: wp("20%"), alignSelf: "center" }}
              color={Appcolors.green}
              size={6}
            />
          ) : (
            <MyText
              color={!safePlay ? Appcolors.green : Appcolors.graydisable}
              style={{ fontFamily: fonts.SemiBold }}
            >
              {fullValue}X FULL PLAY
              {/* FULL PLAY */}
            </MyText>
          )}
          <MySwitch
            disabled={!(slipList.length > 2 && slipList.length < 7)}
            isEnabled={safePlay}
            setIsEnabled={setSafePlay}
          />
          <MyText
            color={safePlay ? Appcolors.primary : Appcolors.graydisable}
            style={{ fontFamily: fonts.SemiBold }}
          >
            {/* {safeValue}X SAFE PLAY */}
            SAFE PLAY
          </MyText>
        </View>
        <View
          style={{
            height: 1,
            backgroundColor: Appcolors.grayline,
            marginTop: 8,
          }}
        />
        <View
          style={{
            alignItems: "center",
            marginHorizontal: wp("5%"),
          }}
        >
          {safeFullPlayArray?.map((item: any, index: any) => (
            <MyText
              key={index}
              color={Appcolors.white}
              style={{ fontFamily: fonts.SemiBold, marginBottom: 4 }}
            >
              {item?.label?.toUpperCase()}: ${item?.payout}
            </MyText>
          ))}
        </View>
        <View
          style={{
            height: 1,
            backgroundColor: Appcolors.grayline,
          }}
        />
      </View>
      <View style={[styles.switchCont, { marginHorizontal: wp("5%") }]}>
        <Pressable
          onPress={() => inputRef?.current?.focus()}
          style={{ flex: 1 }}
        >
          <MyTextInput
            newInPut={
              <TextInput
                value={entryamount}
                onChangeText={(text: any) => {
                  const numericValue = text.replace(/[^0-9]/g, "");
                  if (numericValue) setEntryAmount(`${parseInt(numericValue)}`);
                  else setEntryAmount(text);
                }}
                allowFontScaling={false}
                ref={inputRef}
                keyboardType={"number-pad"}
                onFocus={() => {
                  if (entryamount === "0") setEntryAmount("");
                }}
                onBlur={() => {
                  if (entryamount === "") setEntryAmount("0");
                }}
                style={[
                  InputStyle.input,
                  { ...styles.textinp, color: Appcolors.white },
                ]}
                maxLength={10}
              />
            }
            toplable={"Entry Amount"}
            currency={"$"}
            textInputStyle={styles.textinp}
            labelStyle={{ color: Appcolors.white }}
            inputContainer={{ ...styles.inpCon, borderColor: Appcolors.white }}
          />
        </Pressable>
        <View style={{ flex: 1 }}>
          <MyTextInput
            editable={false}
            value={payout}
            toplable={"Total Payout"}
            currency={"$"}
            keyboardType={"number-pad"}
            textInputStyle={{ ...styles.textinp, color: Appcolors.yellowl }}
            inputContainer={{
              ...styles.inpCon,
              borderColor: Appcolors.yellowl,
            }}
            labelStyle={{ color: Appcolors.yellowl }}
          />
        </View>
      </View>
      <View style={{ marginHorizontal: wp("5%"), marginTop: hp("1%") }}>
        <MyButton
          isLoading={isLoading || isEditing || isSelectWagerLoading}
          onPress={handleSubmit}
          name={(isEdit ? "edit" : "submit") + " slip"}
          LGStyle={{ height: hp("5%") }}
        />
      </View>
      <SlipSubmitted {...props} visible={visible} setVisible={setVisible} />
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
  },
  headtxt: {
    backgroundColor: Appcolors.yellow,
    paddingVertical: wp("1%"),
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
    alignItems: "center",
  },
  switchCont: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginTop: hp("1%"),
    gap: wp("4%"),
  },
  textinp: { fontFamily: fonts.Bold, flex: undefined },
  inpCon: { height: hp("5%"), paddingHorizontal: wp("2%") },
});
