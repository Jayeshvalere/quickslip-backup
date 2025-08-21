// import React from "react";
// import { View } from "react-native";
// // import PayPal from "expo-paypal";
// import { useState } from "react";
// import { hp } from "@services/dimension";
// import RNPaypal from "react-native-paypal-lib";

// const PaymentScreen = () => {
//   const [amount, setAmount] = useState("");

//   const sendPayment = async (startProcess: any) => {
//     if (amount === null) {
//       alert("Please enter amount");
//       return;
//     }
//     startProcess();
//   };

//   const onPayPalPress = () => {
//     RNPaypal.paymentRequest({
//       clientId: "sandbox_client_id",
//       acceptCreditCards: false,
//       currency: "BRL",
//       description: "Payment Description",
//       environment: RNPaypal.ENVIRONMENT.SANDBOX,
//       intent: RNPaypal.INTENT.SALE,
//       price: 100,
//     })
//       .then((response) => {})
//       .catch((error) => {});
//   };

//   return (
//     <View style={{ backgroundColor: "red" }}>
//       {/* <PayPal

//         popupContainerStyle={{ alignSelf: "center", top: hp("10%") }}
//         onPress={(startProcess: any) => sendPayment(startProcess)}
//         title="Submit"
//         buttonStyles={{ marginTop: 200 }}
//         btnTextStyles={{}}
//         amount={23}
//         success={(a: any) => {
//           console.log(a);
//         }}
//         failed={(a: any) => {
//           console.log(a);
//         }}
//       /> */}
//     </View>
//   );
// };

// export default PaymentScreen;
