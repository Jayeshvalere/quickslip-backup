import React from "react";
import { Switch } from "react-native-switch";
import Appcolors from "@services/constants/colors";
import { StyleSheet } from "react-native";

const MySwitch: React.FC<any> = (props) => {
  const { isEnabled, setIsEnabled } = props;
  const marginRight = isEnabled ? -10 : 0;
  const marginLeft = isEnabled ? 0 : -10;

  return (
    <Switch
      {...props}
      value={isEnabled}
      onValueChange={(val) => setIsEnabled(val)}
      circleSize={25}
      backgroundActive={Appcolors.white}
      backgroundInactive={Appcolors.white}
      circleActiveColor={Appcolors.primary}
      circleInActiveColor={Appcolors.green}
      changeValueImmediately={true}
      innerCircleStyle={{
        ...styles.innerCircle,
        marginRight: marginRight,
        marginLeft: marginLeft,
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
