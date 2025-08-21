import React, { useCallback, useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { Layout } from "@component/layout";
import WebView from "react-native-webview";
import { htmlCode } from "@services/functions";
import { useHowToPlayQuery } from "@api/cms";
import { QSLoader } from "@component/loader";
import { useFocusEffect } from "@react-navigation/native";

const HowToPlayScreen = (props: any) => {
  const { navigation, route } = props;
  const [data, setData] = useState("");
  const { refetch, isFetching } = useHowToPlayQuery();

  const RefetchData = useCallback(() => {
    refetch().then(async (res) => setData(res?.data?.data || ""));
  }, []);
  useFocusEffect(RefetchData);

  return (
    <Layout {...props} label={"How to Play"}>
      {!data ? (
        <View style={{ flex: 1, justifyContent: "center" }}>
          <QSLoader
            RStyle={{ alignSelf: "center" }}
            isLoading={isFetching}
            message={"No Data found."}
          />
        </View>
      ) : (
        <WebView
          style={{ flex: 1, backgroundColor: "transparent" }}
          source={{ html: htmlCode(data) }}
        />
      )}
    </Layout>
  );
};

export default HowToPlayScreen;

const styles = StyleSheet.create({
  container: {},
});
