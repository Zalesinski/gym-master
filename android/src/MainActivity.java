package app.gymmaster.journal;

import android.annotation.SuppressLint;
import android.app.Activity;
import android.graphics.Color;
import android.graphics.Insets;
import android.os.Build;
import android.os.Bundle;
import android.webkit.*;
import android.widget.FrameLayout;
import java.io.ByteArrayInputStream;
import java.io.IOException;

public final class MainActivity extends Activity {
    private static final String ORIGIN = "https://appassets.androidplatform.net/";
    private WebView web;
    private JournalStore store;

    @Override @SuppressLint("SetJavaScriptEnabled")
    protected void onCreate(Bundle saved) {
        super.onCreate(saved);
        store = new JournalStore(getApplicationContext());
        FrameLayout root = new FrameLayout(this);
        web = new WebView(this);
        root.setBackgroundColor(Color.rgb(11,11,12));
        web.setBackgroundColor(Color.rgb(11,11,12));
        root.addView(web, new FrameLayout.LayoutParams(-1,-1));
        if (Build.VERSION.SDK_INT >= 35) {
            root.setOnApplyWindowInsetsListener((view, insets) -> {
                Insets safe = insets.getInsets(android.view.WindowInsets.Type.systemBars()
                    | android.view.WindowInsets.Type.displayCutout() | android.view.WindowInsets.Type.ime());
                view.setPadding(safe.left, safe.top, safe.right, safe.bottom);
                return android.view.WindowInsets.CONSUMED;
            });
        }
        setContentView(root);
        WebSettings settings = web.getSettings();
        settings.setAllowFileAccess(false);
        settings.setAllowContentAccess(false);
        settings.setBlockNetworkLoads(true);
        settings.setJavaScriptEnabled(true);
        settings.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
        web.setWebViewClient(new WebViewClient() {
            @Override public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest request) {
                return true; // All navigation is internal to the initial document.
            }
            @Override public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest request) {
                String url = request.getUrl().toString();
                if (url.startsWith(ORIGIN)) {
                    String file = url.substring(ORIGIN.length());
                    String type = resourceType(file);
                    if (type != null) {
                        try {
                            return new WebResourceResponse(type, type.startsWith("text/") ? "UTF-8" : null,
                                getAssets().open(file));
                        } catch (IOException ignored) { }
                    }
                }
                return new WebResourceResponse("text/plain", "UTF-8", 404, "Not Found", null,
                    new ByteArrayInputStream(new byte[0]));
            }
        });
        web.addJavascriptInterface(store, "GymJournal");
        web.loadUrl(ORIGIN + "index.html");
    }

    private static String resourceType(String file) {
        switch (file) {
            case "index.html": return "text/html";
            case "style.css": return "text/css";
            case "app.js": case "model.js": case "views.js": case "catalog.js": case "art.js": case "reorder.js":
                return "text/javascript";
            case "media/plates.jpg": return "image/jpeg";
            case "media/inter.woff2": case "media/barlow.woff2": return "font/woff2";
            default: return file.matches("media/exercises/[a-zA-Z]+[.]jpg") ? "image/jpeg" : null;
        }
    }

    @Override public void onBackPressed() {
        web.evaluateJavascript("typeof window.journalBack === 'function' && window.journalBack()", result -> {
            if (!"true".equals(result)) moveTaskToBack(true);
        });
    }

    @Override protected void onDestroy() {
        web.removeJavascriptInterface("GymJournal");
        web.destroy();
        store.close();
        super.onDestroy();
    }
}
