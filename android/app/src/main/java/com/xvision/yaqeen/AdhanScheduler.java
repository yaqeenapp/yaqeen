package com.xvision.yaqeen;

import android.app.AlarmManager;
import android.app.PendingIntent;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.os.Build;
import org.json.JSONArray;
import org.json.JSONException;
import org.json.JSONObject;

/** Keeps the list of upcoming adhan times and registers each one with AlarmManager. */
public final class AdhanScheduler {
    static final String PREFS = "yaqeen_native";
    static final String KEY_ALARMS = "alarms";
    static final String ACTION_ADHAN = "com.xvision.yaqeen.ADHAN";

    private AdhanScheduler() {}

    static SharedPreferences prefs(Context c) {
        return c.getSharedPreferences(PREFS, Context.MODE_PRIVATE);
    }

    static JSONArray load(Context c) {
        try {
            return new JSONArray(prefs(c).getString(KEY_ALARMS, "[]"));
        } catch (JSONException e) {
            return new JSONArray();
        }
    }

    static void save(Context c, JSONArray alarms) {
        prefs(c).edit().putString(KEY_ALARMS, alarms.toString()).apply();
    }

    static final String KEY_LOG = "adhan_log";

    /** Remembers what happened at each adhan time (shown in the app settings to find problems). */
    static void log(Context c, String title, String result) {
        try {
            JSONArray a = new JSONArray(prefs(c).getString(KEY_LOG, "[]"));
            JSONObject o = new JSONObject();
            o.put("t", System.currentTimeMillis());
            o.put("title", title == null ? "" : title);
            o.put("r", result);
            JSONArray out = new JSONArray();
            out.put(o);
            for (int k = 0; k < a.length() && k < 19; k++) out.put(a.get(k));
            prefs(c).edit().putString(KEY_LOG, out.toString()).apply();
        } catch (JSONException ignored) {}
    }

    static PendingIntent pending(Context c, JSONObject o) {
        Intent i = new Intent(c, AdhanReceiver.class)
                .setAction(ACTION_ADHAN)
                .putExtra("id", o.optInt("id"))
                .putExtra("sound", o.optString("sound", ""))
                .putExtra("title", o.optString("title", "حان الآن موعد الأذان"))
                .putExtra("body", o.optString("body", ""));
        return PendingIntent.getBroadcast(c, o.optInt("id"), i,
                PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
    }

    static boolean canExact(Context c) {
        if (Build.VERSION.SDK_INT < 31) return true;
        AlarmManager am = (AlarmManager) c.getSystemService(Context.ALARM_SERVICE);
        return am != null && am.canScheduleExactAlarms();
    }

    static void cancelAll(Context c) {
        AlarmManager am = (AlarmManager) c.getSystemService(Context.ALARM_SERVICE);
        if (am == null) return;
        JSONArray a = load(c);
        for (int k = 0; k < a.length(); k++) {
            JSONObject o = a.optJSONObject(k);
            if (o != null) am.cancel(pending(c, o));
        }
    }

    /** Registers every future alarm. Returns how many were set. */
    static int scheduleAll(Context c) {
        AlarmManager am = (AlarmManager) c.getSystemService(Context.ALARM_SERVICE);
        if (am == null) return 0;
        boolean exact = canExact(c);
        long now = System.currentTimeMillis();
        JSONArray a = load(c);
        int n = 0;
        for (int k = 0; k < a.length(); k++) {
            JSONObject o = a.optJSONObject(k);
            if (o == null) continue;
            long at = o.optLong("at");
            if (at <= now) continue;
            PendingIntent p = pending(c, o);
            try {
                if (exact) {
                    // An "alarm clock" alarm is the one phones are least willing to delay or drop.
                    am.setAlarmClock(new AlarmManager.AlarmClockInfo(at, AdhanService.openApp(c)), p);
                } else {
                    am.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, at, p);
                }
                n++;
            } catch (SecurityException e) {
                am.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, at, p);
                n++;
            }
        }
        return n;
    }
}
