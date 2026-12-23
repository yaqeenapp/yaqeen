import { Capacitor, registerPlugin } from '@capacitor/core';
import { LocalNotifications } from '@capacitor/local-notifications';
import { Geolocation } from '@capacitor/geolocation';
const Yaqeen = Capacitor.getPlatform() === 'android' ? registerPlugin('YaqeenNative') : null;
window.Native = { isNative: Capacitor.isNativePlatform(), platform: Capacitor.getPlatform(), LocalNotifications, Geolocation, Yaqeen };
