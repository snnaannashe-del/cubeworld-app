package space.cubeworld.app;

import android.Manifest;
import android.content.ContentResolver;
import android.content.ContentValues;
import android.content.Context;
import android.content.pm.PackageManager;
import android.media.MediaScannerConnection;
import android.net.Uri;
import android.os.Build;
import android.os.Environment;
import android.provider.MediaStore;
import android.util.Base64;
import android.webkit.CookieManager;
import android.webkit.MimeTypeMap;
import android.webkit.URLUtil;
import android.widget.Toast;
import androidx.core.app.ActivityCompat;
import androidx.core.content.ContextCompat;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.util.Map;
import java.util.UUID;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;

/**
 * Сохранение картинок, роликов и файлов из CubeWorld в память телефона.
 *
 * Раньше кнопка «Скачать» отдавала адрес самому окну сайта. WebView скачивать
 * не умеет: он уходил с сайта на файл и оставался чёрный экран, из которого
 * не выйти. Теперь сайт зовёт это дополнение (window.Capacitor, имя
 * CubeWorldFiles), и файл кладётся туда, где его видно:
 * картинки в «Pictures/CubeWorld», ролики в «Movies/CubeWorld»,
 * звук в «Music/CubeWorld», остальное в «Download/CubeWorld».
 *
 * download         — файл по адресу (http/https), качаем сами.
 * start/chunk/finish — файл, который есть только на странице (blob:, data:,
 *                    например расшифрованное фото из переписки): сайт
 *                    передаёт его кусками base64.
 */
@CapacitorPlugin(name = "CubeWorldFiles")
public class FilesPlugin extends Plugin {

    private final ExecutorService pool = Executors.newSingleThreadExecutor();
    private final Map<String, Part> parts = new ConcurrentHashMap<>();
    private String lastBlob = "";
    private long lastBlobAt = 0;

    private static class Part {
        File file;
        String name;
        String mime;
    }

    @PluginMethod
    public void download(PluginCall call) {
        String url = call.getString("url", "");
        if (url == null || !(url.startsWith("https://") || url.startsWith("http://"))) {
            call.reject("bad url");
            return;
        }
        String name = call.getString("name", "");
        String mime = call.getString("mime", "");
        String ok = call.getString("ok", "");
        String fail = call.getString("fail", "");
        pool.execute(() -> {
            HttpURLConnection c = null;
            try {
                c = open(url, 0);
                String type = mime;
                if (type == null || type.isEmpty()) type = clean(c.getContentType());
                String fileName = name;
                if (fileName == null || fileName.isEmpty()) {
                    fileName = URLUtil.guessFileName(url, c.getHeaderField("Content-Disposition"), type);
                }
                try (InputStream in = c.getInputStream()) {
                    save(fileName, type, in);
                }
                toast(ok);
                call.resolve(new JSObject().put("ok", true));
            } catch (Exception e) {
                toast(fail);
                call.reject(String.valueOf(e.getMessage()));
            } finally {
                if (c != null) c.disconnect();
            }
        });
    }

    @PluginMethod
    public void start(PluginCall call) {
        try {
            Part p = new Part();
            p.name = call.getString("name", "");
            p.mime = call.getString("mime", "");
            p.file = File.createTempFile("cw-save", ".part", getContext().getCacheDir());
            String id = UUID.randomUUID().toString();
            parts.put(id, p);
            call.resolve(new JSObject().put("id", id));
        } catch (IOException e) {
            call.reject(String.valueOf(e.getMessage()));
        }
    }

    @PluginMethod
    public void chunk(PluginCall call) {
        Part p = parts.get(call.getString("id", ""));
        if (p == null) {
            call.reject("no such file");
            return;
        }
        try (OutputStream out = new FileOutputStream(p.file, true)) {
            out.write(Base64.decode(call.getString("data", ""), Base64.DEFAULT));
            call.resolve();
        } catch (Exception e) {
            call.reject(String.valueOf(e.getMessage()));
        }
    }

    @PluginMethod
    public void finish(PluginCall call) {
        Part p = parts.remove(call.getString("id", ""));
        String ok = call.getString("ok", "");
        String fail = call.getString("fail", "");
        boolean cancel = Boolean.TRUE.equals(call.getBoolean("cancel", false));
        if (p == null) {
            call.reject("no such file");
            return;
        }
        if (cancel) {
            p.file.delete();
            call.resolve();
            return;
        }
        pool.execute(() -> {
            try (InputStream in = new FileInputStream(p.file)) {
                save(p.name, p.mime, in);
                toast(ok);
                call.resolve(new JSObject().put("ok", true));
            } catch (Exception e) {
                toast(fail);
                call.reject(String.valueOf(e.getMessage()));
            } finally {
                p.file.delete();
            }
        });
    }

    /**
     * Сеть безопасности: окно сайта никогда не уходит само на файл.
     *
     * Анни (v=1180): «переустановил на андроид, а картинка просто
     * расширилась, и можно только закрыть приложение». Если страница по
     * какой-то причине (старая копия сайта в памяти телефона, чужая
     * ссылка) всё же ведёт окно на картинку, ролик или blob:, мы не
     * уходим со страницы, а сохраняем файл сами.
     */
    @Override
    public Boolean shouldOverrideLoad(Uri url) {
        if (url == null || url.getScheme() == null) return null;
        String scheme = url.getScheme().toLowerCase();
        if (scheme.equals("blob")) {
            // Файл есть только в памяти страницы: пусть страница отдаст его нам.
            // Один и тот же blob: просим один раз, иначе старая страница,
            // которая снова ведёт на него, закрутила бы круг.
            long now = System.currentTimeMillis();
            if (url.toString().equals(lastBlob) && now - lastBlobAt < 10000) return true;
            lastBlob = url.toString();
            lastBlobAt = now;
            String u = url.toString().replace("\\", "\\\\").replace("'", "\\'");
            getActivity().runOnUiThread(() ->
                getBridge().getWebView().evaluateJavascript(
                    "(function(u){try{if(window.CW&&CW.скачать){CW.скачать(u,'');}}catch(e){}})('" + u + "')", null)
            );
            return true;
        }
        if (scheme.equals("data")) return true;
        if (!(scheme.equals("http") || scheme.equals("https"))) return null;
        if (!looksLikeFile(url)) return null;
        downloadFromWebView(url.toString(), null, null);
        return true;
    }

    static boolean looksLikeFile(Uri url) {
        String host = url.getHost() == null ? "" : url.getHost().toLowerCase();
        String path = url.getPath() == null ? "" : url.getPath().toLowerCase();
        if (host.equals("media.cube-world.space") || host.endsWith(".b-cdn.net")) return true;
        if (path.startsWith("/media/") || path.startsWith("/uploads/")) return true;
        return path.matches(".*\\.(jpe?g|png|gif|webp|heic|heif|avif|bmp|mp4|m4v|mov|webm|mkv|avi|mp3|m4a|wav|ogg|opus|flac|aac|pdf|zip|rar|7z|apk|docx?|xlsx?|pptx?|txt)$");
    }

    /** Для ссылок, которые WebView сам пытается скачать (DownloadListener). */
    void downloadFromWebView(String url, String contentDisposition, String mime) {
        if (url == null || !(url.startsWith("https://") || url.startsWith("http://"))) return;
        String name = URLUtil.guessFileName(url, contentDisposition, mime);
        toast(getContext().getString(R.string.cw_downloading));
        pool.execute(() -> {
            HttpURLConnection c = null;
            try {
                c = open(url, 0);
                try (InputStream in = c.getInputStream()) {
                    save(name, clean(mime), in);
                }
                toast(getContext().getString(R.string.cw_saved));
            } catch (Exception e) {
                toast(getContext().getString(R.string.cw_not_saved));
            } finally {
                if (c != null) c.disconnect();
            }
        });
    }

    private HttpURLConnection open(String url, int depth) throws IOException {
        HttpURLConnection c = (HttpURLConnection) new URL(url).openConnection();
        c.setConnectTimeout(20000);
        c.setReadTimeout(60000);
        c.setInstanceFollowRedirects(false);
        String cookie = CookieManager.getInstance().getCookie(url);
        if (cookie != null) c.setRequestProperty("Cookie", cookie);
        c.setRequestProperty("User-Agent", "CubeWorldApp");
        // Зона доставки может пускать только со своего сайта: просим как он.
        c.setRequestProperty("Referer", "https://cube-world.space/");
        int code = c.getResponseCode();
        if (code >= 300 && code < 400 && depth < 5) {
            String next = c.getHeaderField("Location");
            c.disconnect();
            if (next == null) throw new IOException("redirect without location");
            return open(new URL(new URL(url), next).toString(), depth + 1);
        }
        if (code < 200 || code >= 300) {
            c.disconnect();
            throw new IOException("HTTP " + code);
        }
        return c;
    }

    private void save(String name, String mime, InputStream in) throws IOException {
        if (mime == null || mime.isEmpty() || "application/octet-stream".equals(mime)) {
            String byName = guessMime(name);
            if (byName != null) mime = byName;
        }
        if (mime == null || mime.isEmpty()) mime = "application/octet-stream";
        name = safeName(name, mime);
        String kind = mime.startsWith("image/") ? "image" : mime.startsWith("video/") ? "video" : mime.startsWith("audio/") ? "audio" : "file";

        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
            ContentResolver r = getContext().getContentResolver();
            Uri collection;
            String dir;
            switch (kind) {
                case "image":
                    collection = MediaStore.Images.Media.getContentUri(MediaStore.VOLUME_EXTERNAL_PRIMARY);
                    dir = Environment.DIRECTORY_PICTURES;
                    break;
                case "video":
                    collection = MediaStore.Video.Media.getContentUri(MediaStore.VOLUME_EXTERNAL_PRIMARY);
                    dir = Environment.DIRECTORY_MOVIES;
                    break;
                case "audio":
                    collection = MediaStore.Audio.Media.getContentUri(MediaStore.VOLUME_EXTERNAL_PRIMARY);
                    dir = Environment.DIRECTORY_MUSIC;
                    break;
                default:
                    collection = MediaStore.Downloads.getContentUri(MediaStore.VOLUME_EXTERNAL_PRIMARY);
                    dir = Environment.DIRECTORY_DOWNLOADS;
            }
            ContentValues v = new ContentValues();
            v.put(MediaStore.MediaColumns.DISPLAY_NAME, name);
            v.put(MediaStore.MediaColumns.MIME_TYPE, mime);
            v.put(MediaStore.MediaColumns.RELATIVE_PATH, dir + "/CubeWorld");
            v.put(MediaStore.MediaColumns.IS_PENDING, 1);
            Uri item = r.insert(collection, v);
            if (item == null) throw new IOException("MediaStore insert failed");
            try (OutputStream out = r.openOutputStream(item)) {
                if (out == null) throw new IOException("no output");
                copy(in, out);
            } catch (IOException e) {
                r.delete(item, null, null);
                throw e;
            }
            v.clear();
            v.put(MediaStore.MediaColumns.IS_PENDING, 0);
            r.update(item, v, null, null);
            return;
        }

        // Android 8 и 9: общая папка, если дали разрешение, иначе папка приложения.
        String dirType = "image".equals(kind) ? Environment.DIRECTORY_PICTURES
            : "video".equals(kind) ? Environment.DIRECTORY_MOVIES
            : "audio".equals(kind) ? Environment.DIRECTORY_MUSIC
            : Environment.DIRECTORY_DOWNLOADS;
        Context ctx = getContext();
        File base;
        if (ContextCompat.checkSelfPermission(ctx, Manifest.permission.WRITE_EXTERNAL_STORAGE) == PackageManager.PERMISSION_GRANTED) {
            base = new File(Environment.getExternalStoragePublicDirectory(dirType), "CubeWorld");
        } else {
            if (getActivity() != null) {
                getActivity().runOnUiThread(() ->
                    ActivityCompat.requestPermissions(getActivity(), new String[] { Manifest.permission.WRITE_EXTERNAL_STORAGE }, 7301)
                );
            }
            base = ctx.getExternalFilesDir(dirType);
        }
        if (base == null) throw new IOException("no storage");
        if (!base.exists() && !base.mkdirs()) throw new IOException("mkdirs failed");
        File target = unique(base, name);
        try (OutputStream out = new FileOutputStream(target)) {
            copy(in, out);
        }
        MediaScannerConnection.scanFile(ctx, new String[] { target.getAbsolutePath() }, new String[] { mime }, null);
    }

    private static void copy(InputStream in, OutputStream out) throws IOException {
        byte[] buf = new byte[64 * 1024];
        int n;
        while ((n = in.read(buf)) > 0) out.write(buf, 0, n);
        out.flush();
    }

    private static File unique(File dir, String name) {
        File f = new File(dir, name);
        if (!f.exists()) return f;
        int dot = name.lastIndexOf('.');
        String stem = dot > 0 ? name.substring(0, dot) : name;
        String ext = dot > 0 ? name.substring(dot) : "";
        for (int i = 1; i < 1000; i++) {
            f = new File(dir, stem + " (" + i + ")" + ext);
            if (!f.exists()) return f;
        }
        return new File(dir, stem + "-" + System.currentTimeMillis() + ext);
    }

    private static String clean(String type) {
        if (type == null) return "";
        int semi = type.indexOf(';');
        return (semi >= 0 ? type.substring(0, semi) : type).trim().toLowerCase();
    }

    private static String guessMime(String name) {
        if (name == null) return null;
        int dot = name.lastIndexOf('.');
        if (dot < 0) return null;
        return MimeTypeMap.getSingleton().getMimeTypeFromExtension(name.substring(dot + 1).toLowerCase());
    }

    private static String safeName(String name, String mime) {
        String n = name == null ? "" : name.replaceAll("[\\\\/:*?\"<>|\\x00-\\x1f]+", " ").trim();
        if (n.isEmpty() || n.equals(".") || n.equals("..")) n = "CubeWorld-" + System.currentTimeMillis();
        if (n.length() > 120) n = n.substring(0, 120);
        if (n.lastIndexOf('.') <= 0) {
            String ext = MimeTypeMap.getSingleton().getExtensionFromMimeType(mime);
            if (ext != null) n = n + "." + ext;
        }
        return n;
    }

    private void toast(String text) {
        if (text == null || text.isEmpty() || getActivity() == null) return;
        getActivity().runOnUiThread(() -> Toast.makeText(getContext(), text, Toast.LENGTH_SHORT).show());
    }
}
