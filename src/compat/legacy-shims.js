import React from 'react';
import { Image, Modal, Platform, TouchableWithoutFeedback, View } from 'react-native';
import * as ExpoNotifications from 'expo-notifications';

export const Dialog = ({ visible, onTouchOutside, children }) => (
  <Modal
    visible={!!visible}
    transparent
    animationType="fade"
    onRequestClose={onTouchOutside}
  >
    <TouchableWithoutFeedback onPress={onTouchOutside}>
      <View
        style={{
          flex: 1,
          backgroundColor: 'rgba(0,0,0,0.5)',
          justifyContent: 'center',
          alignItems: 'center',
          padding: 20,
        }}
      >
        <TouchableWithoutFeedback>
          <View
            style={{
              backgroundColor: '#fff',
              borderRadius: 6,
              padding: 18,
              width: '100%',
              maxWidth: 420,
            }}
          >
            {children}
          </View>
        </TouchableWithoutFeedback>
      </View>
    </TouchableWithoutFeedback>
  </Modal>
);

export const AutoHeightImage = ({ width, source, style, ...props }) => {
  const resolved = typeof source === 'number' ? Image.resolveAssetSource(source) : null;
  const aspectRatio =
    resolved && resolved.width && resolved.height ? resolved.width / resolved.height : 10;
  const computedHeight = width ? width / aspectRatio : 20;
  return (
    <Image
      source={source}
      style={[{ width, height: computedHeight, resizeMode: 'contain' }, style]}
      {...props}
    />
  );
};

export const setJSExceptionHandler = () => {};

export const Permissions = {
  NOTIFICATIONS: 'notifications',
  getAsync: async () => {
    if (Platform.OS === 'web') return { status: 'denied' };
    return ExpoNotifications.getPermissionsAsync();
  },
  askAsync: async () => {
    if (Platform.OS === 'web') return { status: 'denied' };
    return ExpoNotifications.requestPermissionsAsync();
  },
};

export const Notifications = {
  addListener: (cb) => {
    if (Platform.OS === 'web') return { remove: () => {} };
    return ExpoNotifications.addNotificationReceivedListener(cb);
  },
  getExpoPushTokenAsync: async () => {
    if (Platform.OS === 'web') return '';
    const res = await ExpoNotifications.getExpoPushTokenAsync();
    return res?.data || '';
  },
  createChannelAndroidAsync: async (channelId, config) => {
    if (Platform.OS !== 'android') return;
    await ExpoNotifications.setNotificationChannelAsync(channelId, {
      name: config?.name || 'default',
      importance: ExpoNotifications.AndroidImportance.MAX,
      vibrationPattern: config?.vibrate,
    });
  },
};

