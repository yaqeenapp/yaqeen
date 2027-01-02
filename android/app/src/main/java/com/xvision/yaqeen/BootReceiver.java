package com.xvision.yaqeen;

import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import androidx.core.content.ContextCompat;

/** After a restart or an app update, sets the adhan alarms again and restarts the unlock dhikr. */
public class BootReceiver extends BroadcastReceiver {
    @Override
    public void onReceive(Context context, Intent intent) {
        AdhanScheduler.scheduleAll(context);
        try { WidgetUpdater.updateAll(context); } catch (Exception ignored) {}
        if (AdhanScheduler.prefs(context).getBoolean(DhikrService.KEY_ON, false)) {
            try {
                ContextCompat.startForegroundService(context, new Intent(context, DhikrService.class));
            } catch (Exception ignored) {}
        }
    }
}
