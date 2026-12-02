import React from 'react';
import { Text, View } from 'react-native';

export const Marker = () => null;

export default function MapView({ style, children }) {
  return (
    <View
      style={[
        {
          flex: 1,
          minHeight: 220,
          backgroundColor: '#e8eef5',
          alignItems: 'center',
          justifyContent: 'center',
          borderTopWidth: 1,
          borderColor: '#d0d7de',
          padding: 16,
        },
        style,
      ]}
    >
      <Text style={{ color: '#334155', fontWeight: '600' }}>
        Map preview is available on iOS and Android devices
      </Text>
      {children}
    </View>
  );
}

