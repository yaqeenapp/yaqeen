package com.xvision.yaqeen;

import android.appwidget.AppWidgetManager;
import android.appwidget.AppWidgetProvider;
import android.content.Context;
import android.content.Intent;
import android.os.SystemClock;
import android.view.View;
import android.widget.RemoteViews;
import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.Locale;
import org.json.JSONArray;
import org.json.JSONObject;

/** Home-screen widget: today's prayer times and a countdown to the next prayer. */
public class PrayerWidget extends AppWidgetProvider {
    private static final int[] CELL = {R.id.c0, R.id.c1, R.id.c2, R.id.c3, R.id.c4, R.id.c5};
    private static final int[] NAME = {R.id.n0, R.id.n1, R.id.n2, R.id.n3, R.id.n4, R.id.n5};
    private static final int[] TIME = {R.id.t0, R.id.t1, R.id.t2, R.id.t3, R.id.t4, R.id.t5};
    private static final String[] DEF_NAMES = {"الفجر", "الشروق", "الظهر", "العصر", "المغرب", "العشاء"};
    private static final int[] PRAYERS = {0, 2, 3, 4, 5}; // sunrise is shown but is not a prayer

    @Override
    public void onUpdate(Context context, AppWidgetManager manager, int[] ids) {
        WidgetUpdater.updateAll(context);
    }

    @Override
    public void onReceive(Context context, Intent intent) {
        super.onReceive(context, intent);
        if (WidgetUpdater.ACTION_TICK.equals(intent.getAction())) WidgetUpdater.updateAll(context);
    }

    @Override
    public void onDisabled(Context context) {
        WidgetUpdater.updateAll(context);
    }

    /** Returns {row, index, time} of the next prayer after now, or null. */
    static long[] next(JSONObject d, long now) {
        if (d == null) return null;
        JSONArray days = d.optJSONArray("days");
        if (days == null) return null;
        for (int r = 0; r < days.length(); r++) {
            JSONArray t = days.optJSONArray(r);
            if (t == null) continue;
            for (int k : PRAYERS) {
                long at = t.optLong(k, 0);
                if (at > now) return new long[] {r, k, at};
            }
        }
        return null;
    }

    static long nextPrayerAt(JSONObject d, long now) {
        long[] n = next(d, now);
        return n == null ? 0 : n[2];
    }

    static RemoteViews build(Context c, JSONObject d) {
        RemoteViews v = new RemoteViews(c.getPackageName(), R.layout.widget_prayer);
        v.setOnClickPendingIntent(R.id.w_root, WidgetUpdater.openApp(c, "#prayer", 7101));
        long now = System.currentTimeMillis();
        long[] n = next(d, now);
        if (n == null) {
            v.setTextViewText(R.id.w_next, "افتح يقين");
            v.setTextViewText(R.id.w_time, "");
            v.setTextViewText(R.id.w_city, "");
            v.setTextViewText(R.id.w_lbl, "علشان تظهر مواقيت الصلاة هنا");
            v.setViewVisibility(R.id.w_cd, View.GONE);
            v.setViewVisibility(R.id.w_cdl, View.GONE);
            for (int i = 0; i < 6; i++) {
                v.setTextViewText(NAME[i], DEF_NAMES[i]);
                v.setTextViewText(TIME[i], "--");
            }
            return v;
        }
        JSONArray names = d.optJSONArray("names");
        SimpleDateFormat hm = new SimpleDateFormat("h:mm", new Locale("ar", "EG"));
        SimpleDateFormat hma = new SimpleDateFormat("h:mm a", new Locale("ar", "EG"));
        hm.setTimeZone(WidgetUpdater.tz(d));
        hma.setTimeZone(WidgetUpdater.tz(d));
        JSONArray row = d.optJSONArray("days").optJSONArray((int) n[0]);
        int k = (int) n[1];
        String nm = names != null ? names.optString(k, DEF_NAMES[k]) : DEF_NAMES[k];
        v.setTextViewText(R.id.w_lbl, "الصلاة القادمة");
        v.setTextViewText(R.id.w_city, d.optString("city", ""));
        v.setTextViewText(R.id.w_next, nm);
        v.setTextViewText(R.id.w_time, hma.format(new Date(n[2])));
        v.setViewVisibility(R.id.w_cd, View.VISIBLE);
        v.setViewVisibility(R.id.w_cdl, View.VISIBLE);
        v.setChronometer(R.id.w_cd, SystemClock.elapsedRealtime() + (n[2] - now), null, true);
        v.setChronometerCountDown(R.id.w_cd, true);
        for (int i = 0; i < 6; i++) {
            boolean on = i == k;
            v.setTextViewText(NAME[i], names != null ? names.optString(i, DEF_NAMES[i]) : DEF_NAMES[i]);
            v.setTextViewText(TIME[i], hm.format(new Date(row.optLong(i, 0))));
            v.setInt(CELL[i], "setBackgroundResource", on ? R.drawable.widget_cell_on : R.drawable.widget_cell);
            v.setTextColor(NAME[i], on ? 0xFF1B1406 : 0xFFD9D0B8);
            v.setTextColor(TIME[i], on ? 0xFF1B1406 : 0xFFFFFFFF);
        }
        return v;
    }
}
