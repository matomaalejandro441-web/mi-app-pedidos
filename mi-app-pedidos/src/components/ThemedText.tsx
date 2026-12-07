
import React, { ReactNode } from 'react';
import {
  Text,
  StyleSheet,
  useColorScheme,
  TextStyle,
  StyleProp
} from 'react-native';

interface ThemedTextProps {
  children: ReactNode;
  style?: StyleProp<TextStyle>;
}

export function ThemedText({
  children,
  style
}: ThemedTextProps) {

  const colorScheme = useColorScheme();

  return (
    <Text
      style={[
        styles.text,
        {
          color: colorScheme === 'dark' ? '#ffffff' : '#222222'
        },
        style
      ]}
    >
      {children}
    </Text>
  );
}

const styles = StyleSheet.create({
  text: {
    fontSize: 16,
  },
});
