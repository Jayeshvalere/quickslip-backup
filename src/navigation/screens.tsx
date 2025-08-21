import LoginScreen from "@screen/Auth/Login";
import MyDrawer from "./navigator/drawer_menu";
import RegisterScreen from "@screen/Auth/Register";
import OtpVerifyScreen from "@screen/Auth/OtpVerify";
import WelcomeScreen from "@screen/Auth/Welcome";
import MyTabs from "./navigator/bottomTab";
import ContactUsScreen from "@screen/CMS/ContactUs";
import HowToPlayScreen from "@screen/CMS/HowToPlay";
import PrivacyPolicyScreen from "@screen/CMS/PrivacyPolicy";
import TermCondScreen from "@screen/CMS/TermsCondition";
import DepositScreen from "@screen/Deposit";
import NotificationScreen from "@screen/Notification";
import ProfileScreen from "@screen/Profile";
import TransactionScreen from "@screen/Transaction/List";
import TransactionDetailScreen from "@screen/Transaction/Details";
import WalletScreen from "@screen/Wallet";
import WithdrawScreen from "@screen/Withdraw";
import PromoScreen from "@screen/Promo";
import SlipScreen from "@screen/Slip/ActivePastList";
import SearchScreen from "@screen/Search";
import HomeScreen from "@screen/Home";
import ForgotPasswordScreen from "@screen/Auth/ForgotPassword";
import CreatePasswordScreen from "@screen/Auth/CreatePassword";
import SlipDetailScreen from "@screen/Slip/Details";
import ChangePasswordScreen from "@screen/Auth/ChangePassword";
import PaymentScreen from "@payment/index";

export const Route = {
  BottomTab: "Home",
  DrawerTab: "Drawer Tab",
  NetworkError: "Network Error",
  ServerError: "Server Error",
  Login: "Login",
  Register: "Register",
  Welcome: "Welcome",
  ForgotPassword: "Forgot Password",
  CreatePassword: "Create New Password",
  OtpVerify: "Otp Verify",
  Home: "Lobby",
  Bank: "Bank Details",
  BankAddUp: "Bank Add and Update",
  ContactUs: "Contact Us",
  HowToPlay: "How to Play",
  PrivacyPolicy: "Privacy Policy",
  TermCondition: "Terms and Conditions",
  Deposit: "Deposit",
  Notification: "Notifications",
  Profile: "My Profile",
  Promo: "Promo",
  Search: "Search",
  SlipList: "Slip",
  SlipDetails: "Slip Details View",
  Transaction: "Transaction History",
  TransactionDetails: "Transaction Details",
  Wallet: "Wallet",
  Withdraw: "Withdraw",
  ChangePassword: "Change Password",
  PaymentScreen: "Payment Screen",
};

export const stackScreens = [
  { name: Route.Login, component: LoginScreen },
  { name: Route.DrawerTab, component: MyDrawer },
  { name: Route.Register, component: RegisterScreen },
  { name: Route.OtpVerify, component: OtpVerifyScreen },
  { name: Route.Welcome, component: WelcomeScreen },
  { name: Route.ForgotPassword, component: ForgotPasswordScreen },
  { name: Route.CreatePassword, component: CreatePasswordScreen },
  { name: Route.ChangePassword, component: ChangePasswordScreen },
  { name: Route.PaymentScreen, component: PaymentScreen },
];

export const drawerScreens = [
  { name: Route.BottomTab, component: MyTabs },
  { name: Route.Profile, component: ProfileScreen },
  // { name: Route.Bank, component: BankScreen },
  { name: Route.Transaction, component: TransactionScreen },
  { name: Route.Wallet, component: WalletScreen },
  { name: Route.HowToPlay, component: HowToPlayScreen },
  { name: Route.Notification, component: NotificationScreen },
  { name: Route.ContactUs, component: ContactUsScreen },
  { name: Route.PrivacyPolicy, component: PrivacyPolicyScreen },
  { name: Route.TermCondition, component: TermCondScreen },
  { name: Route.Deposit, component: DepositScreen },
  // { name: Route.BankAddUp, component: BankAddUpScreen },
  { name: Route.TransactionDetails, component: TransactionDetailScreen },
  { name: Route.Withdraw, component: WithdrawScreen },
  { name: Route.SlipDetails, component: SlipDetailScreen },
];

export const tabScreens = [
  { name: Route.Home, component: HomeScreen },
  { name: Route.Promo, component: PromoScreen },
  { name: Route.SlipList, component: SlipScreen },
  { name: Route.Search, component: SearchScreen },
  { name: Route.Wallet, component: WalletScreen },
];
