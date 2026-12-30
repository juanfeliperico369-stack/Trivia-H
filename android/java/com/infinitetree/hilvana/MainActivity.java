package com.infinitetree.hilvana;

import android.app.Activity;
import android.content.Intent;
import android.graphics.Color;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.view.View;
import android.view.WindowInsets;
import android.webkit.JavascriptInterface;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;

/** HILVANA — contenedor Android: una WebView con el juego (assets/index.html), sin internet ni permisos de datos. */
public class MainActivity extends Activity {
    WebView web;
    android.window.OnBackInvokedCallback atras;

    /** Puente mínimo: solo compartir el texto de la historia con el menú de Android. */
    public class Puente {
        @JavascriptInterface
        public void compartir(String texto) {
            if (texto == null) return;
            if (texto.length() > 4000) texto = texto.substring(0, 4000);
            final Intent i = new Intent(Intent.ACTION_SEND).setType("text/plain").putExtra(Intent.EXTRA_TEXT, texto);
            runOnUiThread(() -> { try { startActivity(Intent.createChooser(i, null)); } catch (Exception e) { } });
        }
    }

    @Override
    protected void onCreate(Bundle b) {
        super.onCreate(b);
        web = new WebView(this);
        web.setBackgroundColor(Color.parseColor("#d6e2da"));
        setContentView(web);
        if (Build.VERSION.SDK_INT >= 30) {
            web.setOnApplyWindowInsetsListener((View v, WindowInsets in) -> {
                android.graphics.Insets s = in.getInsets(WindowInsets.Type.systemBars() | WindowInsets.Type.displayCutout() | WindowInsets.Type.ime());
                v.setPadding(s.left, s.top, s.right, s.bottom);
                return WindowInsets.CONSUMED;
            });
        }
        // Desde Android 16 (target 36) el sistema ya no llama a onBackPressed: el gesto atrás llega por aquí
        if (Build.VERSION.SDK_INT >= 33) { atras = this::volver; getOnBackInvokedDispatcher().registerOnBackInvokedCallback(android.window.OnBackInvokedDispatcher.PRIORITY_DEFAULT, atras); }
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setAllowFileAccess(true);                    // solo para cargar el juego desde assets
        s.setAllowFileAccessFromFileURLs(false);
        s.setAllowUniversalAccessFromFileURLs(false);
        s.setAllowContentAccess(false);
        s.setGeolocationEnabled(false);
        s.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
        if (Build.VERSION.SDK_INT >= 26) s.setSafeBrowsingEnabled(true);
        s.setJavaScriptCanOpenWindowsAutomatically(false);
        s.setSupportMultipleWindows(false);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setTextZoom(100);
        web.addJavascriptInterface(new Puente(), "AndroidApp");
        // Seguridad: la WebView solo muestra el juego; cualquier otro enlace se abre fuera
        web.setWebViewClient(new WebViewClient() {
            @Override
            public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
                Uri u = r.getUrl();
                if ("file".equals(u.getScheme()) && u.getPath() != null && u.getPath().startsWith("/android_asset/")) return false;
                if ("https".equals(u.getScheme())) { try { startActivity(new Intent(Intent.ACTION_VIEW, u)); } catch (Exception e) { } }
                return true;
            }
        });
        if (b != null) web.restoreState(b); else web.loadUrl("file:///android_asset/index.html");
    }

    @Override
    protected void onSaveInstanceState(Bundle b) { super.onSaveInstanceState(b); web.saveState(b); }

    @Override
    public void onBackPressed() { volver(); }

    void volver() {
        web.evaluateJavascript("window.HilvanaAtras ? HilvanaAtras() : false", v -> { if (!"true".equals(v)) finish(); });
    }

    @Override
    protected void onDestroy() {
        if (Build.VERSION.SDK_INT >= 33 && atras != null) getOnBackInvokedDispatcher().unregisterOnBackInvokedCallback(atras);
        web.destroy(); super.onDestroy(); }
}
