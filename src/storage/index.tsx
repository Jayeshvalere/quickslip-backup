import AsyncStorage from "@react-native-async-storage/async-storage";
import { Platform } from "react-native";

export const AsyncKey = {
  token: "token",
  userData: "userData",
  refreshToken: "refreshToken",
};

export const storeData = async (name: any, value: any) => {
  try {
    await AsyncStorage.setItem(name, value);
  } catch (e) {}
};

export const storeDataJson = async (name: any, value: any) => {
  try {
    const jsonValue = JSON.stringify(value);
    await AsyncStorage.setItem(name, jsonValue);
  } catch (e) {}
};

export const getData = async (name: any) => {
  try {
    const value = await AsyncStorage.getItem(name);
    if (value !== null) {
      return value;
    } else {
      return "";
    }
  } catch (e) {}
};

export const getDataJson = async (name: any) => {
  try {
    const jsonValue = await AsyncStorage.getItem(name);
    return jsonValue != null ? JSON.parse(jsonValue) : null;
  } catch (e) {}
};

export const removeData = async (key: any) => {
  try {
    await AsyncStorage.removeItem(key);
  } catch (e) {}
};

export const getAllKeys = async () => {
  try {
    await AsyncStorage.getAllKeys();
  } catch (e) {}
};

export const clearStoragebyMkey = async (keys: any) => {
  //Note: keys must be in Array form like ["key1","key2"]
  try {
    await AsyncStorage.multiRemove(keys);
  } catch (e) {}
};

export const clearStoragebyKeys = async () => {
  try {
    await AsyncStorage.getAllKeys().then(
      async (keys) => await AsyncStorage.multiRemove(keys)
    );
  } catch (e) {}
};

export const clearStorage = async () => {
  try {
    await AsyncStorage.clear();
  } catch (e) {}
};

export const allClearStorage = async () => {
  const asyncStorageKeys = await AsyncStorage.getAllKeys();
  if (asyncStorageKeys.length > 0) {
    if (Platform.OS === "android") {
      await AsyncStorage.clear();
    } else {
      await AsyncStorage.multiRemove(asyncStorageKeys);
    }
  }
};
