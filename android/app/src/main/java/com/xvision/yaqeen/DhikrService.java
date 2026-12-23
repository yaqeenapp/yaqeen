package com.xvision.yaqeen;

import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.app.Service;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.content.IntentFilter;
import android.content.pm.ServiceInfo;
import android.os.Build;
import android.os.IBinder;
import androidx.core.app.NotificationCompat;
import androidx.core.app.NotificationManagerCompat;
import androidx.core.content.ContextCompat;
import java.util.Random;
import org.json.JSONArray;

/** Shows a short dhikr every time the user unlocks the phone (the user turns this on in settings). */
public class DhikrService extends Service {
    static final String CH_RUN = "dhikr_running";
    static final String CH_POP = "dhikr_unlock";
    static final String KEY_ON = "dhikr_on";
    static final String KEY_ITEMS = "dhikr_items";
    static final int RUN_ID = 7101;
    static final int POP_ID = 7102;

    private final Random random = new Random();
    private int last = -1;
    private final BroadcastReceiver unlock = new BroadcastReceiver() {
        @Override
        public void onReceive(Context c, Intent i) {
            if (Intent.ACTION_USER_PRESENT.equals(i.getAction())) showDhikr();
        }
    };

    @Override
    public IBinder onBind(Intent intent) { return null; }

    private void channels() {
        if (Build.VERSION.SDK_INT < 26) return;
        NotificationManager nm = getSystemService(NotificationManager.class);
        if (nm == null) return;
        if (nm.getNotificationChannel(CH_RUN) == null) {
            NotificationChannel a = new NotificationChannel(CH_RUN, "ذكر عند فتح القفل (يعمل)", NotificationManager.IMPORTANCE_MIN);
            a.setShowBadge(false);
            a.setSound(null, null);
            nm.createNotificationChannel(a);
        }
        if (nm.getNotificationChannel(CH_POP) == null) {
            NotificationChannel b = new NotificationChannel(CH_POP, "ذكر عند فتح القفل", NotificationManager.IMPORTANCE_HIGH);
            b.setSound(null, null);
            b.enableVibration(false);
            b.setLockscreenVisibility(Notification.VISIBILITY_PUBLIC);
            nm.createNotificationChannel(b);
        }
    }

    @Override
    public void onCreate() {
        super.onCreate();
        channels();
        Notification n = new NotificationCompat.Builder(this, CH_RUN)
                .setSmallIcon(R.drawable.ic_stat_icon)
                .setContentTitle("ذكر عند فتح القفل مفعّل")
                .setContentText("تقدر تقفله من إعدادات يقين")
                .setPriority(NotificationCompat.PRIORITY_MIN)
                .setOngoing(true)
                .setContentIntent(AdhanService.openApp(this))
                .build();
        try {
            if (Build.VERSION.SDK_INT >= 34) startForeground(RUN_ID, n, ServiceInfo.FOREGROUND_SERVICE_TYPE_SPECIAL_USE);
            else startForeground(RUN_ID, n);
        } catch (Exception e) {
            stopSelf();
            return;
        }
        ContextCompat.registerReceiver(this, unlock, new IntentFilter(Intent.ACTION_USER_PRESENT), ContextCompat.RECEIVER_EXPORTED);
    }

    @Override
    public int onStartCommand(Intent intent, int flags, int startId) {
        if (!AdhanScheduler.prefs(this).getBoolean(KEY_ON, false)) {
            stopSelf();
            return START_NOT_STICKY;
        }
        return START_STICKY;
    }

    private void showDhikr() {
        JSONArray items;
        try {
            items = new JSONArray(AdhanScheduler.prefs(this).getString(KEY_ITEMS, "[]"));
        } catch (Exception e) {
            return;
        }
        if (items.length() == 0) return;
        int k = random.nextInt(items.length());
        if (items.length() > 1 && k == last) k = (k + 1) % items.length();
        last = k;
        String text = items.optString(k);
        Notification n = new NotificationCompat.Builder(this, CH_POP)
                .setSmallIcon(R.drawable.ic_stat_icon)
                .setContentTitle("ذكر")
                .setContentText(text)
                .setStyle(new NotificationCompat.BigTextStyle().bigText(text))
                .setPriority(NotificationCompat.PRIORITY_HIGH)
                .setCategory(NotificationCompat.CATEGORY_REMINDER)
                .setVisibility(NotificationCompat.VISIBILITY_PUBLIC)
                .setAutoCancel(true)
                .setTimeoutAfter(20000)
                .setContentIntent(AdhanService.openApp(this))
                .build();
        try { NotificationManagerCompat.from(this).notify(POP_ID, n); } catch (SecurityException ignored) {}
    }

    @Override
    public void onDestroy() {
        try { unregisterReceiver(unlock); } catch (Exception ignored) {}
        super.onDestroy();
    }
}
