import { Linking, Share } from "react-native";
import NetInfo from "@react-native-community/netinfo";
import { allClearStorage, storeData, storeDataJson } from "@storage/index";
import { AsyncKey, getData, getDataJson } from "@storage/index";
import { STORE } from "@redux/store";
import { logout } from "@redux/authSlice";
import { Utils } from "./utils";
import { ErrorToast } from "@component/toast";

export const Functions = {
  imagebody(image: any) {
    let extension = image.split(".").pop();
    return {
      name: `IMG${new Date().getTime()}.${extension}`,
      type: `image/${extension}`,
      uri: image,
    };
  },

  isEmailValid(email: any) {
    let reg = Utils.exp_pattern_email;
    return reg.test(email);
  },

  async _setUserData(data: any) {
    await storeDataJson(AsyncKey.userData, data);
  },
  async _getUserData() {
    const userData = await getDataJson(AsyncKey.userData);
    return userData;
  },
  async _setToken(data: any) {
    await storeData(AsyncKey.token, data);
  },
  async _getToken() {
    const token = await getData(AsyncKey.token);
    return token;
  },

  async _setRefreshToken(data: any) {
    await storeData(AsyncKey.refreshToken, data);
  },
  async _getRefreshToken() {
    const token = await getData(AsyncKey.refreshToken);
    return token;
  },

  async _logout() {
    STORE.dispatch(logout());
    await allClearStorage();
  },

  async openLink(url: any) {
    if (await Linking.canOpenURL(url)) {
      Linking.openURL(url);
    }
  },

  async isNetwork() {
    let netFlag = false;
    await NetInfo.fetch()
      .then((isConnected) => {
        if (isConnected.isConnected) {
          netFlag = true;
        }
      })
      .catch((err) => {
        if (err) {
          netFlag = false;
        }
      });
    return netFlag;
  },
};

export const checkExist = (el: any, pdata: any, stat: any) => {
  let playerIdMatch = el?._id == pdata?._id;
  let matchDateTime = el?.matchDateTime == pdata?.matchDateTime;
  let statMatch = el?.lable_name == stat?.lable_name;
  return playerIdMatch && statMatch && matchDateTime;
};

export const getVisibleStats = (data: any) => {
  return data
    .map((player: any) => {
      const visibleStats = player.stat.filter((stat: any) => stat.isVisible);
      if (visibleStats.length > 0) {
        return { ...player, stat: visibleStats };
      }
      return null;
    })
    .filter((player: any) => player !== null);
};

export const ShareText = async (text: any) => {
  try {
    const result = await Share.share({ message: text });
    if (result.action === Share.sharedAction) {
      if (result.activityType) {
        // console.log(`Shared with activity type: ${result.activityType}`);
      } else {
        // console.log("Text was shared successfully.");
      }
    } else if (result.action === Share.dismissedAction) {
      // console.log("Share dialog was dismissed.");
    }
  } catch (error: any) {
    ErrorToast("Share Error", error?.message);
  }
};

export const ShareContent = (amount: any, code: any) => {
  return `Invite Friends & Earn $${amount}!

Share your unique referral code with friends and earn $${amount} when they join! It's simple—just ask them to use your code during signup, and you both win.

Your Referral Code: ${code}

How it works:

Share your code with friends.
They sign up using your referral code.
You both earn $${amount} once they signed up!
Start sharing, earn cash, and build your winning team today!`;
};

// const shareFile = async () => {
//   const fileUri = FileSystem.documentDirectory + 'example.txt';

//   // Create a file
//   await FileSystem.writeAsStringAsync(fileUri, 'Hello, Expo Sharing!');

//   // Check if sharing is available
//   if (await Sharing.isAvailableAsync()) {
//     await Sharing.shareAsync(fileUri);
//   } else {
//     alert('Sharing is not available on this platform');
//   }
// };

export const htmlCode = (html: any) => {
  return `
  <html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <style>
      p{color: #fff !important;}
    </style>
  </head>
  <body style="
  background-color: #000;
  padding: 5px;
">
  ${html}
  </body>
  </html>`;
};
