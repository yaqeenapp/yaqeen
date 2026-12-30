package com.xvision.yaqeen;

import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.os.PowerManager;
import androidx.core.content.ContextCompat;

/** Fires at prayer time and starts the service that plays the adhan. */
public class AdhanReceiver extends BroadcastReceiver {
    @Override
    public void onReceive(Context context, Intent intent) {
        if (!AdhanScheduler.ACTION_ADHAN.equals(intent.getAction())) return;
        PowerManager pm = (PowerManager) context.getSystemService(Context.POWER_SERVICE);
        PowerManager.WakeLock wl = pm == null ? null : pm.newWakeLock(PowerManager.PARTIAL_WAKE_LOCK, "yaqeen:adhanStart");
        if (wl != null) wl.acquire(10_000L);
        String title = intent.getStringExtra("title");
        Intent s = new Intent(context, AdhanService.class).putExtras(intent);
        try {
            ContextCompat.startForegroundService(context, s);
        } catch (Exception e) {
            // The phone refused to start the player in the background: ring the adhan as a notification sound instead.
            AdhanScheduler.log(context, title, "fallback:" + e.getClass().getSimpleName());
            AdhanService.postSoundingNotification(context, intent.getStringExtra("sound"), title, intent.getStringExtra("body"));
        } finally {
            if (wl != null && wl.isHeld()) wl.release();
        }
    }
}
