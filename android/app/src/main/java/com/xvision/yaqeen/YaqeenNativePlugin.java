package com.xvision.yaqeen;

import android.content.ComponentName;
import android.content.Context;
import android.content.Intent;
import android.net.Uri;
import android.os.Build;
import android.os.PowerManager;
import android.provider.Settings;
import androidx.core.content.ContextCompat;
import com.getcapacitor.JSArray;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import org.json.JSONArray;

/** Bridge between the web app and Yaqeen's native adhan player and unlock dhikr. */
@CapacitorPlugin(name = "YaqeenNative")
public class YaqeenNativePlugin extends Plugin {

    @PluginMethod
    public void scheduleAdhan(PluginCall call) {
        Context c = getContext();
        JSArray alarms = call.getArray("alarms");
        AdhanScheduler.cancelAll(c);
        AdhanScheduler.save(c, alarms == null ? new JSONArray() : alarms);
        JSObject r = new JSObject();
        r.put("scheduled", AdhanScheduler.scheduleAll(c));
        r.put("exact", AdhanScheduler.canExact(c));
        call.resolve(r);
    }

    @PluginMethod
    public void cancelAdhan(PluginCall call) {
        AdhanScheduler.cancelAll(getContext());
        AdhanScheduler.save(getContext(), new JSONArray());
        call.resolve();
    }

    @PluginMethod
    public void testAdhan(PluginCall call) {
        Context c = getContext();
        Intent s = new Intent(c, AdhanService.class)
                .putExtra("sound", call.getString("sound", ""))
                .putExtra("title", call.getString("title", "تجربة الأذان"))
                .putExtra("body", call.getString("body", ""));
        try {
            ContextCompat.startForegroundService(c, s);
            call.resolve();
        } catch (Exception e) {
            call.reject(e.getMessage());
        }
    }

    @PluginMethod
    public void stopAdhan(PluginCall call) {
        Context c = getContext();
        try { c.startService(new Intent(c, AdhanService.class).setAction(AdhanService.ACTION_STOP)); } catch (Exception ignored) {}
        call.resolve();
    }

    @PluginMethod
    public void setDhikrOnUnlock(PluginCall call) {
        Context c = getContext();
        boolean on = Boolean.TRUE.equals(call.getBoolean("enabled", false));
        JSArray items = call.getArray("items");
        AdhanScheduler.prefs(c).edit()
                .putBoolean(DhikrService.KEY_ON, on)
                .putString(DhikrService.KEY_ITEMS, items == null ? "[]" : items.toString())
                .apply();
        Intent s = new Intent(c, DhikrService.class);
        try {
            if (on) ContextCompat.startForegroundService(c, s);
            else c.stopService(s);
            call.resolve();
        } catch (Exception e) {
            call.reject(e.getMessage());
        }
    }

    /** Link (e.g. "#prayer") the app was opened with from a widget; read once by the web app. */
    static volatile String pendingLink;

    @PluginMethod
    public void takeLink(PluginCall call) {
        JSObject r = new JSObject();
        String l = pendingLink;
        pendingLink = null;
        r.put("link", l);
        call.resolve(r);
    }

    @PluginMethod
    public void setWidgetData(PluginCall call) {
        String data = call.getString("data");
        if (data == null) { call.reject("no data"); return; }
        AdhanScheduler.prefs(getContext()).edit().putString(WidgetUpdater.KEY, data).apply();
        try { WidgetUpdater.updateAll(getContext()); } catch (Exception ignored) {}
        call.resolve();
    }

    @PluginMethod
    public void getLog(PluginCall call) {
        JSObject r = new JSObject();
        r.put("log", AdhanScheduler.prefs(getContext()).getString(AdhanScheduler.KEY_LOG, "[]"));
        r.put("pending", AdhanScheduler.load(getContext()).length());
        call.resolve(r);
    }

    @PluginMethod
    public void status(PluginCall call) {
        Context c = getContext();
        PowerManager pm = (PowerManager) c.getSystemService(Context.POWER_SERVICE);
        JSObject r = new JSObject();
        r.put("exact", AdhanScheduler.canExact(c));
        r.put("battery", pm != null && pm.isIgnoringBatteryOptimizations(c.getPackageName()));
        r.put("maker", Build.MANUFACTURER == null ? "" : Build.MANUFACTURER.toLowerCase());
        r.put("sdk", Build.VERSION.SDK_INT);
        r.put("dhikr", AdhanScheduler.prefs(c).getBoolean(DhikrService.KEY_ON, false));
        android.media.AudioManager am = (android.media.AudioManager) c.getSystemService(Context.AUDIO_SERVICE);
        r.put("alarmVol", am == null ? -1 : am.getStreamVolume(android.media.AudioManager.STREAM_ALARM));
        call.resolve(r);
    }

    private boolean tryStart(Intent i) {
        try {
            i.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
            getContext().startActivity(i);
            return true;
        } catch (Exception e) {
            return false;
        }
    }

    @PluginMethod
    public void openExactAlarmSettings(PluginCall call) {
        boolean ok = Build.VERSION.SDK_INT >= 31
                && tryStart(new Intent(Settings.ACTION_REQUEST_SCHEDULE_EXACT_ALARM, Uri.parse("package:" + getContext().getPackageName())));
        JSObject r = new JSObject();
        r.put("opened", ok);
        call.resolve(r);
    }

    @PluginMethod
    public void openBatterySettings(PluginCall call) {
        String pkg = getContext().getPackageName();
        boolean ok = tryStart(new Intent(Settings.ACTION_REQUEST_IGNORE_BATTERY_OPTIMIZATIONS, Uri.parse("package:" + pkg)))
                || tryStart(new Intent(Settings.ACTION_IGNORE_BATTERY_OPTIMIZATION_SETTINGS));
        JSObject r = new JSObject();
        r.put("opened", ok);
        call.resolve(r);
    }

    /** Xiaomi, Honor, Huawei, Oppo and Vivo hide "autostart" in their own settings screens. */
    @PluginMethod
    public void openAutostart(PluginCall call) {
        String[][] screens = {
            {"com.miui.securitycenter", "com.miui.permcenter.autostart.AutoStartManagementActivity"},
            {"com.hihonor.systemmanager", "com.hihonor.systemmanager.startupmgr.ui.StartupNormalAppListActivity"},
            {"com.huawei.systemmanager", "com.huawei.systemmanager.startupmgr.ui.StartupNormalAppListActivity"},
            {"com.huawei.systemmanager", "com.huawei.systemmanager.optimize.process.ProtectActivity"},
            {"com.coloros.safecenter", "com.coloros.safecenter.permission.startup.StartupAppListActivity"},
            {"com.oplus.safecenter", "com.oplus.safecenter.permission.startup.StartupAppListActivity"},
            {"com.vivo.permissionmanager", "com.vivo.permissionmanager.activity.BgStartUpManagerActivity"}
        };
        String opened = "";
        for (String[] s : screens) {
            Intent i = new Intent().setComponent(new ComponentName(s[0], s[1]));
            if (tryStart(i)) { opened = "autostart"; break; }
        }
        if (opened.isEmpty() && tryStart(new Intent(Settings.ACTION_APPLICATION_DETAILS_SETTINGS, Uri.parse("package:" + getContext().getPackageName())))) {
            opened = "details";
        }
        JSObject r = new JSObject();
        r.put("opened", opened);
        call.resolve(r);
    }
}
