import UIKit
import WebKit

@UIApplicationMain
class AppDelegate: UIResponder, UIApplicationDelegate {

    var window: UIWindow?

    func application(_ application: UIApplication, didFinishLaunchingWithOptions launchOptions: [UIApplication.LaunchOptionsKey: Any]?) -> Bool {
        window = UIWindow(frame: UIScreen.main.bounds)
        window?.rootViewController = WebViewController()
        window?.makeKeyAndVisible()
        return true
    }

    func applicationWillResignActive(_ application: UIApplication) {
        // Sent when the application is about to move from active to inactive state. This can occur for certain types of temporary interruptions (such as an incoming phone call or SMS message) or when the user quits the application and it begins the transition to the background state.
        // Use this method to pause ongoing tasks, disable timers, and invalidate graphics rendering callbacks. Games should use this method to pause the game.
    }

    func applicationDidEnterBackground(_ application: UIApplication) {
        // Use this method to release shared resources, save user data, invalidate timers, and store enough application state information to restore your application to its current state in case it is terminated later.
        // If your application supports background execution, this method is called instead of applicationWillTerminate: when the user quits.
    }

    func applicationWillEnterForeground(_ application: UIApplication) {
        // Called as part of the transition from the background to the active state; here you can undo many of the changes made on entering the background.
    }

    func applicationDidBecomeActive(_ application: UIApplication) {
        // Restart any tasks that were paused (or not yet started) while the application was inactive. If the application was previously in the background, optionally refresh the user interface.
    }

    func applicationWillTerminate(_ application: UIApplication) {
        // Called when the application is about to terminate. Save data if appropriate. See also applicationDidEnterBackground:.
    }

}

final class WebViewController: UIViewController, WKNavigationDelegate {
    private let localHost = "local"
    private let localScheme = "app"
    private lazy var webView: WKWebView = {
        let configuration = WKWebViewConfiguration()
        configuration.setURLSchemeHandler(LocalBundleSchemeHandler(), forURLScheme: localScheme)

        let webView = WKWebView(frame: .zero, configuration: configuration)
        webView.translatesAutoresizingMaskIntoConstraints = false
        webView.allowsBackForwardNavigationGestures = true
        webView.navigationDelegate = self
        return webView
    }()

    override func viewDidLoad() {
        super.viewDidLoad()
        view.backgroundColor = .systemBackground
        view.addSubview(webView)

        NSLayoutConstraint.activate([
            webView.leadingAnchor.constraint(equalTo: view.leadingAnchor),
            webView.trailingAnchor.constraint(equalTo: view.trailingAnchor),
            webView.topAnchor.constraint(equalTo: view.topAnchor),
            webView.bottomAnchor.constraint(equalTo: view.bottomAnchor),
        ])

        loadInitialPage()
    }

    private func loadInitialPage() {
        guard let url = URL(string: "\(localScheme)://\(localHost)/AILIVE/index.html") else {
            loadFallbackPage(message: "Unable to construct the local app URL.")
            return
        }

        webView.load(URLRequest(url: url))
    }

    private func loadFallbackPage(message: String) {
        let html = """
        <!DOCTYPE html>
        <html lang=\"en\">
        <head>
          <meta charset=\"utf-8\" />
          <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\" />
          <title>AILIVE</title>
          <style>
            body { font-family: -apple-system, BlinkMacSystemFont, sans-serif; margin: 0; background: #0f172a; color: #f8fafc; display: grid; place-items: center; min-height: 100vh; }
            main { max-width: 32rem; padding: 2rem; text-align: center; }
            h1 { margin-bottom: 0.75rem; }
            p { line-height: 1.6; color: #cbd5e1; }
          </style>
        </head>
        <body>
          <main>
            <h1>AILIVE</h1>
            <p>\(message)</p>
            <p>Run the iOS prep step to copy the latest web build into the Xcode app bundle.</p>
          </main>
        </body>
        </html>
        """

        webView.loadHTMLString(html, baseURL: nil)
    }

    func webView(_ webView: WKWebView, didFail navigation: WKNavigation!, withError error: Error) {
        loadFallbackPage(message: error.localizedDescription)
    }

    func webView(_ webView: WKWebView, didFailProvisionalNavigation navigation: WKNavigation!, withError error: Error) {
        loadFallbackPage(message: error.localizedDescription)
    }
}

final class LocalBundleSchemeHandler: NSObject, WKURLSchemeHandler {
    private let notFoundStatusCode = 404

    func webView(_ webView: WKWebView, start urlSchemeTask: any WKURLSchemeTask) {
        let requestURL = urlSchemeTask.request.url
        let fileURL = resolveFileURL(for: requestURL)

        guard let finalFileURL = fileURL, let data = try? Data(contentsOf: finalFileURL) else {
            respondNotFound(to: urlSchemeTask)
            return
        }

        let mimeType = mimeType(for: finalFileURL.pathExtension)
        let response = URLResponse(
            url: requestURL ?? finalFileURL,
            mimeType: mimeType,
            expectedContentLength: data.count,
            textEncodingName: textEncodingName(for: mimeType)
        )

        urlSchemeTask.didReceive(response)
        urlSchemeTask.didReceive(data)
        urlSchemeTask.didFinish()
    }

    func webView(_ webView: WKWebView, stop urlSchemeTask: any WKURLSchemeTask) {}

    private func resolveFileURL(for requestURL: URL?) -> URL? {
        guard let baseURL = Bundle.main.resourceURL?.appendingPathComponent("public", isDirectory: true) else {
            return nil
        }

        guard let requestURL else {
            return baseURL.appendingPathComponent("AILIVE/index.html")
        }

        let rawPath = requestURL.path.isEmpty ? "/AILIVE/index.html" : requestURL.path
        let sanitizedPath = rawPath
            .split(separator: "/")
            .filter { $0 != ".." }
            .map(String.init)
            .joined(separator: "/")

        var candidate = baseURL.appendingPathComponent(sanitizedPath)
        if FileManager.default.fileExists(atPath: candidate.path) {
            return candidate
        }

        if !candidate.pathExtension.isEmpty {
            return nil
        }

        candidate.appendPathComponent("index.html")
        return FileManager.default.fileExists(atPath: candidate.path) ? candidate : nil
    }

    private func respondNotFound(to task: any WKURLSchemeTask) {
        guard let url = task.request.url,
              let response = HTTPURLResponse(
                url: url,
                statusCode: notFoundStatusCode,
                httpVersion: "HTTP/1.1",
                headerFields: ["Content-Type": "text/plain"]
              )
        else {
            task.didFinish()
            return
        }

        task.didReceive(response)
        task.didReceive(Data("Not Found".utf8))
        task.didFinish()
    }

    private func mimeType(for pathExtension: String) -> String {
        switch pathExtension.lowercased() {
        case "html": return "text/html"
        case "css": return "text/css"
        case "js": return "application/javascript"
        case "json": return "application/json"
        case "png": return "image/png"
        case "jpg", "jpeg": return "image/jpeg"
        case "gif": return "image/gif"
        case "svg": return "image/svg+xml"
        case "webp": return "image/webp"
        case "ico": return "image/x-icon"
        case "txt": return "text/plain"
        case "map": return "application/json"
        default: return "application/octet-stream"
        }
    }

    private func textEncodingName(for mimeType: String) -> String? {
        switch mimeType {
        case "text/html", "text/css", "application/javascript", "application/json", "text/plain":
            return "utf-8"
        default:
            return nil
        }
    }
}
