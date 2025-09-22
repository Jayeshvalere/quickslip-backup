import React, { useEffect, useState } from "react";
import { StyleSheet, View } from "react-native";
import { Layout } from "@component/layout";
import colors from "@services/colors";
import { MyButton } from "@component/button";
import { hp, wp } from "@services/dimension";
import { fonts } from "@services/fontCustom";
import { SlipList } from "./slipList";
import { useGetSlipQuery } from "@api/slip";
import { useSelector } from "react-redux";
import { getUser } from "@redux/authSlice";
import { Appstyles } from "@services/stylesApp";
import { QSLoader } from "@component/loader";
import { useIsFocused } from "@react-navigation/native";
import { useGetProfileQuery } from "@api/profile";

const getButtonColors = (active: boolean) => ({
  LGColor: active ? colors.yellowbtngd : colors.slipBtnGd,
  borderColor: active ? colors.yellowl : colors.white,
  textColor: active ? colors.black : colors.white,
});

const SlipScreen = (props: any) => {
  const { navigation, route } = props;
  const user = useSelector(getUser);
  const [isLoading, setLoading] = useState(true);
  const [isActive, setActive] = useState(true);
  const [allSlips, setAllSlips] = useState([]);
  const param = `${user?._id}/${isActive ? "active" : "recent"}`;
  const { refetch, isFetching } = useGetSlipQuery(param);
  const { refetch: getProfile } = useGetProfileQuery(user?._id);
  const activeColors = getButtonColors(isActive);
  const pastColors = getButtonColors(!isActive);
  const isFocus = useIsFocused();

  useEffect(() => {
    // First fetch on mount / when tab changes
    RefetchData();
    getProfile();

    // Set interval for every 5 minutes (300000 ms)
    const interval = setInterval(() => {
      RefetchData();
      getProfile();
    }, 3 * 60 * 1000);

    // Clear interval when screen unmounts or loses focus
    return () => clearInterval(interval);
  }, [isActive, isFocus]);

  const RefetchData = () => {
    setLoading(true);
    refetch()
      .then(async (res) => setAllSlips(res?.data?.data || []))
      .finally(() => setLoading(false));
  };

  // useEffect(() => {
  //   RefetchData();
  //   getProfile();
  // }, [isActive, isFocus]);

  const onSelect = (type: boolean) => {
    setActive(type);
    setAllSlips([]);
  };

  return (
    <Layout {...props}>
      <View style={styles.buttonCont}>
        <MyButton
          disable={isLoading || isFetching}
          onPress={() => onSelect(true)}
          LGColor={activeColors.LGColor}
          name={"ACTIVE SLIPS"}
          LGStyle={{ ...styles.lgStyle, borderColor: activeColors.borderColor }}
          nameStyle={{ ...styles.nameStyle, color: activeColors.textColor }}
          style={{ flex: 1 }}
        />

        <MyButton
          disable={isLoading || isFetching}
          onPress={() => onSelect(false)}
          name={"PAST SLIPS"}
          LGColor={pastColors.LGColor}
          LGStyle={{ ...styles.lgStyle, borderColor: pastColors.borderColor }}
          nameStyle={{ ...styles.nameStyle, color: pastColors.textColor }}
          style={{ flex: 1 }}
        />
      </View>
      <SlipList {...props} data={allSlips} isActive={isActive} />

      {allSlips.length < 1 ? (
        <View style={Appstyles.loader}>
          <QSLoader
            RStyle={{ alignSelf: "center" }}
            isLoading={isFetching || isLoading}
            message={`No ${isActive ? "Active" : "Past"} slip available`}
          />
        </View>
      ) : null}
    </Layout>
  );
};

export default SlipScreen;

const styles = StyleSheet.create({
  buttonCont: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: hp("1.5%"),
    gap: wp("4%"),
    marginHorizontal: wp("7%"),
    marginBottom: hp("0.5%"),
  },
  lgStyle: {
    height: hp("4%"),
    borderWidth: wp("0.2%"),
    borderColor: colors.white,
  },
  nameStyle: {
    fontSize: 20,
    fontFamily: fonts.Medium,
    marginTop: -wp("0.25%"),
  },
});
