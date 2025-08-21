// import { useStripe } from "@stripe/stripe-react-native";
// import { Alert } from "react-native";

// const usePaymentGateway = () => {
//   const { initPaymentSheet, presentPaymentSheet } = useStripe();

//   const initializePaymentSheet = async (price: any) => {
//     try {
//       const myHeaders = new Headers();
//       myHeaders.append("jwtToken", "123");
//       myHeaders.append("Content-Type", "application/json");

//       const json = { price };
//       const response = await fetch("YOUR_API_ENDPOINT", {
//         body: JSON.stringify(json),
//         method: "POST",
//         headers: myHeaders,
//       });

//       const { data } = await response.json();
//       console.log("createPaymentLink====================================");
//       console.log(data);
//       console.log("====================================");

//       const config = {
//         merchantDisplayName: "Quickslip, Inc.",
//         customerId: data?.customerId,
//         customerEphemeralKeySecret: data?.ephemeralKey,
//         paymentIntentClientSecret: data?.payment_intent,
//         // Comment out Google Pay and Apple Pay to disable them
//         // googlePay: { merchantCountryCode: "US", testEnv: true },
//         // applePay: { merchantCountryCode: "US", testEnv: true },
//         defaultBillingDetails: { name: "" },
//       };

//       const { error } = await initPaymentSheet(config);
//       console.log("initPaymentSheet error====================================");
//       console.log(error);
//       console.log("====================================");

//       if (!error) {
//         await openPaymentSheet();
//       } else {
//         alert("Unable to create PaymentSheet");
//       }
//     } catch (error) {
//       console.log("error====================================");
//       console.log(error);
//       console.log("====================================");
//     }
//   };

//   const openPaymentSheet = async () => {
//     const result = await presentPaymentSheet();
//     console.log("result====================================");
//     console.log(result);
//     console.log("====================================");

//     if (result?.error) {
//       Alert.alert("Payment failed", result.error.message);
//     } else {
//       Alert.alert("Success", "Your Subscription is confirmed!");
//     }
//   };

//   return { initializePaymentSheet };
// };

// export default usePaymentGateway;

// import React from "react";
// import { Button, View } from "react-native";
// import usePaymentGateway from "./usePaymentGateway";

// const SomeScreen = () => {
//   const { initializePaymentSheet } = usePaymentGateway();

//   const handlePayment = () => {
//     // Call the function with the desired price
//     initializePaymentSheet("10.00");
//   };

//   return (
//     <View>
//       <Button title="Pay with Apple Pay" onPress={handlePayment} />
//     </View>
//   );
// };

// export default SomeScreen;
