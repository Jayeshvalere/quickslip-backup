import { Platform } from "react-native";
import { hp } from "./dimension";
import { BASE_URL } from "./apiList";
import Config from "react-native-config";

export const Utils = {
  ImageBase: BASE_URL + "/uploads/frontuser/",
  NetworkTitle: "Network Error",
  NetworkMessage:
    "Uh-oh! It looks like there's an issue with your internet connection or WiFi. Please check your settings and ensure that your internet connection is active. If it's disabled, please enable it and try again. \n\nThanks for your cooperation!",
  ServerTitle: "Server Down",
  ServerDown:
    "We apologize for the inconvenience, but it seems our server is currently down. Our team is working diligently to resolve the issue and get things back up and running smoothly. We appreciate your patience and understanding during this temporary disruption. \n\nThank you for your continued support!",
  heightCommon: Platform.OS === "ios" ? hp("5.3%") : hp("6%"),
  isIOS: Platform.OS === "ios",
  isAndroid: Platform.OS === "android",
  isMacOS: Platform.OS === "macos",
  isWeb: Platform.OS === "web",
  isWindows: Platform.OS === "windows",
  exp_pattern_mobile: /^[0-9]{6,14}$/,
  expo_special_char: /[`!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?~]/,
  exp_pattern_email:
    /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/,
  exp_pattern_url:
    /^((https?|ftp|smtp):\/\/)?(www.)?[a-z0-9]+(\.[a-z]{2,}){1,3}(#?\/?[a-zA-Z0-9#]+)*\/?(\?[a-zA-Z0-9-_]+=[a-zA-Z0-9-%]+&?)?$/,
  exp_pattern_password:
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[#$@!%&*?])[A-Za-z\d#$@!%&*?]{6,16}$/,
  stripe_published_key: process.env.EXPO_PUBLIC_STRIPE_PUBLISHED_KEY,
  stripe_secret_key: process.env.EXPO_PUBLIC_STRIPE_SECRET_KEY,
};

export const abbreviations: any = {
  "Passing Yards": "Pass Yds",
  "Receiving Yards": "Rec Yds",
  "Pass Touchdowns": "Pass TDs",
  "Rushing Touchdowns": "Rush TDs",
  Interceptions: "INTs",
  "Rush Attempts": "Rush Attms",
  "Runs Batted In": "RBIs",
  "Stolen Bases": "SBs",
  "Hits Runs RBIs": "H+R+R",
};

export const PLAYER_RESULT = ["loss", "won", "upcoming", "onProgress"];
export const MATCH_STATUS = ["cancel", "delay", "upcoming", "live", "recent"];
export const SLIP_RESULT = ["loss", "won"];
export const PAYMENT_TYPE = ["withdraw", "deposit"];
export const PAYMENT_MODE = ["card", "apple_pay", "bank_account"];
