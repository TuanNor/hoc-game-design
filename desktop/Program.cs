using System.Diagnostics;
using System.Reflection;
using System.Text;
using System.Text.Json;
using Microsoft.Web.WebView2.Core;
using Microsoft.Web.WebView2.WinForms;

namespace HocGameDesign;

static class Program
{
    [STAThread]
    static void Main(string[] args)
    {
        Application.SetHighDpiMode(HighDpiMode.PerMonitorV2);
        Application.EnableVisualStyles();
        Application.SetCompatibleTextRenderingDefault(false);
        Application.Run(new MainForm(args));
    }
}

/// <summary>
/// Cửa sổ chính: nạp web học tập từ tài nguyên nhúng và lưu tiến độ ra file JSON.
/// Dữ liệu: Documents\Hoc Game Design\tien-do.json (+ tien-do.json.bak là bản trước đó).
/// </summary>
sealed class MainForm : Form
{
    const string Origin = "https://app.hocgame/";
    readonly WebView2 web = new() { Dock = DockStyle.Fill };
    readonly string dataDir;
    readonly string dataFile;
    readonly string selfTestOut; // --selftest <file>: tự kiểm tra rồi thoát
    CoreWebView2Environment env;
    string bootScriptId;

    public MainForm(string[] args)
    {
        int i = Array.IndexOf(args, "--selftest");
        selfTestOut = i >= 0 && i + 1 < args.Length ? args[i + 1] : null;
        dataDir = Environment.GetEnvironmentVariable("GD_DATA_DIR") is { Length: > 0 } custom
            ? custom
            : Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.MyDocuments), "Hoc Game Design");
        dataFile = Path.Combine(dataDir, "tien-do.json");

        Text = "Học Game Design";
        Width = 1320; Height = 880;
        MinimumSize = new Size(420, 500);
        StartPosition = FormStartPosition.CenterScreen;
        try { Icon = Icon.ExtractAssociatedIcon(Environment.ProcessPath); } catch { }
        BackColor = Color.FromArgb(247, 246, 242);
        Controls.Add(web);
        Load += async (_, _) => await InitAsync();
    }

    async Task InitAsync()
    {
        try
        {
            // Khi chạy thử với GD_DATA_DIR, dùng bộ nhớ trình duyệt riêng để không lẫn với dữ liệu thật
            string userData = Environment.GetEnvironmentVariable("GD_DATA_DIR") is { Length: > 0 }
                ? Path.Combine(dataDir, "webview2-profile")
                : Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData), "HocGameDesign", "WebView2");
            env = await CoreWebView2Environment.CreateAsync(null, userData);
            await web.EnsureCoreWebView2Async(env);
        }
        catch (WebView2RuntimeNotFoundException)
        {
            MessageBox.Show(this,
                "Máy chưa có Microsoft Edge WebView2 Runtime (Windows 10/11 thường có sẵn).\n\nTải miễn phí tại:\nhttps://go.microsoft.com/fwlink/p/?LinkId=2124703",
                "Học Game Design", MessageBoxButtons.OK, MessageBoxIcon.Warning);
            Close();
            return;
        }

        var core = web.CoreWebView2;
        core.Settings.AreDevToolsEnabled = false;
        core.Settings.IsStatusBarEnabled = false;
        core.Settings.AreDefaultContextMenusEnabled = true;
        core.AddWebResourceRequestedFilter(Origin + "*", CoreWebView2WebResourceContext.All);
        core.WebResourceRequested += OnWebResource;
        core.WebMessageReceived += OnWebMessage;
        // Link ra ngoài (trang chính thức của app, tài liệu…) mở bằng trình duyệt mặc định
        core.NewWindowRequested += (_, e) => { e.Handled = true; OpenExternal(e.Uri); };
        core.NavigationStarting += (_, e) =>
        {
            if (!e.Uri.StartsWith(Origin, StringComparison.OrdinalIgnoreCase)) { e.Cancel = true; OpenExternal(e.Uri); }
        };
        core.DocumentTitleChanged += (_, _) => Text = core.DocumentTitle is { Length: > 0 } t ? t : "Học Game Design";

        await RegisterBootScriptAsync(ReadStateJson());
        if (selfTestOut != null) core.NavigationCompleted += async (_, _) => await RunSelfTestAsync();
        core.Navigate(Origin + "index.html");
    }

    // Trước khi trang chạy, chèn tiến độ đọc từ file để web dùng ngay (window.GD_DESKTOP)
    async Task RegisterBootScriptAsync(string stateJson)
    {
        var core = web.CoreWebView2;
        if (bootScriptId != null) core.RemoveScriptToExecuteOnDocumentCreated(bootScriptId);
        string boot = "window.GD_DESKTOP = { state: " + stateJson + ", dataPath: " + JsonSerializer.Serialize(dataFile) + ", version: \"1.0.0\" };";
        bootScriptId = await core.AddScriptToExecuteOnDocumentCreatedAsync(boot);
    }

    string ReadStateJson()
    {
        foreach (var f in new[] { dataFile, dataFile + ".bak" })
        {
            try
            {
                if (!File.Exists(f)) continue;
                string text = File.ReadAllText(f, Encoding.UTF8);
                using var doc = JsonDocument.Parse(text);
                if (doc.RootElement.ValueKind == JsonValueKind.Object) return doc.RootElement.GetRawText();
            }
            catch { /* file hỏng: thử bản .bak */ }
        }
        return "null";
    }

    void OnWebResource(object sender, CoreWebView2WebResourceRequestedEventArgs e)
    {
        string path = Uri.UnescapeDataString(new Uri(e.Request.Uri).AbsolutePath.TrimStart('/'));
        if (path.Length == 0) path = "index.html";
        Stream stream = Assembly.GetExecutingAssembly().GetManifestResourceStream("web/" + path);
        e.Response = stream == null
            ? env.CreateWebResourceResponse(null, 404, "Not Found", "Content-Type: text/plain")
            : env.CreateWebResourceResponse(stream, 200, "OK", "Content-Type: " + MimeOf(path) + "\r\nCache-Control: no-cache");
    }

    static string MimeOf(string path) => Path.GetExtension(path).ToLowerInvariant() switch
    {
        ".html" => "text/html; charset=utf-8",
        ".css" => "text/css; charset=utf-8",
        ".js" => "text/javascript; charset=utf-8",
        ".md" => "text/markdown; charset=utf-8",
        ".csv" => "text/csv; charset=utf-8",
        ".json" => "application/json; charset=utf-8",
        _ => "application/octet-stream"
    };

    async void OnWebMessage(object sender, CoreWebView2WebMessageReceivedEventArgs e)
    {
        JsonElement msg;
        try { msg = JsonDocument.Parse(e.WebMessageAsJson).RootElement; } catch { return; }
        string type = msg.TryGetProperty("type", out var t) ? t.GetString() : null;
        switch (type)
        {
            case "save":
                await SaveStateAsync(msg.GetProperty("data").GetString());
                break;
            case "saveFile":
                SaveFileWithDialog(msg.GetProperty("name").GetString(), msg.GetProperty("text").GetString());
                break;
            case "openDataFolder":
                Directory.CreateDirectory(dataDir);
                Process.Start(new ProcessStartInfo("explorer.exe", "\"" + dataDir + "\"") { UseShellExecute = true });
                break;
        }
    }

    // Ghi an toàn: ghi ra file tạm, giữ bản cũ thành .bak, rồi thay thế
    async Task SaveStateAsync(string json)
    {
        try
        {
            using (JsonDocument.Parse(json)) { } // chỉ ghi dữ liệu JSON hợp lệ
            Directory.CreateDirectory(dataDir);
            string tmp = dataFile + ".tmp";
            await File.WriteAllTextAsync(tmp, json, new UTF8Encoding(false));
            if (File.Exists(dataFile)) File.Copy(dataFile, dataFile + ".bak", true);
            File.Move(tmp, dataFile, true);
            await RegisterBootScriptAsync(json); // lần tải lại trang sau dùng dữ liệu mới nhất
            Post(new { type = "saved", at = DateTimeOffset.Now.ToUnixTimeMilliseconds() });
        }
        catch (Exception ex)
        {
            Post(new { type = "saveError", message = ex.Message });
        }
    }

    void SaveFileWithDialog(string name, string text)
    {
        string ext = Path.GetExtension(name).TrimStart('.').ToLowerInvariant();
        using var dlg = new SaveFileDialog
        {
            FileName = name,
            Filter = ext switch
            {
                "md" => "Markdown (*.md)|*.md|Tất cả (*.*)|*.*",
                "json" => "JSON (*.json)|*.json|Tất cả (*.*)|*.*",
                "csv" => "CSV (*.csv)|*.csv|Tất cả (*.*)|*.*",
                _ => "Tất cả (*.*)|*.*"
            },
            InitialDirectory = Environment.GetFolderPath(Environment.SpecialFolder.MyDocuments),
            OverwritePrompt = true
        };
        if (dlg.ShowDialog(this) != DialogResult.OK) return;
        try
        {
            File.WriteAllText(dlg.FileName, text, new UTF8Encoding(ext == "csv"));
            Post(new { type = "fileSaved", path = dlg.FileName });
        }
        catch (Exception ex) { Post(new { type = "fileError", message = ex.Message }); }
    }

    void Post(object o) => web.CoreWebView2?.PostWebMessageAsJson(JsonSerializer.Serialize(o));

    static void OpenExternal(string uri)
    {
        if (Uri.TryCreate(uri, UriKind.Absolute, out var u) && (u.Scheme == "https" || u.Scheme == "http"))
            Process.Start(new ProcessStartInfo(u.ToString()) { UseShellExecute = true });
    }

    // Tự kiểm tra: hoàn thành bài đầu tiên qua giao diện, chờ app ghi file, rồi báo kết quả và thoát
    bool selfTestRan;
    async Task RunSelfTestAsync()
    {
        if (selfTestRan) return;
        selfTestRan = true;
        var core = web.CoreWebView2;
        var result = new Dictionary<string, object>();
        try
        {
            await Task.Delay(800);
            result["desktopDetected"] = await core.ExecuteScriptAsync("!!(window.GD_DESKTOP && document.getElementById('syncStatus') && document.getElementById('syncStatus').textContent.includes('file'))");
            // Lần chạy thứ hai: tiến độ phải được nạp lại từ file
            result["loadedFromFile"] = await core.ExecuteScriptAsync("JSON.stringify((window.GD_DESKTOP.state || {}).done || [])");
            await core.ExecuteScriptAsync("location.hash = '#/bai/l02'");
            await Task.Delay(800);
            await core.ExecuteScriptAsync("var b = document.getElementById('finishBtn'); if (b) b.click();");
            await Task.Delay(2500);
            result["syncText"] = await core.ExecuteScriptAsync("document.getElementById('syncStatus').textContent");
            bool fileOk = File.Exists(dataFile) && File.ReadAllText(dataFile).Contains("\"l02\"");
            result["fileHasProgress"] = fileOk;
            result["dataFile"] = dataFile;
            result["pageTitle"] = await core.ExecuteScriptAsync("document.querySelector('#app h1') ? document.querySelector('#app h1').textContent : ''");
            // Bản tiếng Anh có được nhúng đủ không
            result["englishLessons"] = await core.ExecuteScriptAsync("window.GD_EN && GD_EN.lessons ? Object.keys(GD_EN.lessons).length + '/' + Object.keys(GD_EN.trackLessons || {}).length : 'missing'");
            result["englishTemplate"] = await core.ExecuteScriptAsync("fetch('templates/en/gdd-template.md').then(r => r.ok)");
        }
        catch (Exception ex) { result["error"] = ex.ToString(); }
        File.WriteAllText(selfTestOut, JsonSerializer.Serialize(result, new JsonSerializerOptions { WriteIndented = true }), new UTF8Encoding(false));
        Close();
    }
}
