import React, { useCallback, useState } from "react";
import { StyleSheet, View } from "react-native";
import { Layout } from "@component/common/layout";
import { useContactUsQuery } from "@api/cms";
import { useFocusEffect } from "@react-navigation/native";
import { QSLoader } from "@component/common/loader";
import WebView from "react-native-webview";
import { htmlCode } from "@services/utils/functions";

const ContactUsScreen = (props: any) => {
  const { navigation, route } = props;
  const [data, setData] = useState("");
  const { refetch, isFetching } = useContactUsQuery();

  const RefetchData = useCallback(() => {
    refetch().then(async (res) => setData(res?.data?.data || ""));
  }, []);
  useFocusEffect(RefetchData);

  return (
    <Layout {...props} label={"Contact Us"}>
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

export default ContactUsScreen;

const styles = StyleSheet.create({
  container: {},
});
