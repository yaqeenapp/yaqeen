package com.xvision.yaqeen;

import android.app.AlarmManager;
import android.app.PendingIntent;
import android.appwidget.AppWidgetManager;
import android.content.ComponentName;
import android.content.Context;
import android.content.Intent;
import java.util.Calendar;
import java.util.TimeZone;
import org.json.JSONException;
import org.json.JSONObject;

/** Keeps the home-screen widgets fresh: on data change, at each prayer time and at midnight. */
public final class WidgetUpdater {
    static final String KEY = "widget_data";
    static final String ACTION_TICK = "com.xvision.yaqeen.WIDGET_TICK";

    private WidgetUpdater() {}

    static JSONObject data(Context c) {
        try {
            String s = AdhanScheduler.prefs(c).getString(KEY, null);
            return s == null ? null : new JSONObject(s);
        } catch (JSONException e) {
            return null;
        }
    }

    static TimeZone tz(JSONObject d) {
        String id = d == null ? null : d.optString("tz", null);
        return id == null || id.isEmpty() ? TimeZone.getDefault() : TimeZone.getTimeZone(id);
    }

    static PendingIntent openApp(Context c, String link, int req) {
        Intent i = new Intent(c, MainActivity.class)
                .setAction(Intent.ACTION_VIEW)
                .putExtra("yaqeen_link", link)
                .addFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_SINGLE_TOP);
        return PendingIntent.getActivity(c, req, i, PendingIntent.FLAG_IMMUTABLE | PendingIntent.FLAG_UPDATE_CURRENT);
    }

    static void updateAll(Context c) {
        AppWidgetManager m = AppWidgetManager.getInstance(c);
        if (m == null) return;
        int[] p = m.getAppWidgetIds(new ComponentName(c, PrayerWidget.class));
        int[] a = m.getAppWidgetIds(new ComponentName(c, AyahWidget.class));
        JSONObject d = data(c);
        for (int id : p) {
            try { m.updateAppWidget(id, PrayerWidget.build(c, d)); } catch (Exception ignored) {}
        }
        for (int id : a) {
            try { m.updateAppWidget(id, AyahWidget.build(c, d)); } catch (Exception ignored) {}
        }
        if (p.length > 0 || a.length > 0) scheduleTick(c, d);
        else cancelTick(c);
    }

    private static PendingIntent tickPi(Context c) {
        Intent i = new Intent(c, PrayerWidget.class).setAction(ACTION_TICK);
        return PendingIntent.getBroadcast(c, 7001, i, PendingIntent.FLAG_IMMUTABLE | PendingIntent.FLAG_UPDATE_CURRENT);
    }

    static void cancelTick(Context c) {
        AlarmManager am = c.getSystemService(AlarmManager.class);
        if (am != null) am.cancel(tickPi(c));
    }

    private static void scheduleTick(Context c, JSONObject d) {
        long now = System.currentTimeMillis();
        Calendar cal = Calendar.getInstance(tz(d));
        cal.add(Calendar.DAY_OF_YEAR, 1);
        cal.set(Calendar.HOUR_OF_DAY, 0);
        cal.set(Calendar.MINUTE, 0);
        cal.set(Calendar.SECOND, 5);
        long next = cal.getTimeInMillis();
        long np = PrayerWidget.nextPrayerAt(d, now);
        if (np > 0) next = Math.min(next, np + 1000);
        AlarmManager am = c.getSystemService(AlarmManager.class);
        if (am == null) return;
        PendingIntent pi = tickPi(c);
        try {
            if (AdhanScheduler.canExact(c)) am.setExact(AlarmManager.RTC, next, pi);
            else am.set(AlarmManager.RTC, next, pi);
        } catch (SecurityException e) {
            am.set(AlarmManager.RTC, next, pi);
        }
    }
}
