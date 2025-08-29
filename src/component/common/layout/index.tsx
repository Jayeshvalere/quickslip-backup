import React, { ReactNode } from "react";
import { KeyboardAvoidingView, StyleSheet, View } from "react-native";
import Appcolors from "@services/constants/colors";
import { LinearGradient } from "expo-linear-gradient";
import { Header } from "@component/common/header";
import { Utils } from "@services/utils/utils";

interface LayoutProps {
  children: ReactNode;
  style?: any;
}

export const Layout: React.FC<LayoutProps> = (props) => {
  const { children } = props;
  return (
    <LinearGradient colors={Appcolors.bgGd} style={styles.container}>
      <Header {...props} />
      <View style={{ flex: 1 }}>{children}</View>
    </LinearGradient>
  );
};

export const KeyboardAwareLayout: React.FC<LayoutProps> = (props) => {
  const { children, style } = props;
  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Utils.isIOS ? "padding" : undefined}
      enabled
    >
      <View style={{ flex: 1 }}>
        <LinearGradient colors={Appcolors.bgGd} style={styles.container}>
          <Header {...props} />
          <View style={[{ flex: 1 }, style]}>{children}</View>
        </LinearGradient>
      </View>
    </KeyboardAvoidingView>
  );
};
export const AuthLayout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Utils.isIOS ? "padding" : undefined}
      enabled
    >
      <View style={{ flex: 1 }}>
        <LinearGradient colors={Appcolors.bgGd} style={styles.container}>
          <View style={{ flex: 1 }}>{children}</View>
        </LinearGradient>
      </View>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
});
