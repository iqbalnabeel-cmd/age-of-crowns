package com.nabeel.ageofcrowns;

import android.app.Activity;
import android.content.Intent;
import android.content.pm.ApplicationInfo;
import android.graphics.Insets;
import android.os.Build;
import android.os.Bundle;
import android.view.Gravity;
import android.view.View;
import android.view.WindowInsets;
import android.webkit.RenderProcessGoneDetail;
import android.webkit.ValueCallback;
import android.webkit.WebResourceError;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.Button;
import android.widget.FrameLayout;
import android.widget.LinearLayout;
import android.widget.TextView;

/**
 * A full screen window onto the live game. The game itself is not in here, so a new game version
 * needs no new app. Saves live in this app's own storage, keyed by the address below: changing
 * GAME_URL to another site leaves every saved game behind.
 *
 * Plain Java 7 style (no lambdas) because the build uses Ubuntu's dx.
 */
public class MainActivity extends Activity {
    static final String GAME_URL = "https://iqbalnabeel-cmd.github.io/age-of-crowns/";

    /**
     * Back closes whatever the game has open. The game already does that for the Escape key, so
     * send one and see if any part of the page changed. The split window ignores Escape, so it is
     * closed by name. Answers true if something was closed.
     */
    static final String BACK_JS =
        "(function(){"
        + "var s=document.getElementById('splitdlg');"
        + "if(s&&s.classList.contains('show')){s.classList.remove('show');return true;}"
        + "function look(){return Array.prototype.map.call(document.querySelectorAll('[id]'),"
        + "function(e){return e.id+'|'+(e.getAttribute('class')||'')+'|'+(e.style?e.style.display:'');}).join();}"
        + "var before=look();"
        + "document.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape'}));"
        + "if(look()!==before)return true;"
        + "var l=document.getElementById('lobby');"
        + "if(l&&l.classList.contains('show')){l.classList.remove('show');return true;}"
        + "return false;})()";

    private FrameLayout root;
    private WebView web;
    private View offline;
    /** Second try, from the copy the phone kept of the game, when the internet is not there. */
    private boolean tryingSavedCopy;
    private boolean failed;

    @Override
    protected void onCreate(Bundle state) {
        super.onCreate(state);
        WebView.setWebContentsDebuggingEnabled(
            (getApplicationInfo().flags & ApplicationInfo.FLAG_DEBUGGABLE) != 0);   // test builds only
        root = new FrameLayout(this);
        root.setBackgroundColor(getColor(R.color.bg));
        offline = buildOffline();
        web = buildWeb();
        root.addView(web, fill());
        root.addView(offline, fill());
        keepClearOfBars();
        setContentView(root);
        load(false);
    }

    private static FrameLayout.LayoutParams fill() {
        return new FrameLayout.LayoutParams(FrameLayout.LayoutParams.MATCH_PARENT,
            FrameLayout.LayoutParams.MATCH_PARENT);
    }

    private WebView buildWeb() {
        WebView w = new WebView(this);
        w.setBackgroundColor(getColor(R.color.bg));
        w.setOverScrollMode(View.OVER_SCROLL_NEVER);
        WebSettings s = w.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);      // saved games
        s.setUseWideViewPort(true);        // honour the page's own phone layout
        s.setTextZoom(100);                // same text size as in the browser
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(false);
        w.setWebViewClient(new Client());
        return w;
    }

    private void load(boolean savedCopy) {
        tryingSavedCopy = savedCopy;
        failed = false;
        web.getSettings().setCacheMode(savedCopy
            ? WebSettings.LOAD_CACHE_ELSE_NETWORK : WebSettings.LOAD_DEFAULT);
        web.loadUrl(GAME_URL);
    }

    private class Client extends WebViewClient {
        @Override
        public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
            if (!r.isForMainFrame() || r.getUrl().toString().startsWith(GAME_URL)) return false;
            try {
                startActivity(new Intent(Intent.ACTION_VIEW, r.getUrl()));
            } catch (RuntimeException e) {
                // nothing on this phone opens that kind of link
            }
            return true;
        }

        @Override
        public void onReceivedError(WebView v, WebResourceRequest r, WebResourceError e) {
            if (r.isForMainFrame()) loadFailed();
        }

        @Override
        public void onReceivedHttpError(WebView v, WebResourceRequest r, WebResourceResponse e) {
            if (r.isForMainFrame()) loadFailed();
        }

        @Override
        public void onPageFinished(WebView v, String url) {
            if (!failed) {
                offline.setVisibility(View.GONE);
                web.setVisibility(View.VISIBLE);
            }
        }

        @Override
        public boolean onRenderProcessGone(WebView v, RenderProcessGoneDetail d) {
            // Android can take the page's memory back while the app is hidden. Start it again
            // rather than crash: the game picks up from its own save.
            root.removeView(web);
            web.destroy();
            web = buildWeb();
            root.addView(web, 0, fill());
            load(false);
            return true;
        }
    }

    private void loadFailed() {
        failed = true;
        web.setVisibility(View.INVISIBLE);   // never show the browser's own error page
        if (tryingSavedCopy) {
            offline.setVisibility(View.VISIBLE);
            return;
        }
        web.post(new Runnable() {
            @Override public void run() { load(true); }
        });
    }

    private View buildOffline() {
        LinearLayout box = new LinearLayout(this);
        box.setOrientation(LinearLayout.VERTICAL);
        box.setGravity(Gravity.CENTER);
        int pad = Math.round(24 * getResources().getDisplayMetrics().density);
        box.setPadding(pad, pad, pad, pad);
        box.setBackgroundColor(getColor(R.color.bg));
        TextView t = new TextView(this);
        t.setText("The game could not load.\nCheck your internet, then try again.\nYour saved games are safe.");
        t.setTextSize(17);
        t.setGravity(Gravity.CENTER);
        t.setPadding(0, 0, 0, pad);
        box.addView(t);
        Button b = new Button(this);
        b.setText("Try again");
        b.setOnClickListener(new View.OnClickListener() {
            @Override public void onClick(View v) {
                offline.setVisibility(View.GONE);
                load(false);
            }
        });
        box.addView(b, new LinearLayout.LayoutParams(
            LinearLayout.LayoutParams.WRAP_CONTENT, LinearLayout.LayoutParams.WRAP_CONTENT));
        box.setVisibility(View.GONE);
        return box;
    }

    /** Android 15 and later draw apps under the status bar, camera and keyboard. Stay clear of them. */
    private void keepClearOfBars() {
        if (Build.VERSION.SDK_INT < 30) return;   // older versions do this themselves
        getWindow().setDecorFitsSystemWindows(false);
        root.setOnApplyWindowInsetsListener(new View.OnApplyWindowInsetsListener() {
            @Override public WindowInsets onApplyWindowInsets(View v, WindowInsets in) {
                Insets i = in.getInsets(WindowInsets.Type.systemBars()
                    | WindowInsets.Type.displayCutout() | WindowInsets.Type.ime());
                v.setPadding(i.left, i.top, i.right, i.bottom);
                return WindowInsets.CONSUMED;
            }
        });
    }

    @Override
    public void onBackPressed() {
        if (offline.getVisibility() == View.VISIBLE) {
            moveTaskToBack(true);
            return;
        }
        web.evaluateJavascript(BACK_JS, new ValueCallback<String>() {
            @Override public void onReceiveValue(String closedSomething) {
                // Nothing open: step out to the home screen but keep the game where it was.
                if (!"true".equals(closedSomething)) moveTaskToBack(true);
            }
        });
    }

    @Override
    protected void onPause() {
        web.onPause();
        super.onPause();
    }

    @Override
    protected void onResume() {
        super.onResume();
        web.onResume();
    }

    @Override
    protected void onDestroy() {
        root.removeView(web);
        web.destroy();
        super.onDestroy();
    }
}
