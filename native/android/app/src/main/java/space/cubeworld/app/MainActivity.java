package space.cubeworld.app;

import android.graphics.Color;
import android.os.Bundle;
import android.view.View;
import android.view.Window;
import android.view.WindowManager;
import android.webkit.WebView;
import androidx.activity.EdgeToEdge;
import androidx.activity.SystemBarStyle;
import androidx.core.graphics.Insets;
import androidx.core.view.ViewCompat;
import androidx.core.view.WindowCompat;
import androidx.core.view.WindowInsetsCompat;
import androidx.core.view.WindowInsetsControllerCompat;
import com.getcapacitor.BridgeActivity;
import com.getcapacitor.WebViewListener;

public class MainActivity extends BridgeActivity {

    // Цвет полос под временем/батареей и под кнопками навигации,
    // пока страница не сказала свой (тёмная тема сайта, --т-фон).
    private static final int CW_BACKGROUND = Color.rgb(1, 1, 12);
    private int barsColor = CW_BACKGROUND;

    // Берём цвет фона страницы, чтобы полосы сверху и снизу были в тон сайту
    // (тёмная и светлая темы).
    private static final String PAGE_BACKGROUND_JS =
        "(function(){try{" +
        "var c=getComputedStyle(document.body).backgroundColor;" +
        "if(!c||c==='transparent'||/rgba\\(.*,\\s*0\\)$/.test(c))c=getComputedStyle(document.documentElement).backgroundColor;" +
        "return c||'';}catch(e){return '';}})()";

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        // Кнопка «Скачать» на сайте сохраняет файл через это дополнение
        // (раньше WebView уходил на файл и оставался чёрный экран).
        registerPlugin(FilesPlugin.class);
        super.onCreate(savedInstanceState);
        EdgeToEdge.enable(this, SystemBarStyle.dark(Color.TRANSPARENT), SystemBarStyle.dark(Color.TRANSPARENT));
        applyBarsColor(CW_BACKGROUND);
        keepContentOutOfSystemBars();

        // Если окно сайта всё же попробует скачать файл само, не уходим со
        // страницы: файл сохраняем мы.
        getBridge().getWebView().setDownloadListener((url, userAgent, contentDisposition, mimeType, length) -> {
            com.getcapacitor.PluginHandle handle = getBridge().getPlugin("CubeWorldFiles");
            if (handle != null && handle.getInstance() instanceof FilesPlugin) {
                ((FilesPlugin) handle.getInstance()).downloadFromWebView(url, contentDisposition, mimeType);
            }
        });

        // «Назад» всегда выводит из файла обратно на сайт. Раньше, если окно
        // всё же оказывалось на картинке, выйти можно было только закрыв
        // приложение.
        getOnBackPressedDispatcher().addCallback(this, new androidx.activity.OnBackPressedCallback(true) {
            @Override
            public void handleOnBackPressed() {
                WebView wv = getBridge().getWebView();
                String current = wv.getUrl();
                if (current != null && wv.canGoBack() && showsFile(current)) {
                    wv.goBack();
                    return;
                }
                setEnabled(false);
                getOnBackPressedDispatcher().onBackPressed();
                setEnabled(true);
            }
        });

        getBridge().addWebViewListener(
            new WebViewListener() {
                @Override
                public void onPageLoaded(WebView webView) {
                    webView.evaluateJavascript(PAGE_BACKGROUND_JS, (value) -> {
                        Integer color = parseCssColor(value);
                        if (color != null) applyBarsColor(color);
                    });
                }
            }
        );
    }

    // Android 15+ рисует приложение под строкой состояния и кнопками навигации.
    // Сайт не везде делает под них отступы, поэтому отодвигаем всё окно сайта
    // от системных полос здесь, в приложении. Сайту при этом сообщаются нулевые
    // отступы, чтобы он не добавил свои поверх наших. iPhone и сайт в браузере
    // это не затрагивает.
    private void keepContentOutOfSystemBars() {
        View decor = getWindow().getDecorView();
        ViewCompat.setOnApplyWindowInsetsListener(decor, (v, insets) -> {
            int bars = WindowInsetsCompat.Type.systemBars() | WindowInsetsCompat.Type.displayCutout();
            Insets barInsets = insets.getInsets(bars);
            Insets imeInsets = insets.getInsets(WindowInsetsCompat.Type.ime());
            boolean keyboardOverlays =
                (getWindow().getAttributes().softInputMode & WindowManager.LayoutParams.SOFT_INPUT_MASK_ADJUST) ==
                WindowManager.LayoutParams.SOFT_INPUT_ADJUST_NOTHING;
            boolean keyboardVisible = !keyboardOverlays && insets.isVisible(WindowInsetsCompat.Type.ime());

            v.setPadding(
                barInsets.left,
                barInsets.top,
                barInsets.right,
                keyboardVisible ? Math.max(imeInsets.bottom, barInsets.bottom) : barInsets.bottom
            );

            // Не CONSUMED: иначе WebView не пересчитывает отступы
            // (https://issues.chromium.org/issues/461332423).
            WindowInsetsCompat.Builder out = new WindowInsetsCompat.Builder(insets).setInsets(bars, Insets.NONE);
            if (keyboardOverlays) {
                out.setInsets(WindowInsetsCompat.Type.ime(), Insets.NONE).setVisible(WindowInsetsCompat.Type.ime(), false);
            }
            return out.build();
        });
        ViewCompat.requestApplyInsets(decor);
    }

    // Окно показывает не страницу сайта, а сам файл (картинку, ролик, blob:).
    private static boolean showsFile(String url) {
        if (url.startsWith("blob:") || url.startsWith("data:")) return true;
        try {
            return FilesPlugin.looksLikeFile(android.net.Uri.parse(url));
        } catch (Exception e) {
            return false;
        }
    }

    @Override
    public void onConfigurationChanged(android.content.res.Configuration newConfig) {
        super.onConfigurationChanged(newConfig);
        applyBarsColor(barsColor);
    }

    private void applyBarsColor(int color) {
        barsColor = color;
        Window window = getWindow();
        window.getDecorView().setBackgroundColor(color);
        boolean light = luminance(color) > 0.6;
        WindowInsetsControllerCompat controller = WindowCompat.getInsetsController(window, window.getDecorView());
        controller.setAppearanceLightStatusBars(light);
        controller.setAppearanceLightNavigationBars(light);
    }

    private static double luminance(int color) {
        return (0.299 * Color.red(color) + 0.587 * Color.green(color) + 0.114 * Color.blue(color)) / 255.0;
    }

    // "\"rgb(1, 1, 12)\"" или "\"rgba(245, 247, 251, 1)\"" → цвет; прозрачный и прочее → null.
    static Integer parseCssColor(String value) {
        if (value == null) return null;
        String s = value.replace("\"", "").trim();
        if (!s.startsWith("rgb")) return null;
        int open = s.indexOf('('), close = s.indexOf(')');
        if (open < 0 || close < open) return null;
        String[] parts = s.substring(open + 1, close).split("[,\\s/]+");
        if (parts.length < 3) return null;
        try {
            int r = Math.round(Float.parseFloat(parts[0]));
            int g = Math.round(Float.parseFloat(parts[1]));
            int b = Math.round(Float.parseFloat(parts[2]));
            if (parts.length >= 4 && Float.parseFloat(parts[3]) < 0.5f) return null;
            return Color.rgb(r, g, b);
        } catch (NumberFormatException e) {
            return null;
        }
    }
}
