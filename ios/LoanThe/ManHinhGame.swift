import AVFoundation
import UIKit
import WebKit

/// Màn hình duy nhất: chạy file game nằm sẵn trong app, không cần mạng.
final class ManHinhGame: UIViewController {
    // Không đổi địa chỉ này: save (localStorage) gắn với nó.
    static let giaoThuc = "loanthe"
    static let trang = URL(string: "loanthe://localhost/index.html")!

    private var web: WKWebView!
    private var luuNen = UIBackgroundTaskIdentifier.invalid

    override var prefersStatusBarHidden: Bool { true }
    // Vuốt sát mép phải làm hai lần mới thoát game, tránh văng ra khi đang kéo cần điều khiển.
    override var preferredScreenEdgesDeferringSystemGestures: UIRectEdge { .all }
    override var supportedInterfaceOrientations: UIInterfaceOrientationMask { .all }

    override func loadView() {
        let c = WKWebViewConfiguration()
        c.websiteDataStore = .default()
        c.allowsInlineMediaPlayback = true
        c.mediaTypesRequiringUserActionForPlayback = []
        c.setURLSchemeHandler(NguonGame(), forURLScheme: Self.giaoThuc)
        c.userContentController.add(NguoiNhan(self), name: "app")

        web = WKWebView(frame: .zero, configuration: c)
        web.navigationDelegate = self
        web.uiDelegate = self
        web.allowsLinkPreview = false
        web.isOpaque = false
        web.backgroundColor = UIColor(named: "Nen")
        web.scrollView.backgroundColor = web.backgroundColor
        web.scrollView.isScrollEnabled = false
        web.scrollView.bounces = false
        web.scrollView.contentInsetAdjustmentBehavior = .never // game tự chừa tai thỏ bằng safe-area-inset
        view = web
    }

    override func viewDidLoad() {
        super.viewDidLoad()
        try? AVAudioSession.sharedInstance().setCategory(.playback)
        // Bàn phím đẩy trang lên và đôi khi không trả về chỗ cũ
        NotificationCenter.default.addObserver(forName: UIResponder.keyboardDidHideNotification, object: nil,
                                               queue: .main) { [weak self] _ in
            self?.web.scrollView.setContentOffset(.zero, animated: false)
        }
        moTrang()
    }

    /// App tự mở trang (lúc khởi động, hoặc sau khi iOS tắt trang vì thiếu bộ nhớ): đưa kèm bản sao save.
    private func moTrang() {
        caiMaCauNoi(banSao: BanSao.doc())
        web.load(URLRequest(url: Self.trang))
    }

    private func caiMaCauNoi(banSao: String?) {
        guard let u = Bundle.main.url(forResource: "cau_noi", withExtension: "js"),
              let ma = try? String(contentsOf: u, encoding: .utf8) else { fatalError("Thiếu cau_noi.js") }
        var dau = ""
        if let s = banSao, let d = try? JSONEncoder().encode(s) {
            dau = "window.__banSao=" + String(decoding: d, as: UTF8.self) + ";\n"
        }
        let k = web.configuration.userContentController
        k.removeAllUserScripts()
        k.addUserScript(WKUserScript(source: dau + ma, injectionTime: .atDocumentStart, forMainFrameOnly: true))
    }

    /// Rời game: lưu nhân vật và chờ ghi xong tệp trước khi iOS cho app ngủ.
    func luuNgay() {
        guard luuNen == .invalid else { return }
        luuNen = UIApplication.shared.beginBackgroundTask { [weak self] in self?.xongLuuNen() }
        web.evaluateJavaScript("window.appLuuNgay&&appLuuNgay()") { [weak self] _, _ in
            // Nội dung save tới trước kết quả này; chờ thêm một nhịp cho tệp ghi xong
            DispatchQueue.main.asyncAfter(deadline: .now() + 1) { self?.xongLuuNen() }
        }
    }

    private func xongLuuNen() {
        guard luuNen != .invalid else { return }
        UIApplication.shared.endBackgroundTask(luuNen)
        luuNen = .invalid
    }

    fileprivate func nhan(_ o: [String: Any]) {
        guard let noiDung = o["noiDung"] as? String else { return }
        switch o["viec"] as? String {
        case "banSao": BanSao.ghi(noiDung) {}
        case "luuTep": xuatSave(ten: o["ten"] as? String ?? "loan_the.json", noiDung)
        case "bao": bao(noiDung)
        default: break
        }
    }

    private func xuatSave(ten: String, _ noiDung: String) {
        let tep = FileManager.default.temporaryDirectory
            .appendingPathComponent(ten.replacingOccurrences(of: "/", with: "_"))
        do { try Data(noiDung.utf8).write(to: tep, options: .atomic) } catch {
            bao("Không xuất được save: \(error.localizedDescription)")
            return
        }
        let b = UIActivityViewController(activityItems: [tep], applicationActivities: nil)
        b.popoverPresentationController?.sourceView = view // iPad cần chỗ neo
        b.popoverPresentationController?.sourceRect = CGRect(x: view.bounds.midX, y: view.bounds.midY, width: 1, height: 1)
        b.popoverPresentationController?.permittedArrowDirections = []
        b.completionWithItemsHandler = { [weak self] loai, xong, _, loi in
            // loai == nil: đóng cả bảng. Có loai mà chưa xong: người chơi quay lại bảng để chọn cách khác.
            if let loi = loi { self?.bao("Không xuất được save: \(loi.localizedDescription)") }
            else if !xong && loai == nil { self?.bao("Bạn chưa lưu tệp save ra ngoài.") }
        }
        hien(b) {}
    }

    private func bao(_ s: String) {
        let a = UIAlertController(title: nil, message: s, preferredStyle: .alert)
        a.addAction(UIAlertAction(title: "Đóng", style: .default))
        hien(a) {}
    }

    /// Mở hộp thoại. Bảng khác đang đóng dở (như bảng chọn tệp) thì chờ, vì iOS bỏ qua lệnh mở lúc đó.
    private func hien(_ v: UIViewController, lan: Int = 0, hong: @escaping () -> Void) {
        var tren: UIViewController = self
        while let t = tren.presentedViewController, !t.isBeingDismissed { tren = t }
        if tren.presentedViewController != nil || tren.view.window == nil {
            guard lan < 50 else { hong(); return }
            DispatchQueue.main.asyncAfter(deadline: .now() + 0.1) { self.hien(v, lan: lan + 1, hong: hong) }
            return
        }
        tren.present(v, animated: true)
    }
}

extension ManHinhGame: WKNavigationDelegate, WKUIDelegate {
    func webView(_ webView: WKWebView, decidePolicyFor a: WKNavigationAction,
                 decisionHandler: @escaping (WKNavigationActionPolicy) -> Void) {
        decisionHandler(a.request.url?.scheme == Self.giaoThuc ? .allow : .cancel) // không rời khỏi game
    }

    func webView(_ webView: WKWebView, didFinish navigation: WKNavigation!) {
        // Từ đây game tự tải lại trang (reset, nhập save) thì không được chép đè bản sao cũ
        caiMaCauNoi(banSao: nil)
    }

    func webViewWebContentProcessDidTerminate(_ webView: WKWebView) { moTrang() }

    func webView(_ webView: WKWebView, runJavaScriptConfirmPanelWithMessage s: String, initiatedByFrame: WKFrameInfo,
                 completionHandler: @escaping (Bool) -> Void) {
        let a = UIAlertController(title: nil, message: s, preferredStyle: .alert)
        a.addAction(UIAlertAction(title: "Hủy", style: .cancel) { _ in completionHandler(false) })
        a.addAction(UIAlertAction(title: "Đồng ý", style: .default) { _ in completionHandler(true) })
        hien(a) { completionHandler(false) }
    }
}

/// WebKit giữ chặt đối tượng nhận tin, nên đi qua lớp này để không giữ luôn màn hình.
private final class NguoiNhan: NSObject, WKScriptMessageHandler {
    private weak var chu: ManHinhGame?
    init(_ c: ManHinhGame) { chu = c }
    func userContentController(_ u: WKUserContentController, didReceive m: WKScriptMessage) {
        if let o = m.body as? [String: Any] { chu?.nhan(o) }
    }
}

/// Đưa index.html trong app cho WebView.
private final class NguonGame: NSObject, WKURLSchemeHandler {
    func webView(_ webView: WKWebView, start t: WKURLSchemeTask) {
        guard let u = t.request.url else { return }
        let co = u.path == "/index.html"
        let tep = Bundle.main.url(forResource: "index", withExtension: "html")
        let d = co ? tep.flatMap { try? Data(contentsOf: $0, options: .mappedIfSafe) } : nil
        t.didReceive(HTTPURLResponse(url: u, statusCode: d == nil ? 404 : 200, httpVersion: "HTTP/1.1",
                                     headerFields: ["Content-Type": "text/html; charset=utf-8",
                                                    "Content-Length": "\(d?.count ?? 0)", "Cache-Control": "no-store"])!)
        t.didReceive(d ?? Data())
        t.didFinish()
    }
    func webView(_ webView: WKWebView, stop t: WKURLSchemeTask) {}
}
