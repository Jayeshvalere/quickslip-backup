import React from "react";
import { Layout } from "@component/common/layout";
import { Route } from "@navigation/screens";
import BankList from "@component/features/bank";

const BankScreen = (props: any) => {
  const { navigation } = props;

  return (
    <Layout {...props} label={"Bank Details"}>
      <BankList
        {...props}
        onPress={(item: any) =>
          navigation.navigate(Route.BankAddUp, {
            type: "UPDATE",
            bankId: item?._id,
          })
        }
      />
    </Layout>
  );
};

export default BankScreen;
