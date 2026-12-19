import { Capacitor } from '@capacitor/core';
import { LocalNotifications } from '@capacitor/local-notifications';
import { Geolocation } from '@capacitor/geolocation';
window.Native = { isNative: Capacitor.isNativePlatform(), platform: Capacitor.getPlatform(), LocalNotifications, Geolocation };
