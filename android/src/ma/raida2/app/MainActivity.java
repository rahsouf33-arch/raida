package ma.raida2.app;

import android.app.Activity;
import android.content.ContentValues;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.Environment;
import android.provider.MediaStore;
import android.speech.tts.TextToSpeech;
import android.util.Base64;
import android.view.KeyEvent;
import android.webkit.DownloadListener;
import android.webkit.JavascriptInterface;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.Toast;

import java.io.File;
import java.io.FileOutputStream;
import java.io.OutputStream;
import java.util.ArrayList;
import java.util.List;
import java.util.Locale;

public class MainActivity extends Activity {

    private WebView web;
    private TextToSpeech tts;
    private String ttsLangs = "";
    private volatile boolean ttsReady = false;
    private volatile String ttsError = "";
    private volatile String pendingText = null;
    private volatile String pendingLang = null;
    private volatile float pendingRate = 1f;

    @Override
    protected void onCreate(Bundle state) {
        super.onCreate(state);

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

        web.setWebViewClient(new WebViewClient());
        web.addJavascriptInterface(new Bridge(), "RaidaSave");
        web.addJavascriptInterface(new TtsBridge(), "RaidaTTS");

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
