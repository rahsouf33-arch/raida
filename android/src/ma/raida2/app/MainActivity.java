package ma.raida2.app;

import android.app.Activity;
import android.content.ContentValues;
import android.content.Context;
import android.content.Intent;
import android.content.pm.PackageInfo;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.Environment;
import android.os.Handler;
import android.print.PrintAttributes;
import android.print.PrintManager;
import android.provider.MediaStore;
import android.speech.tts.TextToSpeech;
import android.util.Base64;
import android.view.KeyEvent;
import android.webkit.DownloadListener;
import android.webkit.JavascriptInterface;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.Toast;

import java.io.BufferedReader;
import java.io.File;
import java.io.FileOutputStream;
import java.io.InputStreamReader;
import java.io.OutputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.util.ArrayList;
import java.util.List;
import java.util.Locale;

/* The native shell around the web app. Five bridges are exposed to the page,
   and the page only works when every one of them is present:
     RaidaVersion  versionName / versionCode / openUrl / checkUpdate
     RaidaSave     save(name, mime, base64) into Downloads
     RaidaTTS      languages / ready / diagnose / speak / stop
     RaidaPrint    print(html, name) through the system print dialog
     RaidaShare    share(text) through the system chooser
   engine.js reads window.RaidaVersion to know it runs inside the app, so a
   shell without that bridge silently loses the in-app update check. */
public class MainActivity extends Activity {

    private WebView web;
    private TextToSpeech tts;
    private final Handler ui = new Handler();

    private volatile String ttsLangs = "";
    private volatile boolean ttsReady = false;
    private volatile String ttsError = "";
    private volatile String pendingText = null;
    private volatile String pendingLang = null;
    private volatile float pendingRate = 1f;

    @Override
    protected void onCreate(Bundle state) {
        super.onCreate(state);

        /* theme: the icon's teal on the status bar and the navigation bar */
        getWindow().setStatusBarColor(0xFF2F9FAE);
        getWindow().setNavigationBarColor(0xFF2F9FAE);

        web = new WebView(this);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setAllowFileAccess(true);
        s.setAllowContentAccess(true);
        s.setLoadWithOverviewMode(true);
        s.setUseWideViewPort(true);
        s.setSupportZoom(false);
        s.setMediaPlaybackRequiresUserGesture(false);

        /* every link that leaves the bundled page opens in the phone's own
           app (Telegram, Facebook, the browser); file:// stays inside. */
        web.setWebViewClient(new WebViewClient() {
            @Override
            public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                Uri u = request == null ? null : request.getUrl();
                return openExternal(u == null ? null : u.toString());
            }

            @Override
            public boolean shouldOverrideUrlLoading(WebView view, String url) {
                return openExternal(url);
            }
        });

        web.addJavascriptInterface(new Bridge(), "RaidaSave");
        web.addJavascriptInterface(new TtsBridge(), "RaidaTTS");
        web.addJavascriptInterface(new PrintBridge(), "RaidaPrint");
        web.addJavascriptInterface(new ShareBridge(), "RaidaShare");
        web.addJavascriptInterface(new VersionBridge(), "RaidaVersion");

        web.setDownloadListener(new DownloadListener() {
            @Override
            public void onDownloadStart(String url, String userAgent, String disposition,
                                        String mime, long len) {
                if (url != null && url.startsWith("blob:")) {
                    String js = "(function(){var x=new XMLHttpRequest();x.open('GET','" + url
                            + "',true);x.responseType='blob';x.onload=function(){var r=new FileReader();"
                            + "r.onloadend=function(){RaidaSave.save('raida2.pdf','application/pdf',"
                            + "r.result.split(',')[1]);};r.readAsDataURL(x.response);};x.send();})();";
                    web.evaluateJavascript(js, null);
                }
            }
        });

        setContentView(web);
        web.loadUrl("file:///android_asset/www/index.html");

        tts = new TextToSpeech(this, new TextToSpeech.OnInitListener() {
            @Override
            public void onInit(int status) {
                if (status != TextToSpeech.SUCCESS || tts == null) { ttsError = "init_" + status; return; }
                try {
                    List<String> out = new ArrayList<String>();
                    for (Locale l : Locale.getAvailableLocales()) {
                        if (tts.isLanguageAvailable(l) >= TextToSpeech.LANG_AVAILABLE) {
                            String tag = l.getLanguage();
                            if (tag != null && tag.length() == 2 && !out.contains(tag)) out.add(tag);
                        }
                    }
                    StringBuilder sb = new StringBuilder();
                    for (String t : out) {
                        if (sb.length() > 0) sb.append(',');
                        sb.append(t);
                    }
                    ttsLangs = sb.toString();
                } catch (Exception e) {
                    ttsLangs = "";
                }
                ttsReady = true;
                if (pendingText != null) {
                    String t = pendingText, l = pendingLang;
                    float r = pendingRate;
                    pendingText = null; pendingLang = null;
                    doSpeak(t, l, r);
                }
            }
        });
    }

    /* ---------- version, update check, external links ---------- */

    public class VersionBridge {
        @JavascriptInterface
        public String versionName() {
            try {
                PackageInfo pi = getPackageManager().getPackageInfo(getPackageName(), 0);
                return pi.versionName == null ? "" : pi.versionName;
            } catch (Exception e) {
                return "";
            }
        }

        @JavascriptInterface
        public int versionCode() {
            try {
                PackageInfo pi = getPackageManager().getPackageInfo(getPackageName(), 0);
                return pi.versionCode;
            } catch (Exception e) {
                return 0;
            }
        }

        @JavascriptInterface
        public void openUrl(String url) {
            final String u = url;
            ui.post(new Runnable() {
                public void run() { openExternal(u); }
            });
        }

        /* the page calls this with the version.json address; the answer goes
           back into the page as window.__raidaUpdate(object or null). */
        @JavascriptInterface
        public void checkUpdate(final String url) {
            new Thread(new Runnable() {
                public void run() {
                    String json = null;
                    HttpURLConnection c = null;
                    try {
                        c = (HttpURLConnection) new URL(url).openConnection();
                        c.setConnectTimeout(8000);
                        c.setReadTimeout(8000);
                        c.setInstanceFollowRedirects(true);
                        c.setRequestProperty("Cache-Control", "no-cache");
                        if (c.getResponseCode() == 200) {
                            BufferedReader r = new BufferedReader(
                                    new InputStreamReader(c.getInputStream(), "UTF-8"));
                            StringBuilder sb = new StringBuilder();
                            String line;
                            while ((line = r.readLine()) != null) sb.append(line);
                            r.close();
                            String body = sb.toString().trim();
                            if (body.length() > 1 && body.charAt(0) == '{') json = body;
                        }
                    } catch (Exception e) {
                        json = null;
                    } finally {
                        if (c != null) {
                            try { c.disconnect(); } catch (Exception e) { }
                        }
                    }
                    final String payload = json == null ? "null" : json;
                    ui.post(new Runnable() {
                        public void run() {
                            String js = "(function(){try{var d=" + payload
                                    + ";if(window.__raidaUpdate)window.__raidaUpdate(d);}catch(e){}})();";
                            if (web != null) web.evaluateJavascript(js, null);
                        }
                    });
                }
            }).start();
        }
    }

    private boolean openExternal(String url) {
        if (url == null) return false;
        String u = url.trim();
        if (u.length() == 0) return false;
        if (u.startsWith("javascript:")) return true;
        if (u.startsWith("file://") || u.startsWith("about:") || u.startsWith("data:")) return false;
        try {
            Intent i = new Intent(Intent.ACTION_VIEW, Uri.parse(u));
            i.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
            startActivity(i);
        } catch (Exception e) {
            toast("\u0645\u0627 \u0644\u0642\u064a\u062a\u0634 \u062a\u0637\u0628\u064a\u0642 \u064a\u0641\u062a\u062d \u0647\u0627\u062f \u0627\u0644\u0631\u0627\u0628\u0637");
        }
        return true;
    }

    /* ---------- printing the exercise sheet ---------- */

    public class PrintBridge {
        @JavascriptInterface
        public void print(final String html, final String name) {
            ui.post(new Runnable() {
                public void run() {
                    final String job = (name == null || name.length() == 0) ? "raida" : name;
                    final WebView pv = new WebView(MainActivity.this);
                    WebSettings s = pv.getSettings();
                    s.setJavaScriptEnabled(true);
                    s.setAllowFileAccess(true);
                    s.setAllowContentAccess(true);
                    pv.setWebViewClient(new WebViewClient() {
                        @Override
                        public void onPageFinished(WebView view, String url) {
                            ui.postDelayed(new Runnable() {
                                public void run() { startPrint(pv, job); }
                            }, 400);
                        }
                    });
                    pv.loadDataWithBaseURL("file:///android_asset/www/", html, "text/html", "utf-8", null);
                }
            });
        }
    }

    private void startPrint(WebView view, String job) {
        try {
            PrintManager pm = (PrintManager) getSystemService(Context.PRINT_SERVICE);
            PrintAttributes attrs = new PrintAttributes.Builder()
                    .setMediaSize(PrintAttributes.MediaSize.ISO_A4)
                    .setResolution(new PrintAttributes.Resolution("raida", "raida", 600, 600))
                    .setMinMargins(PrintAttributes.Margins.NO_MARGINS)
                    .setColorMode(PrintAttributes.COLOR_MODE_COLOR)
                    .build();
            pm.print(job, view.createPrintDocumentAdapter(job), attrs);
        } catch (Exception e) {
            toast("\u0645\u0627 \u0642\u062f\u0631\u062a\u0634 \u0646\u0641\u062a\u062d \u0627\u0644\u0637\u0628\u0627\u0639\u0629");
        }
    }

    /* ---------- sharing the app ---------- */

    public class ShareBridge {
        @JavascriptInterface
        public void share(final String text) {
            ui.post(new Runnable() {
                public void run() {
                    try {
                        Intent i = new Intent(Intent.ACTION_SEND);
                        i.setType("text/plain");
                        i.putExtra(Intent.EXTRA_TEXT, text == null ? "" : text);
                        startActivity(Intent.createChooser(i, "\u0634\u0627\u0631\u0643 \u0631\u0627\u0626\u062f\u0629"));
                    } catch (Exception e) {
                        toast("\u0645\u0627 \u0642\u062f\u0631\u062a\u0634 \u0646\u0634\u0627\u0631\u0643");
                    }
                }
            });
        }
    }

    /* ---------- text to speech ---------- */

    public class TtsBridge {
        @JavascriptInterface
        public String languages() { return ttsLangs; }

        @JavascriptInterface
        public boolean ready() { return ttsReady; }

        @JavascriptInterface
        public String diagnose() {
            StringBuilder sb = new StringBuilder();
            sb.append("ready=").append(ttsReady);
            sb.append(";err=").append(ttsError);
            try {
                if (tts == null) {
                    sb.append(";tts=null");
                } else {
                    sb.append(";ar=").append(tts.isLanguageAvailable(new Locale("ar")));
                    sb.append(";arSA=").append(tts.isLanguageAvailable(new Locale("ar", "SA")));
                    sb.append(";arMA=").append(tts.isLanguageAvailable(new Locale("ar", "MA")));
                    sb.append(";fr=").append(tts.isLanguageAvailable(Locale.FRENCH));
                    sb.append(";engine=").append(tts.getDefaultEngine());
                    sb.append(";voices=").append(tts.getVoices() == null ? 0 : tts.getVoices().size());
                }
            } catch (Exception e) {
                sb.append(";ex=").append(e.getClass().getSimpleName());
            }
            return sb.toString();
        }

        /* the web layer calls speak(text, lang) with two arguments; Android's
           JS bridge matches on arity, so a missing rate must be an overload,
           not a defaulted parameter. */
        @JavascriptInterface
        public boolean speak(String text, String lang) {
            return speak(text, lang, 0.9f);
        }

        @JavascriptInterface
        public boolean speak(String text) {
            return speak(text, "ar", 0.9f);
        }

        @JavascriptInterface
        public boolean speak(String text, String lang, float rate) {
            if (text == null || text.length() == 0) return false;
            if (!ttsReady || tts == null) {
                pendingText = text;
                pendingLang = lang;
                pendingRate = rate;
                return true;
            }
            return doSpeak(text, lang, rate);
        }

        @JavascriptInterface
        public void stop() {
            try { if (tts != null) tts.stop(); } catch (Exception e) { }
        }
    }

    private boolean doSpeak(String text, String lang, float rate) {
        if (tts == null) return false;
        /* the web layer sends "ar-SA" / "fr-FR", so compare on the base tag */
        String base = lang == null ? "" : lang.trim().toLowerCase(Locale.US);
        int dash = base.indexOf('-');
        if (dash > 0) base = base.substring(0, dash);
        int us = base.indexOf('_');
        if (us > 0) base = base.substring(0, us);
        Locale[] tries;
        if ("ar".equals(base)) {
            tries = new Locale[] { new Locale("ar", "SA"), new Locale("ar", "MA"), new Locale("ar") };
        } else if ("fr".equals(base)) {
            tries = new Locale[] { Locale.FRANCE, Locale.FRENCH, Locale.CANADA_FRENCH };
        } else {
            tries = new Locale[] { Locale.US, Locale.UK, Locale.getDefault() };
        }
        try {
            for (int i = 0; i < tries.length; i++) {
                int ok = tts.setLanguage(tries[i]);
                if (ok >= TextToSpeech.LANG_AVAILABLE) {
                    tts.setSpeechRate(rate > 0 ? rate : 0.9f);
                    tts.speak(text, TextToSpeech.QUEUE_FLUSH, null, "raida" + System.currentTimeMillis());
                    ttsError = "";
                    return true;
                }
                ttsError = "lang_" + base + "_" + ok;
            }
            tts.speak(text, TextToSpeech.QUEUE_FLUSH, null, "raida" + System.currentTimeMillis());
            return true;
        } catch (Exception e) {
            ttsError = "ex_" + e.getClass().getSimpleName();
            return false;
        }
    }

    /* ---------- saving a file into Downloads ---------- */

    public class Bridge {
        @JavascriptInterface
        public void save(String name, String mime, String base64) {
            try {
                byte[] data = Base64.decode(base64, Base64.DEFAULT);
                String where;
                if (Build.VERSION.SDK_INT >= 29) {
                    ContentValues cv = new ContentValues();
                    cv.put(MediaStore.Downloads.DISPLAY_NAME, name);
                    cv.put(MediaStore.Downloads.MIME_TYPE, mime);
                    Uri uri = getContentResolver()
                            .insert(MediaStore.Downloads.EXTERNAL_CONTENT_URI, cv);
                    OutputStream out = getContentResolver().openOutputStream(uri);
                    out.write(data);
                    out.close();
                    where = "Downloads";
                } else {
                    File dir = getExternalFilesDir(Environment.DIRECTORY_DOWNLOADS);
                    File f = new File(dir, name);
                    FileOutputStream out = new FileOutputStream(f);
                    out.write(data);
                    out.close();
                    where = f.getAbsolutePath();
                }
                toast("\u062a\u0645 \u0627\u0644\u062d\u0641\u0638: " + where);
            } catch (Exception e) {
                toast("\u0645\u0627 \u0642\u062f\u0631\u062a\u0634 \u0646\u062d\u0641\u0638");
            }
        }
    }

    private void toast(final String msg) {
        runOnUiThread(new Runnable() {
            public void run() {
                Toast.makeText(MainActivity.this, msg, Toast.LENGTH_LONG).show();
            }
        });
    }

    @Override
    public boolean onKeyDown(int code, KeyEvent event) {
        if (code == KeyEvent.KEYCODE_BACK && web != null && web.canGoBack()) {
            web.goBack();
            return true;
        }
        return super.onKeyDown(code, event);
    }

    @Override
    protected void onPause() {
        try { if (tts != null) tts.stop(); } catch (Exception e) { }
        super.onPause();
    }

    @Override
    protected void onStop() {
        try { if (tts != null) tts.stop(); } catch (Exception e) { }
        super.onStop();
    }

    @Override
    protected void onDestroy() {
        try {
            if (tts != null) {
                tts.stop();
                tts.shutdown();
            }
        } catch (Exception e) {
        }
        super.onDestroy();
    }
}
