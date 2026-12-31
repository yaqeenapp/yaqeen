package com.xvision.yaqeen;

import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.app.Service;
import android.content.Context;
import android.content.Intent;
import android.content.pm.ServiceInfo;
import android.media.AudioAttributes;
import android.media.AudioManager;
import android.media.MediaPlayer;
import android.net.Uri;
import android.os.Build;
import android.os.Handler;
import android.os.IBinder;
import android.os.Looper;
import android.os.PowerManager;
import androidx.core.app.NotificationCompat;
import androidx.core.app.NotificationManagerCompat;

/** Plays the full adhan through the alarm stream, with a stop button in its notification. */
public class AdhanService extends Service {
    static final String CHANNEL = "adhan_playing";
    static final String ACTION_STOP = "com.xvision.yaqeen.STOP_ADHAN";
    static final int NOTIF_ID = 7001;
    static final int DONE_ID = 7002;

    private MediaPlayer player;
    private PowerManager.WakeLock wakeLock;
    private final Handler handler = new Handler(Looper.getMainLooper());
    private String title = "", body = "";

    @Override
    public IBinder onBind(Intent intent) { return null; }

    static void ensureChannel(Context c) {
        if (Build.VERSION.SDK_INT < 26) return;
        NotificationManager nm = c.getSystemService(NotificationManager.class);
        if (nm == null || nm.getNotificationChannel(CHANNEL) != null) return;
        NotificationChannel ch = new NotificationChannel(CHANNEL, "الأذان", NotificationManager.IMPORTANCE_HIGH);
        ch.setDescription("صوت الأذان في مواعيد الصلاة");
        ch.setSound(null, null); // the service plays the sound itself
        ch.enableVibration(true);
        ch.setLockscreenVisibility(Notification.VISIBILITY_PUBLIC);
        nm.createNotificationChannel(ch);
    }

    static PendingIntent openApp(Context c) {
        Intent i = new Intent(c, MainActivity.class).setFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_SINGLE_TOP);
        return PendingIntent.getActivity(c, 1, i, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
    }

    static void postPlainNotification(Context c, String t, String b) {
        ensureChannel(c);
        Notification n = new NotificationCompat.Builder(c, CHANNEL)
                .setSmallIcon(R.drawable.ic_stat_icon)
                .setContentTitle(t == null ? "حان الآن موعد الأذان" : t)
                .setContentText(b == null ? "" : b)
                .setPriority(NotificationCompat.PRIORITY_HIGH)
                .setCategory(NotificationCompat.CATEGORY_REMINDER)
                .setAutoCancel(true)
                .setContentIntent(openApp(c))
                .build();
        try { NotificationManagerCompat.from(c).notify(DONE_ID, n); } catch (SecurityException ignored) {}
    }

    /** A notification that itself rings the adhan (used when the phone blocks the player service). */
    static void postSoundingNotification(Context c, String sound, String t, String b) {
        int res = (sound == null || sound.isEmpty()) ? 0 : c.getResources().getIdentifier(sound, "raw", c.getPackageName());
        if (res == 0 || Build.VERSION.SDK_INT < 26) { postPlainNotification(c, t, b); return; }
        String id = "adhan_ring_" + sound;
        NotificationManager nm = c.getSystemService(NotificationManager.class);
        if (nm != null && nm.getNotificationChannel(id) == null) {
            NotificationChannel ch = new NotificationChannel(id, "الأذان (احتياطي)", NotificationManager.IMPORTANCE_HIGH);
            ch.setSound(Uri.parse("android.resource://" + c.getPackageName() + "/" + res),
                    new AudioAttributes.Builder().setUsage(AudioAttributes.USAGE_ALARM).setContentType(AudioAttributes.CONTENT_TYPE_MUSIC).build());
            ch.enableVibration(true);
            ch.setLockscreenVisibility(Notification.VISIBILITY_PUBLIC);
            nm.createNotificationChannel(ch);
        }
        Notification n = new NotificationCompat.Builder(c, id)
                .setSmallIcon(R.drawable.ic_stat_icon)
                .setContentTitle(t == null ? "حان الآن موعد الأذان" : t)
                .setContentText(b == null ? "" : b)
                .setPriority(NotificationCompat.PRIORITY_MAX)
                .setCategory(NotificationCompat.CATEGORY_ALARM)
                .setVisibility(NotificationCompat.VISIBILITY_PUBLIC)
                .setAutoCancel(true)
                .setContentIntent(openApp(c))
                .build();
        try { NotificationManagerCompat.from(c).notify(DONE_ID, n); } catch (SecurityException ignored) {}
    }

    @Override
    public int onStartCommand(Intent intent, int flags, int startId) {
        if (intent != null && ACTION_STOP.equals(intent.getAction())) {
            finish(false);
            return START_NOT_STICKY;
        }
        title = intent == null ? "" : String.valueOf(intent.getStringExtra("title"));
        body = intent == null ? "" : String.valueOf(intent.getStringExtra("body"));
        String sound = intent == null ? "" : intent.getStringExtra("sound");
        ensureChannel(this);

        PendingIntent stop = PendingIntent.getService(this, 2,
                new Intent(this, AdhanService.class).setAction(ACTION_STOP),
                PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
        Notification n = new NotificationCompat.Builder(this, CHANNEL)
                .setSmallIcon(R.drawable.ic_stat_icon)
                .setContentTitle(title)
                .setContentText(body)
                .setPriority(NotificationCompat.PRIORITY_MAX)
                .setCategory(NotificationCompat.CATEGORY_ALARM)
                .setVisibility(NotificationCompat.VISIBILITY_PUBLIC)
                .setOngoing(true)
                .setContentIntent(openApp(this))
                .setDeleteIntent(stop)
                .addAction(0, "إيقاف الأذان", stop)
                .build();
        try {
            if (Build.VERSION.SDK_INT >= 29) startForeground(NOTIF_ID, n, ServiceInfo.FOREGROUND_SERVICE_TYPE_MEDIA_PLAYBACK);
            else startForeground(NOTIF_ID, n);
        } catch (Exception e) {
            AdhanScheduler.log(this, title, "fallback:" + e.getClass().getSimpleName());
            postSoundingNotification(this, sound, title, body);
            stopSelf();
            return START_NOT_STICKY;
        }
        play(sound);
        return START_NOT_STICKY;
    }

    private void play(String sound) {
        release();
        AudioManager am = (AudioManager) getSystemService(AUDIO_SERVICE);
        boolean inCall = am != null && (am.getMode() == AudioManager.MODE_IN_CALL || am.getMode() == AudioManager.MODE_IN_COMMUNICATION);
        int res = (sound == null || sound.isEmpty()) ? 0 : getResources().getIdentifier(sound, "raw", getPackageName());
        if (res == 0 || inCall) {
            AdhanScheduler.log(this, title, inCall ? "call" : "nosound");
            handler.postDelayed(() -> finish(true), 1500);
            return;
        }
        try {
            PowerManager pm = (PowerManager) getSystemService(POWER_SERVICE);
            if (pm != null) {
                wakeLock = pm.newWakeLock(PowerManager.PARTIAL_WAKE_LOCK, "yaqeen:adhan");
                wakeLock.acquire(5 * 60 * 1000L);
            }
            player = new MediaPlayer();
            player.setAudioAttributes(new AudioAttributes.Builder()
                    .setUsage(AudioAttributes.USAGE_ALARM)
                    .setContentType(AudioAttributes.CONTENT_TYPE_MUSIC)
                    .build());
            player.setDataSource(this, Uri.parse("android.resource://" + getPackageName() + "/" + res));
            player.setOnCompletionListener(mp -> finish(true));
            player.setOnErrorListener((mp, w, x) -> { finish(true); return true; });
            player.prepare();
            int vol = am == null ? -1 : am.getStreamVolume(AudioManager.STREAM_ALARM);
            if (vol == 0) {
                // Alarm volume is at zero: raise it just for the adhan, then put it back afterwards.
                try {
                    int max = am.getStreamMaxVolume(AudioManager.STREAM_ALARM);
                    am.setStreamVolume(AudioManager.STREAM_ALARM, Math.max(1, Math.round(max * 0.6f)), 0);
                    restoreVol = 0;
                    vol = am.getStreamVolume(AudioManager.STREAM_ALARM);
                } catch (Exception ignored) {}
            }
            player.start();
            AdhanScheduler.log(this, title, vol == 0 ? "played:muted" : (restoreVol == 0 ? "played:raised" : "played"));
        } catch (Exception e) {
            AdhanScheduler.log(this, title, "error:" + e.getClass().getSimpleName());
            finish(true);
        }
    }

    private int restoreVol = -1;

    private void release() {
        if (restoreVol >= 0) {
            try {
                AudioManager am = (AudioManager) getSystemService(AUDIO_SERVICE);
                if (am != null) am.setStreamVolume(AudioManager.STREAM_ALARM, restoreVol, 0);
            } catch (Exception ignored) {}
            restoreVol = -1;
        }
        if (player != null) {
            try { player.stop(); } catch (Exception ignored) {}
            player.release();
            player = null;
        }
        if (wakeLock != null && wakeLock.isHeld()) wakeLock.release();
        wakeLock = null;
    }

    /** Stops playback; when the adhan ends by itself a normal notification stays behind. */
    private void finish(boolean leaveNotice) {
        handler.removeCallbacksAndMessages(null);
        release();
        if (Build.VERSION.SDK_INT >= 24) stopForeground(STOP_FOREGROUND_REMOVE);
        else stopForeground(true);
        if (leaveNotice && title != null && !title.isEmpty()) postPlainNotification(this, title, body);
        stopSelf();
    }

    @Override
    public void onDestroy() {
        release();
        super.onDestroy();
    }
}
