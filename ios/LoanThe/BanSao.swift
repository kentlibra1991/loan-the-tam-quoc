import Foundation

/// Bản sao save thành tệp trong app. Cài đè cùng mã app và chứng chỉ thì tệp còn nguyên; xóa app thì mất.
enum BanSao {
    private static let hang = DispatchQueue(label: "ban-sao")
    private static let tep: URL = {
        let d = FileManager.default.urls(for: .applicationSupportDirectory, in: .userDomainMask)[0]
        try? FileManager.default.createDirectory(at: d, withIntermediateDirectories: true)
        return d.appendingPathComponent("save.json")
    }()

    static func doc() -> String? { hang.sync { try? String(contentsOf: tep, encoding: .utf8) } }

    static func ghi(_ s: String, xong: @escaping () -> Void) {
        hang.async {
            do { try Data(s.utf8).write(to: tep, options: .atomic) } catch { NSLog("Không ghi được bản sao save: %@", "\(error)") }
            DispatchQueue.main.async(execute: xong)
        }
    }
}
