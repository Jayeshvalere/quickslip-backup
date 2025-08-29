import Toast from "react-native-toast-message";

export const SuccessToast = (message: any, msg?: any) => {
  Toast.show({
    type: "success",
    text1: message || "",
    text2: msg || "",
  });
};

export const ErrorToast = (message: any, msg?: any) => {
  Toast.show({
    type: "error",
    text1: message || "",
    text2: msg || "",
  });
};
