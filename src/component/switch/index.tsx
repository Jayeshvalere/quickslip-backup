import React, { useEffect } from "react";
import { Switch } from "react-native-switch";
import Appcolors from "@services/colors";
import { StyleSheet } from "react-native";

const MySwitch: React.FC<any> = (props) => {
  const { isEnabled, setIsEnabled, disabled } = props;
  useEffect(() => {
    if (disabled) {
      setIsEnabled(false);
    }
  }, [disabled, isEnabled]);

  return (
    <Switch
      {...props}
      disabled={disabled}
      // value={isEnabled}
      value={disabled ? false : isEnabled}
      onValueChange={(val) => setIsEnabled(val)}
      circleSize={25}
      backgroundActive={Appcolors.white}
      backgroundInactive={Appcolors.white}
      circleActiveColor={disabled ? Appcolors.graydisable : Appcolors.primary}
      circleInActiveColor={disabled ? Appcolors.graydisable : Appcolors.green}
      changeValueImmediately={true}
      innerCircleStyle={{
        ...styles.innerCircle,
      }}
      renderActiveText={false}
      switchWidthMultiplier={2.6}
      renderInActiveText={false}
    />
  );
};

export default MySwitch;

const styles = StyleSheet.create({
  innerCircle: {
    height: 20,
    width: 20,
    elevation: 3,
    shadowOpacity: 0.25,
    borderWidth: 0,
  },
});
