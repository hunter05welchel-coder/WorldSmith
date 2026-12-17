package com.hunter.worldsmith;

import android.app.Activity;
import android.content.ClipData;
import android.content.ClipboardManager;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.net.Uri;
import android.os.Bundle;
import android.os.Handler;
import android.os.Looper;
import android.print.PrintAttributes;
import android.print.PrintManager;
import android.webkit.ValueCallback;
import android.webkit.JavascriptInterface;
import android.webkit.WebChromeClient;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;

import org.json.JSONObject;

import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.nio.charset.StandardCharsets;
import java.util.Iterator;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;

/**
 * Worldsmith: the screens are the web page in assets/index.html. This activity hosts it and gives
 * it four things a page can't do on its own: keep files on the phone, keep settings, talk to
 * GitHub without browser restrictions, and open links in the browser.
 */
public class MainActivity extends Activity {

    private WebView web;
    private final Handler main = new Handler(Looper.getMainLooper());
    private final ExecutorService io = Executors.newFixedThreadPool(4);
    private ValueCallback<Uri[]> pickCallback;
    private static final int PICK = 42;

    @Override
    protected void onCreate(Bundle saved) {
        super.onCreate(saved);
        web = new WebView(this);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setAllowFileAccess(true);
        web.setBackgroundColor(0xFF0E0C0B);
        web.setWebViewClient(new WebViewClient() {
            @Override
            public boolean shouldOverrideUrlLoading(WebView v, String url) {
                if (url.startsWith("file:")) return false;
                openUrl(url);
                return true;
            }
        });
        web.setWebChromeClient(new WebChromeClient() {
            // Lets the page's "+ Picture" open the phone's photo picker.
            @Override
            public boolean onShowFileChooser(WebView v, ValueCallback<Uri[]> cb, FileChooserParams params) {
                if (pickCallback != null) pickCallback.onReceiveValue(null);
                pickCallback = cb;
                try {
                    startActivityForResult(params.createIntent(), PICK);
                } catch (Exception e) {
                    pickCallback = null;
                    return false;
                }
                return true;
            }
        });
        web.addJavascriptInterface(new Bridge(), "Native");
        setContentView(web);
        web.loadUrl("file:///android_asset/index.html");
    }

    /** Back goes back inside the app (closes a sheet, then the previous screen); on the home screen it leaves. */
    @Override
    public void onBackPressed() {
        web.evaluateJavascript("(window.__back&&window.__back())?1:0", v -> {
            if (!"1".equals(v)) moveTaskToBack(true);
        });
    }

    @Override
    protected void onActivityResult(int request, int result, Intent data) {
        if (request == PICK && pickCallback != null) {
            pickCallback.onReceiveValue(WebChromeClient.FileChooserParams.parseResult(result, data));
            pickCallback = null;
            return;
        }
        super.onActivityResult(request, result, data);
    }

    @Override
    protected void onPause() {
        // Flush/suspend the living world before WebView timers are paused.
        if (web != null) {
            // Wait for the synchronous JS-to-native save call to finish before pausing WebView timers.
            web.evaluateJavascript("window.__appBackground&&window.__appBackground()", value -> {
                if (web != null) web.onPause();
            });
        }
        super.onPause();
    }

    @Override
    protected void onResume() {
        super.onResume();
        if (web != null) {
            web.onResume();
            // Foreground notification never resumes Marrow; the page only refreshes UI/sync.
            web.evaluateJavascript("window.__resume&&window.__resume()", null);
        }
    }

    private void openUrl(String url) {
        try { startActivity(new Intent(Intent.ACTION_VIEW, Uri.parse(url))); } catch (Exception ignored) { }
    }

    private SharedPreferences prefs() { return getSharedPreferences("worldsmith", Context.MODE_PRIVATE); }

    private static String readAll(InputStream in) throws java.io.IOException {
        ByteArrayOutputStream out = new ByteArrayOutputStream();
        byte[] buf = new byte[16384];
        int n;
        while ((n = in.read(buf)) > 0) out.write(buf, 0, n);
        return out.toString("UTF-8");
    }

    private class Bridge {
        @JavascriptInterface public String getPref(String k) { return prefs().getString(k, ""); }
        @JavascriptInterface public void setPref(String k, String v) { prefs().edit().putString(k, v).apply(); }

        @JavascriptInterface public String readFile(String name) {
            File f = new File(getFilesDir(), name.replaceAll("[^A-Za-z0-9._-]", "_"));
            File backup = new File(getFilesDir(), f.getName() + ".bak");
            if (!f.exists() && backup.exists()) f = backup;
            if (!f.exists()) return "";
            try (InputStream in = new FileInputStream(f)) { return readAll(in); }
            catch (Exception e) {
                if (backup.exists() && !f.equals(backup)) {
                    try (InputStream in = new FileInputStream(backup)) { return readAll(in); }
                    catch (Exception ignored) { }
                }
                return "";
            }
        }

        @JavascriptInterface public boolean writeFile(String name, String text) {
            File dir = getFilesDir();
            File target = new File(dir, name.replaceAll("[^A-Za-z0-9._-]", "_"));
            File temp = new File(dir, target.getName() + ".tmp");
            File backup = new File(dir, target.getName() + ".bak");
            boolean targetExists = target.exists();
            try {
                if (temp.exists() && !temp.delete()) return false;
                try (FileOutputStream out = new FileOutputStream(temp)) {
                    out.write((text == null ? "" : text).getBytes(StandardCharsets.UTF_8));
                    out.flush();
                    out.getFD().sync();
                }
                if (targetExists && backup.exists() && !backup.delete()) { temp.delete(); return false; }
                if (targetExists && !target.renameTo(backup)) { temp.delete(); return false; }
                if (!temp.renameTo(target)) {
                    if (!target.exists() && backup.exists()) backup.renameTo(target);
                    temp.delete();
                    return false;
                }
                if (backup.exists()) backup.delete();
                return true;
            } catch (Exception e) {
                if (temp.exists()) temp.delete();
                if (!target.exists() && backup.exists()) backup.renameTo(target);
                return false;
            }
        }

        @JavascriptInterface public String appVersion() {
            try { return getPackageManager().getPackageInfo(getPackageName(), 0).versionName; } catch (Exception e) { return "?"; }
        }

        @JavascriptInterface public void openUrl(String url) { main.post(() -> MainActivity.this.openUrl(url)); }

        /** Opens Android's print screen for what's on the page, where "Save as PDF" makes the PDF. */
        @JavascriptInterface public void print(String name) {
            main.post(() -> {
                PrintManager pm = (PrintManager) getSystemService(Context.PRINT_SERVICE);
                String job = (name == null || name.isEmpty() ? "Worldsmith" : name);
                pm.print(job, web.createPrintDocumentAdapter(job), new PrintAttributes.Builder().build());
            });
        }

        @JavascriptInterface public void copy(String text) {
            ClipboardManager cm = (ClipboardManager) getSystemService(Context.CLIPBOARD_SERVICE);
            cm.setPrimaryClip(ClipData.newPlainText("Worldsmith", text));
        }

        /** Makes a web request off the main thread and answers with window.__http(id, status, body). */
        @JavascriptInterface public void http(String id, String method, String url, String headers, String body) {
            io.execute(() -> {
                int status = 0;
                String text;
                HttpURLConnection c = null;
                try {
                    c = (HttpURLConnection) new URL(url).openConnection();
                    c.setRequestMethod(method);
                    c.setConnectTimeout(15000);
                    c.setReadTimeout(30000);
                    JSONObject h = new JSONObject(headers == null || headers.isEmpty() ? "{}" : headers);
                    for (Iterator<String> it = h.keys(); it.hasNext(); ) { String k = it.next(); c.setRequestProperty(k, h.getString(k)); }
                    if (body != null && !body.isEmpty()) {
                        c.setDoOutput(true);
                        try (OutputStream out = c.getOutputStream()) { out.write(body.getBytes(StandardCharsets.UTF_8)); }
                    }
                    status = c.getResponseCode();
                    InputStream in = status >= 400 ? c.getErrorStream() : c.getInputStream();
                    text = in == null ? "" : readAll(in);
                } catch (Exception e) {
                    text = String.valueOf(e.getMessage());
                } finally {
                    if (c != null) c.disconnect();
                }
                final String js = "window.__http(" + JSONObject.quote(id) + "," + status + "," + JSONObject.quote(text) + ")";
                main.post(() -> web.evaluateJavascript(js, null));
            });
        }
    }
}
