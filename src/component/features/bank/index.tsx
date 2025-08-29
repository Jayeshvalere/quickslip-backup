import React, { useCallback, useState } from "react";
import {
  StyleSheet,
  View,
  FlatList,
  Image,
  Pressable,
  ViewStyle,
} from "react-native";
import Appcolors from "@services/constants/colors";
import { CardLayout } from "@component/common/layout/card";
import { Appstyles } from "@services/constants/stylesApp";
import { MaterialIcons } from "@expo/vector-icons";
import { hp, wp } from "@services/constants/dimension";
import { PlayerText } from "@component/common/text/playerText";
import { Route } from "@navigation/screens";
import { MyButton } from "@component/common/button";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Utils } from "@services/utils/utils";
import { Images } from "@services/images";
import { QSLoader } from "@component/common/loader";
import { UIActivityIndicator } from "react-native-indicators";
import { useSelector } from "react-redux";
import { getUser } from "@redux/slices/authSlice";
import { useBankListQuery, useDeletebankMutation } from "@api/bank";
import { useFocusEffect } from "@react-navigation/native";
import AlertModal from "@component/features/modal/alertModal";

interface BankListProps {
  navigation: any; // We'll fix navigation types later
  onSelect?: (item: BankItem) => React.ReactNode;
  onPress?: (item: BankItem) => void;
  onAdd?: () => void;
  route?: any; // We'll fix route types later
  mainStyle?: ViewStyle;
}

interface BankItem {
  _id: string;
  bankName: string;
  accountNumber: string;
}

const BankList = (props: BankListProps) => {
  const { navigation, onSelect, onPress, onAdd, route, mainStyle } = props;
  const insets = useSafeAreaInsets();
  const marginBottom = Utils.isIOS ? insets.bottom : wp("4%");
  const user = useSelector(getUser);
  const { refetch, isFetching } = useBankListQuery(user?._id);
  const [bankList, setBankList] = useState([]);

  const [modalVisible, setModalVisible] = useState("");
  const [deletebank, { isLoading }] = useDeletebankMutation();

  const handleModalAction = () => {
    deletebank(modalVisible).then(async (res) => {
      if (res?.data) RefetchData();
      else setModalVisible("");
    });
  };

  const RefetchData = useCallback(() => {
    refetch().then(async (res) => {
      setBankList(res?.data?.data || []);
      setModalVisible("");
    });
  }, []);
  useFocusEffect(RefetchData);

  const renderItem = ({ item, index }: { item: BankItem; index: number }) => {
    return (
      <View key={index}>
        <CardLayout
          style={{ paddingVertical: hp("1%") }}
          mainStyle={{ borderColor: Appcolors.transparentgd[1], ...mainStyle }}
        >
          <View style={[Appstyles.flexDirectionRowSpaceBt, { gap: wp("4%") }]}>
            <Pressable
              onPress={onPress ? () => onPress(item) : undefined}
              style={styles.flexView}
            >
              <Image
                source={Images.bank}
                style={{ height: wp("7%"), width: wp("7%") }}
              />
              <PlayerText
                text1={item?.bankName}
                text2={"**** " + item?.accountNumber?.slice(-4)}
                maxWidth={wp("65%")}
                text2Color={Appcolors.secondary}
              />
            </Pressable>

            {onSelect ? (
              onSelect(item)
            ) : (
              <>
                <MaterialIcons
                  onPress={() => onPress(item)}
                  name={"edit"}
                  size={24}
                  color={Appcolors.primary}
                />
                <MaterialIcons
                  onPress={() => setModalVisible(item?._id)}
                  name={"delete"}
                  size={24}
                  color={Appcolors.red}
                />
              </>
            )}
          </View>
        </CardLayout>
      </View>
    );
  };

  return (
    <View style={{ flex: 1 }}>
      <FlatList
        data={bankList}
        overScrollMode="never"
        keyExtractor={(item: any, index: number) => item + index}
        showsVerticalScrollIndicator={false}
        renderItem={renderItem}
        initialNumToRender={10}
        style={{ flex: 1, marginBottom: hp("1%") }}
        ListFooterComponent={
          bankList.length > 0 && isFetching ? (
            <View style={{ marginTop: hp("2%") }}>
              <UIActivityIndicator size={20} color={Appcolors.primary} />
            </View>
          ) : null
        }
      />
      {bankList.length < 1 ? (
        <View style={Appstyles.loader}>
          <QSLoader
            RStyle={{ alignSelf: "center" }}
            isLoading={isFetching}
            message={"No Bank Available"}
          />
        </View>
      ) : null}
      <MyButton
        name={"+ ADD NEW BANK"}
        onPress={() => {
          if (onAdd) onAdd();
          navigation.navigate(Route.BankAddUp, { screenName: route?.name });
        }}
        LGColor={Appcolors.whitebtngd}
        style={{ marginHorizontal: wp("10%"), marginBottom }}
      />

      <AlertModal
        isLoading={isLoading || isFetching}
        message={"Are you sure?\nYou want to delete this bank account?"}
        buttonBtn={"Confirm"}
        modalVisible={modalVisible}
        setModalVisible={setModalVisible}
        cancelButtonAction={() => setModalVisible("")}
        signOutButtonAction={handleModalAction}
      />
    </View>
  );
};

export default BankList;

const styles = StyleSheet.create({
  container: {},
  flexView: {
    flexDirection: "row",
    alignItems: "center",
    gap: wp("6%"),
    flex: 1,
  },
});
