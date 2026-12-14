# Security Policy / セキュリティポリシー

## Supported Versions / サポート対象バージョン

We currently support the following versions for security updates.
現在、以下のバージョンについてセキュリティアップデートをサポートしています。

| Version | Supported |
| :------ | :-------: |
| Latest  |    ✅     |
| < 0.3.x |    ❌     |

---

## Reporting a Vulnerability / 脆弱性の報告方法

If you discover a potential security vulnerability, please use the GitHub Private Vulnerability Reporting feature.
セキュリティ上の脆弱性を発見された場合は、**GitHubのプライベート報告機能（Private Vulnerability Reporting）**を使用して報告してください。

### How to report / 報告手順:

1. On GitHub.com, navigate to the main page of the repository.
2. Under the repository name, click **Security**.
3. In the left sidebar, click **Vulnerability reporting**.
4. Click **Report a vulnerability**.
5. Fill in the details and click **Submit report**.

---

## Our Security Philosophy / セキュリティに関する設計指針

This project prioritizes user privacy and security through the following architectural choices:
本プロジェクトでは、ユーザーのプライバシーとセキュリティを最優先し、以下の設計指針を採用しています。

### 1. No Relay Server Architecture / 中継サーバーなしの構成

ServiceRoute-Duo checks the services you register directly from your browser, with no relay server in between. All monitoring targets and status data are stored in `chrome.storage.local` on your device and are never sent to any developer-operated server.
本拡張機能は、中継サーバーを介さず、登録したサービスへの確認をブラウザから直接行います。すべての監視対象設定やステータスデータはデバイス上の `chrome.storage.local` に保存され、開発者側のサーバーへ送信されることはありません。

### 2. Vanilla JS (Zero Dependencies) / Vanilla JS の採用

By avoiding external frameworks and libraries, we eliminate the risk of "Dependency Hell" and supply chain attacks. The codebase is transparent and easy to audit for any security professional.
外部のフレームワークやライブラリに依存しないことで、依存関係の脆弱性やサプライチェーン攻撃のリスクを排除しています。コードの透明性が高く、セキュリティ監査も容易です。

### 3. Least Privilege (Dynamic Permissions) / 最小権限の原則

We use `optional_host_permissions` to ensure the extension only accesses domains explicitly authorized by the user.
`optional_host_permissions` を活用し、ユーザーが明示的に許可したドメインにのみアクセスする最小権限の原則を徹底しています。

---

## Disclaimer / 免責事項

Please refer to the [README.md](README.md) and [LICENSE](LICENSE) for our full disclaimer.
詳細な免責事項については、[README.md](README.md) および [LICENSE](LICENSE) を参照してください。

This software is a personal open-source project and is provided "AS IS" without warranty of any kind. The developer shall not be liable for any damages (including data loss, work interruption, etc.) arising from the use of this software. Use at your own risk, as per the MIT License.
