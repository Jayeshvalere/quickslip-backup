import Config from "react-native-config";

export const BASE_URL = process.env.EXPO_PUBLIC_LOCAL;
export const API_BASE_URL = BASE_URL + "/user/";

const ApiEndpoint = {
  login: "login",
  register: "registerUser",
  validateRegistrationOtp: "validateRegistrationOtp",
  resendOTP: "resendOTP",
  refreshToken: "refreshToken",
  forgotPassword: "forgotPassword",
  validateOTP: "validateOTP",
  resetPassword: "resetPassword",
  changePassword: "changePassword",
  logout: "logout",
  deleteAccount: "deleteAccount",
  sportsLeagueList: "sportsLeagueList",
  playerListByLeagueId: "playerListByLeagueId/",
  // playerDetails: "playerDetails/",
  playerDetails: "playerLastStats/",
  promoAndReferralList: "promoAndReferralList/",
  verifyPromoCode: "verifyPromoCode",
  createSlip: "createSlip",
  // selectWager: "selectWager/",
  selectWager: "parlayOdds/",
  editSlip: "editSlip/",
  slipList: "slipList/",
  getUserProfile: "getUserProfile/",
  updateProfile: "updateProfile",
  isvalidUsername: "isvalidUsername",
  searchPlayer: "playerListWithPagination?search=",
  depositWithdraw: "transaction/",
  walletHistory: "walletHistory/",
  addBank: "addBank",
  bankList: "bankList/",
  getBankDetails: "getBankDetails/",
  updateBank: "updateBank/",
  deleteBank: "deleteBank/",
  transactionHistory: "transactionHistory/",
  getTransactionDetails: "getTransactionDetails/",
  termsOfServices: "termsOfServices",
  privacyPolicy: "privacyPolicy",
  contactUs: "contactUs",
  howToPlay: "howToPlay",
  getNotification: "getNotification",
  fetchLocation: "fetchLocation",

  getCountryList: "/admin/getCountryList",
};

export default ApiEndpoint;
