import React from "react";
import { Pressable, TextStyle, View, ViewStyle } from "react-native";
import { StyleSheet, Text, TextInput, TextInputProps } from "react-native";
import { InputStyle } from "@services/constants/stylesApp";

interface MyTextInputProps extends TextInputProps {
  container?: ViewStyle;
  inputContainer?: ViewStyle;
  labelStyle?: TextStyle;
  label?: string;
  toplable?: string;
  currency?: string | number;
  textInputStyle?: TextStyle;
  SLabel?: string;
  newInPut?: any;
}

export const MyTextInput: React.FC<MyTextInputProps> = (props: any) => {
  const { container, inputContainer, labelStyle, label, ...rest } = props;
  const { toplable, currency, textInputStyle, SLabel, newInPut } = props;

  return (
    <View style={[InputStyle.container, container]}>
      {toplable ? (
        <Text allowFontScaling={false} style={[InputStyle.label, labelStyle]}>
          {toplable}
        </Text>
      ) : null}
      <View style={[InputStyle.inputContainer, inputContainer]}>
        {currency ? (
          <Text
            allowFontScaling={false}
            style={[InputStyle.input, textInputStyle]}
          >
            {currency}
          </Text>
        ) : null}
        {newInPut ? (
          newInPut
        ) : (
          <TextInput
            allowFontScaling={false}
            {...rest}
            style={[InputStyle.input, textInputStyle]}
          />
        )}
      </View>
      {!toplable ? (
        <Text allowFontScaling={false} style={[InputStyle.label, labelStyle]}>
          {label}
          {SLabel ? (
            <Text style={{ textTransform: "capitalize" }}>{SLabel}</Text>
          ) : null}
        </Text>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({});
