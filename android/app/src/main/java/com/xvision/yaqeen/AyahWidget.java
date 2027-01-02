package com.xvision.yaqeen;

import android.appwidget.AppWidgetManager;
import android.appwidget.AppWidgetProvider;
import android.content.Context;
import android.widget.RemoteViews;
import java.util.Calendar;
import java.util.TimeZone;
import org.json.JSONArray;
import org.json.JSONObject;

/** Home-screen widget: the ayah of the day. */
public class AyahWidget extends AppWidgetProvider {
    @Override
    public void onUpdate(Context context, AppWidgetManager manager, int[] ids) {
        WidgetUpdater.updateAll(context);
    }

    private static int dayIndex(JSONObject d) {
        String start = d.optString("start", "");
        String[] p = start.split("-");
        if (p.length != 3) return 0;
        TimeZone tz = WidgetUpdater.tz(d);
        Calendar s = Calendar.getInstance(tz);
        try {
            s.set(Integer.parseInt(p[0]), Integer.parseInt(p[1]) - 1, Integer.parseInt(p[2]), 12, 0, 0);
        } catch (NumberFormatException e) {
            return 0;
        }
        Calendar now = Calendar.getInstance(tz);
        now.set(Calendar.HOUR_OF_DAY, 12);
        now.set(Calendar.MINUTE, 0);
        now.set(Calendar.SECOND, 0);
        return (int) Math.round((now.getTimeInMillis() - s.getTimeInMillis()) / 86400000.0);
    }

    static RemoteViews build(Context c, JSONObject d) {
        RemoteViews v = new RemoteViews(c.getPackageName(), R.layout.widget_ayah);
        String text = "أَلَا بِذِكۡرِ ٱللَّهِ تَطۡمَئِنُّ ٱلۡقُلُوبُ";
        String ref = "سورة الرعد · ٢٨";
        String link = "#home";
        JSONArray a = d == null ? null : d.optJSONArray("ayahs");
        if (a != null && a.length() > 0) {
            int i = Math.max(0, Math.min(a.length() - 1, dayIndex(d)));
            JSONObject o = a.optJSONObject(i);
            if (o != null) {
                text = o.optString("t", text);
                ref = o.optString("r", ref);
                int page = o.optInt("p", 0);
                if (page > 0) link = "#page-" + page;
            }
        }
        v.setTextViewText(R.id.w_ayah, text);
        v.setTextViewText(R.id.w_ref, ref);
        v.setOnClickPendingIntent(R.id.w_aroot, WidgetUpdater.openApp(c, link, 7102));
        return v;
    }
}
