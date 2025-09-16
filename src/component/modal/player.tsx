import React, { useState } from "react";
import { View, StyleSheet, Pressable } from "react-native";
import { MyText } from "@component/text";
import { EvilIcons, MaterialIcons } from "@expo/vector-icons";
import Appcolors from "@services/colors";
import { hp, wp } from "@services/dimension";
import { fonts } from "@services/fontCustom";
import Modal from "react-native-modal";
import { useGetPlayerDetailQuery } from "@api/lobby";
import { QSLoader } from "@component/loader";

interface PlayerStatDetailProps {
  visible: boolean;
  setVisible: (visible: boolean) => void;
  selectData: any;
}

export const PlayerStatDetail = (props: PlayerStatDetailProps) => {
  const { visible, setVisible, selectData } = props;
  const onClose = () => setVisible(false);
  const { data, isFetching, error } = useGetPlayerDetailQuery(
    // selectData.playerID || ""
    selectData?.playerId || ""
  );
  // const name = selectData?.name || "-";
  const name = selectData?.playerName || "-";
  const role = selectData?.role;
  // const teamSName = selectData?.teamShortName || "-";
  const teamSName = selectData?.teamName || "-";
  const text1 = `${name || "-"}${role ? " (" + role + ")" : ""} - ${
    teamSName || "-"
  }`;

  return (
    <Modal
      {...props}
      backdropOpacity={0.5}
      isVisible={visible}
      onBackdropPress={onClose}
    >
      <View style={styles.modalContent}>
        <MyText style={styles.hTxt}>{text1} - LAST 5 GAMES</MyText>
        <Pressable onPress={onClose} style={styles.closeIcon}>
          <MaterialIcons name="close" color={Appcolors.white} size={16} />
        </Pressable>

        {Object.keys(data?.data?.stats || {})?.length < 1 ? (
          <QSLoader
            RStyle={{ marginTop: hp("2%") }}
            isLoading={isFetching}
            message={"No data found"}
          />
        ) : null}
        <View style={{ marginVertical: wp("1%") }} />
        <View style={{ marginHorizontal: wp("5%"), gap: wp("1%") }}>
          {Object.entries(data?.data?.stats || {})
            .slice(0, 5)
            .map(([key, value]) => {
              return (
                <View style={{ flexDirection: "row", gap: wp("1%") }}>
                  <MyText
                    color={Appcolors.primary}
                    style={{ fontFamily: fonts.SemiBold }}
                  >
                    {key}:
                  </MyText>
                  <MyText style={{ fontFamily: fonts.SemiBold }}>
                    {String(value).replace(/,$/, "").replace(/,/g, ", ")}
                  </MyText>
                </View>
              );
            })}
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalContent: {
    backgroundColor: Appcolors.black,
    padding: wp("2%"),
    borderRadius: 10,
    borderWidth: wp("0.2%"),
    borderColor: Appcolors.white,
  },
  hTxt: {
    fontFamily: fonts.SemiBold,
    maxWidth: wp("72%"),
    marginLeft: wp("5%"),
    color: Appcolors.yellow,
  },
  closeIcon: {
    position: "absolute",
    right: 0,
    margin: wp("3%"),
    marginRight: wp("4%"),
    borderWidth: 1,
    borderColor: Appcolors.white,
    borderRadius: 100,
    height: wp("5%"),
    width: wp("5%"),
    justifyContent: "center",
    alignItems: "center",
  },
});
