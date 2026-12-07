
import React, { ReactNode } from 'react';
import {
  View,
  StyleSheet,
  useColorScheme,
  ViewStyle,
  StyleProp
} from 'react-native';

interface ThemedViewProps {
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
}

export function ThemedView({
  children,
  style
}: ThemedViewProps) {

  const colorScheme = useColorScheme();

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor:
            colorScheme === 'dark' ? '#151515' : '#f5f5f5'
        },
        style
      ]}
    >
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
