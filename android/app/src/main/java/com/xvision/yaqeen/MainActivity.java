package com.xvision.yaqeen;

import android.content.Intent;
import android.os.Bundle;
import android.webkit.WebView;
import androidx.activity.EdgeToEdge;
import com.getcapacitor.BridgeActivity;
import org.json.JSONObject;

public class MainActivity extends BridgeActivity {

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        registerPlugin(YaqeenNativePlugin.class);
        super.onCreate(savedInstanceState);
        EdgeToEdge.enable(this);
        grabLink(getIntent());
    }

    @Override
    protected void onNewIntent(Intent intent) {
        super.onNewIntent(intent);
        grabLink(intent);
        String l = YaqeenNativePlugin.pendingLink;
        if (l != null && getBridge() != null && getBridge().getWebView() != null) {
            YaqeenNativePlugin.pendingLink = null;
            WebView w = getBridge().getWebView();
            w.post(() -> w.evaluateJavascript("location.hash=" + JSONObject.quote(l) + ";", null));
        }
    }

    /** Widgets open the app with a section link such as "#prayer" or "#page-42". */
    private void grabLink(Intent i) {
        if (i == null) return;
        String l = i.getStringExtra("yaqeen_link");
        if (l != null && l.matches("#[a-z0-9-]{1,20}")) {
            YaqeenNativePlugin.pendingLink = l;
            i.removeExtra("yaqeen_link");
        }
    }
}
