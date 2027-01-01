package pk.ayansgames.lahoredash;
import android.app.Activity;
import android.graphics.Color;

import android.os.Bundle;
import android.view.*;
import android.webkit.*;
import java.io.*;
import java.nio.charset.StandardCharsets;
public final class RunActivity extends Activity {
    private static final String HOST = "appassets.androidplatform.net";
    private WebView game;
    private void fullScreen() {
        if (android.os.Build.VERSION.SDK_INT >= 30) {
            WindowInsetsController ctl = getWindow().getInsetsController();
            if (ctl != null) {
                ctl.setSystemBarsBehavior(WindowInsetsController.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);
                ctl.hide(WindowInsets.Type.systemBars());
            }
        } else {
            getWindow().getDecorView().setSystemUiVisibility(
                View.SYSTEM_UI_FLAG_FULLSCREEN | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION |
                View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY | View.SYSTEM_UI_FLAG_LAYOUT_STABLE |
                View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION);
        }
    }
    @Override protected void onCreate(Bundle b) {
        super.onCreate(b);
        game = new WebView(this);
        game.setBackgroundColor(Color.rgb(3,72,65));
        game.setOverScrollMode(View.OVER_SCROLL_NEVER);
        game.setVerticalScrollBarEnabled(false);
        game.setHorizontalScrollBarEnabled(false);
        WebSettings web = game.getSettings();
        web.setJavaScriptEnabled(true);
        web.setDomStorageEnabled(true);
        web.setAllowFileAccess(false);
        web.setAllowContentAccess(false);
        web.setGeolocationEnabled(false);
        web.setMediaPlaybackRequiresUserGesture(false);
        web.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
        web.setSupportZoom(false);
        game.setWebViewClient(new WebViewClient() {
            @Override public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) { return true; }
        });
        setContentView(game);
        fullScreen();
        try (InputStream input = getAssets().open("index.html");
             ByteArrayOutputStream output = new ByteArrayOutputStream()) {
            byte[] block = new byte[32768];
            int n;
            while ((n = input.read(block)) != -1) output.write(block,0,n);
            String page = new String(output.toByteArray(), StandardCharsets.UTF_8);
            game.loadDataWithBaseURL("https://" + HOST + "/",page,"text/html","UTF-8",null);
        } catch(IOException e) { throw new IllegalStateException(e); }
    }
    @Override public void onWindowFocusChanged(boolean focus){
        super.onWindowFocusChanged(focus);
        if(focus)fullScreen();
    }
    @Override public void onBackPressed(){
        game.evaluateJavascript("typeof gameBack==='function'&&(document.getElementById('wardrobe').open||document.getElementById('sounds').open||mode!=='home') ? (gameBack(),true) : false",
            new ValueCallback<String>() {
                public void onReceiveValue(String r){ if(!"true".equals(r))finish(); }
            });
    }
    @Override protected void onPause(){
        game.evaluateJavascript("if(typeof window.onblur==='function')window.onblur()",null);
        game.onPause();
        super.onPause();
    }
    @Override protected void onResume(){
        super.onResume();
        if(game!=null)game.onResume();
    }
    @Override protected void onDestroy(){
        if(game!=null){ if(game.getParent() instanceof ViewGroup)((ViewGroup)game.getParent()).removeView(game);game.destroy();game=null; }
        super.onDestroy();
    }
}
