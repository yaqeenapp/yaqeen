package com.xvision.yaqeen;

import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import androidx.core.content.ContextCompat;

/** Fires at prayer time and starts the service that plays the adhan. */
public class AdhanReceiver extends BroadcastReceiver {
    @Override
    public void onReceive(Context context, Intent intent) {
        if (!AdhanScheduler.ACTION_ADHAN.equals(intent.getAction())) return;
        Intent s = new Intent(context, AdhanService.class).putExtras(intent);
        try {
            ContextCompat.startForegroundService(context, s);
        } catch (Exception e) {
            // The phone refused a background start: still tell the user it is prayer time.
            AdhanService.postPlainNotification(context, intent.getStringExtra("title"), intent.getStringExtra("body"));
        }
    }
}
