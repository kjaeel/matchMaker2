import { Alert } from 'react-native';
import messaging from '@react-native-firebase/messaging';
import PushNotification from 'react-native-push-notification';

// Configure push notification
export const configurePushNotification = () => {
  PushNotification.configure({
    onNotification: function (notification) {
      console.log('Push notification received:', notification);
    },
    permissions: {
      alert: true,
      badge: true,
      sound: true,
    },
    popInitialNotification: true,
    requestPermissions: true,
  });

  // Create notification channel for Android
  PushNotification.createChannel({
    channelId: 'default',
    channelName: 'Default Channel',
    channelDescription: 'A default channel for push notifications',
    soundName: 'default',
    importance: 4,
    vibrate: true,
  });
};

// Request permission for notifications
export const requestNotificationPermission = async () => {
  const authStatus = await messaging().requestPermission();
  const enabled =
    authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
    authStatus === messaging.AuthorizationStatus.PROVISIONAL;

  if (enabled) {
    console.log('Authorization status:', authStatus);
  }
  return enabled;
};

// Get FCM token
export const getFCMToken = async () => {
  try {
    const fcmToken = await messaging().getToken();
    console.log('FCM Token:', fcmToken);
    return fcmToken;
  } catch (error) {
    console.error('Error getting FCM token:', error);
    return null;
  }
};

// Handle foreground messages
export const setupForegroundMessageHandler = () => {
  return messaging().onMessage(async remoteMessage => {
    console.log('A new FCM message arrived!', JSON.stringify(remoteMessage));

    const notification = remoteMessage.notification;
    const title = notification?.title || 'New message';
    const body = notification?.body || JSON.stringify(remoteMessage.data || {});

    // Show as local push notification
    PushNotification.localNotification({
      title: title,
      message: body,
      channelId: 'default',
      soundName: 'default',
      vibrate: true,
    });
  });
};

// Handle background messages (this should be in index.js for RN)
export const setupBackgroundNotificationHandler = () => {
  messaging().setBackgroundMessageHandler(async remoteMessage => {
    console.log('Message handled in the background!', remoteMessage);
  });
};