import SwiftUI
import WebKit
import UniformTypeIdentifiers

/// Shows the bundled app (index.html) full screen. Pages are served from the
/// app bundle through a custom "gym://" scheme so storage persists and the
/// app works fully offline.
struct WebAppView: UIViewRepresentable {
    func makeCoordinator() -> Coordinator { Coordinator() }

    func makeUIView(context: Context) -> WKWebView {
        let config = WKWebViewConfiguration()
        config.setURLSchemeHandler(context.coordinator, forURLScheme: "gym")
        config.websiteDataStore = WKWebsiteDataStore.default()
        config.userContentController.add(context.coordinator, name: "gym")
        config.allowsInlineMediaPlayback = true
        config.mediaTypesRequiringUserActionForPlayback = []

        let web = WKWebView(frame: .zero, configuration: config)
        let bg = UIColor { $0.userInterfaceStyle == .dark
            ? UIColor(red: 0.047, green: 0.055, blue: 0.075, alpha: 1)
            : UIColor(red: 0.933, green: 0.945, blue: 0.961, alpha: 1) }
        web.isOpaque = false
        web.backgroundColor = bg
        web.scrollView.backgroundColor = bg
        web.scrollView.contentInsetAdjustmentBehavior = .never
        web.scrollView.bounces = false
        web.allowsBackForwardNavigationGestures = false
        web.allowsLinkPreview = false
        web.navigationDelegate = context.coordinator
        web.uiDelegate = context.coordinator
        context.coordinator.webView = web

        if let url = URL(string: "gym://app/index.html") {
            web.load(URLRequest(url: url))
        }
        return web
    }

    func updateUIView(_ uiView: WKWebView, context: Context) {}

    @MainActor
    final class Coordinator: NSObject, WKURLSchemeHandler, WKScriptMessageHandler, WKNavigationDelegate, WKUIDelegate {
        weak var webView: WKWebView?

        // MARK: Serve bundled files
        func webView(_ webView: WKWebView, start urlSchemeTask: WKURLSchemeTask) {
            guard let url = urlSchemeTask.request.url else { return }
            var name = (url.path as NSString).lastPathComponent
            if name.isEmpty || name == "/" { name = "index.html" }
            guard let file = Bundle.main.url(forResource: name, withExtension: nil),
                  let data = try? Data(contentsOf: file) else {
                urlSchemeTask.didFailWithError(URLError(.fileDoesNotExist))
                return
            }
            var mime = UTType(filenameExtension: file.pathExtension)?.preferredMIMEType ?? "application/octet-stream"
            if ["js", "mjs"].contains(file.pathExtension) { mime = "text/javascript" }
            if file.pathExtension == "wasm" { mime = "application/wasm" }
            if mime.hasPrefix("text/") { mime += "; charset=utf-8" }
            let headers = ["Content-Type": mime, "Content-Length": String(data.count)]
            if let response = HTTPURLResponse(url: url, statusCode: 200, httpVersion: "HTTP/1.1", headerFields: headers) {
                urlSchemeTask.didReceive(response)
            }
            urlSchemeTask.didReceive(data)
            urlSchemeTask.didFinish()
        }

        func webView(_ webView: WKWebView, stop urlSchemeTask: WKURLSchemeTask) {}

        // MARK: Messages from the page (backup -> share sheet)
        func userContentController(_ userContentController: WKUserContentController, didReceive message: WKScriptMessage) {
            guard let body = message.body as? [String: Any],
                  let type = body["type"] as? String else { return }
            if type == "haptic" {
                switch body["style"] as? String {
                case "success": UINotificationFeedbackGenerator().notificationOccurred(.success)
                case "medium": UIImpactFeedbackGenerator(style: .medium).impactOccurred()
                default: UIImpactFeedbackGenerator(style: .light).impactOccurred()
                }
                return
            }
            guard type == "backup",
                  let json = body["json"] as? String,
                  let name = body["name"] as? String else { return }
            let fileURL = FileManager.default.temporaryDirectory.appendingPathComponent(name)
            do {
                try Data(json.utf8).write(to: fileURL, options: .atomic)
            } catch {
                return
            }
            let sheet = UIActivityViewController(activityItems: [fileURL], applicationActivities: nil)
            present(sheet)
        }

        private func present(_ controller: UIViewController) {
            guard let web = webView, var top = web.window?.rootViewController else { return }
            while let next = top.presentedViewController { top = next }
            if let pop = controller.popoverPresentationController {
                pop.sourceView = web
                pop.sourceRect = CGRect(x: web.bounds.midX, y: web.bounds.midY, width: 1, height: 1)
            }
            top.present(controller, animated: true)
        }

        // MARK: Open outside links in Safari
        func webView(_ webView: WKWebView, decidePolicyFor navigationAction: WKNavigationAction, decisionHandler: @escaping (WKNavigationActionPolicy) -> Void) {
            if let url = navigationAction.request.url,
               let scheme = url.scheme?.lowercased(),
               scheme == "http" || scheme == "https",
               navigationAction.targetFrame?.isMainFrame ?? true {
                UIApplication.shared.open(url)
                decisionHandler(.cancel)
                return
            }
            decisionHandler(.allow)
        }

        // Links that try to open a new window also go to Safari.
        func webView(_ webView: WKWebView, createWebViewWith configuration: WKWebViewConfiguration, for navigationAction: WKNavigationAction, windowFeatures: WKWindowFeatures) -> WKWebView? {
            if let url = navigationAction.request.url { UIApplication.shared.open(url) }
            return nil
        }
    }
}
