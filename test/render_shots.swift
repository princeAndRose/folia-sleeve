import Cocoa
import WebKit

struct Shot {
    let name: String
    let file: String
    let query: String?
    let width: CGFloat
    let height: CGFloat
    let outPath: String
    let isJpeg: Bool
    let scale2x: Bool
}

let rootDir = URL(fileURLWithPath: #filePath).deletingLastPathComponent().deletingLastPathComponent()
let shotsDir = rootDir.appendingPathComponent("work/shots")
let docsAssetsDir = rootDir.appendingPathComponent("docs/assets")
try? FileManager.default.createDirectory(at: shotsDir, withIntermediateDirectories: true)
try? FileManager.default.createDirectory(at: docsAssetsDir, withIntermediateDirectories: true)

let shots: [Shot] = [
    Shot(name: "preview", file: "test/preview-board.html", query: nil, width: 1280, height: 720, outPath: "mod/preview.jpg", isJpeg: true, scale2x: false),
    Shot(name: "hero", file: "test/preview-board.html", query: nil, width: 1280, height: 720, outPath: "docs/assets/hero.jpg", isJpeg: true, scale2x: false),
    Shot(name: "showcase-elastic", file: "test/showcase-boards.html", query: "mode=elastic", width: 1200, height: 448, outPath: "docs/assets/showcase-elastic.jpg", isJpeg: true, scale2x: false),
    Shot(name: "showcase-edge", file: "test/showcase-boards.html", query: "mode=edge", width: 1200, height: 344, outPath: "docs/assets/showcase-edge.jpg", isJpeg: true, scale2x: false),
    Shot(name: "showcase-compact", file: "test/showcase-boards.html", query: "mode=compact", width: 1200, height: 432, outPath: "docs/assets/showcase-compact.jpg", isJpeg: true, scale2x: false),
]

class Runner: NSObject, NSApplicationDelegate, WKNavigationDelegate {
    var index = 0
    var webView: WKWebView!

    func applicationDidFinishLaunching(_ notification: Notification) {
        let cfg = WKWebViewConfiguration()
        cfg.preferences.setValue(true, forKey: "allowFileAccessFromFileURLs")
        webView = WKWebView(frame: NSRect(x: 0, y: 0, width: 1280, height: 720), configuration: cfg)
        webView.setValue(false, forKey: "drawsBackground")
        webView.navigationDelegate = self
        nextShot()
    }

    func nextShot() {
        guard index < shots.count else {
            NSApp.terminate(nil)
            return
        }
        let s = shots[index]
        webView.frame = NSRect(x: 0, y: 0, width: s.width, height: s.height)
        let baseURL = rootDir.appendingPathComponent(s.file)
        if let q = s.query {
            var comps = URLComponents(url: baseURL, resolvingAgainstBaseURL: false)!
            comps.query = q
            webView.loadFileURL(comps.url!, allowingReadAccessTo: rootDir)
        } else {
            webView.loadFileURL(baseURL, allowingReadAccessTo: rootDir)
        }
    }

    func webView(_ webView: WKWebView, didFinish navigation: WKNavigation!) {
        let s = shots[index]
        DispatchQueue.main.asyncAfter(deadline: .now() + 0.95) {
            let snapCfg = WKSnapshotConfiguration()
            snapCfg.rect = CGRect(x: 0, y: 0, width: s.width, height: s.height)
            snapCfg.snapshotWidth = NSNumber(value: Double(s.scale2x ? s.width * 2 : s.width))
            webView.takeSnapshot(with: snapCfg) { image, err in
                if let img = image,
                   let tiff = img.tiffRepresentation,
                   let rep = NSBitmapImageRep(data: tiff) {
                    let target = rootDir.appendingPathComponent(s.outPath)
                    if s.isJpeg {
                        if let jpg = rep.representation(using: .jpeg, properties: [.compressionFactor: 0.92]) {
                            try? jpg.write(to: target)
                            print("Rendered \(s.outPath) (\(jpg.count) bytes)")
                        }
                    } else if let png = rep.representation(using: .png, properties: [:]) {
                        try? png.write(to: target)
                        print("Rendered \(s.outPath) (\(png.count) bytes)")
                    }
                } else {
                    print("Failed \(s.name): \(String(describing: err))")
                }
                self.index += 1
                self.nextShot()
            }
        }
    }
}

let app = NSApplication.shared
app.setActivationPolicy(.prohibited)
let delegate = Runner()
app.delegate = delegate
app.run()
