import React from "react";
import { FlatList, View, ViewStyle, FlatListProps } from "react-native";

interface MyScrollViewProps extends FlatListProps<any> {
  renderStyle?: ViewStyle;
  children?: React.ReactNode;
}

const MyScrollView: React.FC<any> = (props) => {
  const { renderStyle, children, ...rest } = props;

  return (
    <FlatList
      {...rest}
      keyboardShouldPersistTaps={"handled"}
      showsVerticalScrollIndicator={false}
      data={[""]}
      renderItem={({ index }) => (
        <View key={index} style={renderStyle}>
          {children}
        </View>
      )}
      onEndReachedThreshold={0.5}
    />
  );
};

export default MyScrollView;
