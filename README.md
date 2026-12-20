# ServiceRoute-Duo - Quick Web Service Status & Route Checker

[![version](https://img.shields.io/badge/version-1.0.19-blue)](projects/app/manifest.json)
[![Chrome Web Store](https://img.shields.io/chrome-web-store/v/gkgjpkhcpijhdcaledmhggcceigkgoja?logo=google-chrome&logoColor=white&label=Chrome%20Web%20Store)](https://chromewebstore.google.com/detail/serviceroute-solo/gkgjpkhcpijhdcaledmhggcceigkgoja)
[![License](https://img.shields.io/badge/license-MIT-green)](LICENSE)
[![Privacy: No Relay Server](https://img.shields.io/badge/Privacy-No%20Relay%20Server-brightgreen)](https://masanori-satake.github.io/ServiceRoute-Solo/privacy.html)

<p align="center">
  <strong>Language / 言語:</strong> <a href="#english">English</a> | <a href="#japanese">日本語</a>
</p>

---

<a id="english"></a>

## English

> A lightweight, privacy-first Chrome extension to instantly monitor web service status, track connectivity routes, and detect downtime right from your browser.

## Overview

Modern software development and daily workflows rely on dozens of internal and cloud web services. When an endpoint stops responding, identifying whether the root cause is a server outage, proxy failure, dropped SSO session, or local network disruption can be frustrating and time-consuming.

**ServiceRoute-Duo** solves this by delivering an instant status monitor and route checker right inside your browser, with no relay server in between. By utilizing your active browser session context without relying on third-party servers, it helps developers and IT teams troubleshoot connectivity issues in seconds.

## Key Features

- **Instant Route & Status Diagnosis (`service-checker`, `route-checker`):** Analyzes HTTP status codes and redirect targets to isolate connection failures within 10 seconds.
- **Real-Time Uptime Monitoring (`status-monitor`, `uptime-checker`):** Checks essential endpoints continuously and presents service health with intuitive Material Design 3 indicators.
- **SSO & Session Aware (`network-status`):** Shares browser session credentials to verify authenticated internal portals and services without extra logins.
- **Adaptive Polling & Smart Sleep:** Automatically adjusts check intervals (15–30 mins) and enters sleep mode outside business hours to prevent wasteful network traffic.
- **No Relay Server, Privacy First (`chrome-extension`):** Leverages dynamic host permissions (`optional_host_permissions`) to check targets directly from your browser, without external API dependencies.

## 🔒 Privacy & Security

- **Checks Run in Your Browser:** Performs all checks directly from your browser. No background tracking or analytics telemetry.
- **Zero External Dependencies:** Built entirely with Pure Vanilla JS and native browser APIs—zero third-party libraries or external code packages.
- **Zero Data Collection:** Your monitored URLs and check history stay in your browser (`chrome.storage.local`) and are never sent to the developer. Checks go directly from your browser to each registered service with no relay server in between; as with ordinary browsing, cookies for that service may accompany the request, and they go to that service itself.

See the [Privacy Policy](https://masanori-satake.github.io/ServiceRoute-Solo/privacy.html) for details on stored data, external communication, and permissions.

## Installation

### 🚀 From Chrome Web Store (Recommended)

<a href="https://chromewebstore.google.com/detail/serviceroute-solo/gkgjpkhcpijhdcaledmhggcceigkgoja">
  <img src="projects/web/assets/chrome-web-store-badge.png" alt="Available in the Chrome Web Store" />
</a>

### 🛠️ From Source Code

1. Clone or download this repository.
2. Open Chrome extensions management page (`chrome://extensions`).
3. Enable **Developer mode** in the top right corner.
4. Click **Load unpacked** and select the `projects/app` directory.

## Usage

1. Open the Extension Options page to add the name and URL of your essential services.
2. Grant host permissions when prompted upon adding a new domain.
3. Click the extension icon in your toolbar to view real-time status and route updates for all configured endpoints.

## Disclaimer

This software is a personal open-source project and is provided "AS IS" without warranty of any kind. The developer assumes no responsibility for any damage arising from its use. Use at your own risk.

## License

[MIT License](LICENSE)

---

<a id="japanese"></a>

## 日本語

### タイトル

`ServiceRoute-Duo - 常用Webサービス稼働＆ネットワーク経路チェッカー`

### 概要

業務や開発でよく使うWebサービスやエンドポイントが障害で停止していないか、到達経路が途絶えていないかをワンクリックで素早く確認。通信のダウンタイムや接続障害にいち早く気づける、中継サーバーなしのステータス・経路監視ツールです。確認はブラウザから直接行います。

外部の監視サーバーを介さず、ユーザーのブラウザコンテキスト（Cookie/セッション）を利用してブラウザから直接動作します。「サーバーダウン」か「プロキシの不調」か「認証切れ」かを即座に切り分け、ユーザーの自己解決を促進します。

### 主な特徴

- **障害原因の即時切り分け:** HTTPステータスコードやリダイレクトを解析し、問題の起点を10秒以内に特定します。
- **SSO対応:** ブラウザのセッションを共有するため、一度ログインすれば追加の認証なしでチェックが可能です。
- **アダプティブ・ポーリング:** 状態に応じて確認間隔を動的に制御（15分〜30分）。サーバーやネットワークへの不要な負荷を徹底的に排除します。
- **監視時間設定:** ユーザーの業務時間外（夜間・休日）は自動的にスリープし、無駄なトラフィックを発生させません。
- **中継サーバーなし:** `optional_host_permissions` を活用し、確認はブラウザから直接行います。機密性の高い社内ネットワークのURLも安全に監視できるプライバシー最優先設計。
- **Material 3 デザイン:** Google Material 3 (M3) に準拠した、直感的でモダンなUI。
- **稼働状況の継続監視:** 重要な接続先を継続して確認し、Material Design 3 の表示で状態を分かりやすく示します。

### インストール方法

#### 🚀 Chrome ウェブストアからインストール（推奨）

<a href="https://chromewebstore.google.com/detail/serviceroute-solo/gkgjpkhcpijhdcaledmhggcceigkgoja">
  <img src="projects/web/assets/chrome-web-store-badge.png" alt="Chrome ウェブストアで入手" />
</a>

#### 🛠️ ソースコードからインストール

1. このリポジトリをクローンまたはZIPダウンロードします。
2. ブラウザで拡張機能管理ページを開きます（Chrome: `chrome://extensions`）。
3. 「デベロッパー モード」をオンにします。
4. 「パッケージ化されていない拡張機能を読み込む」ボタンをクリックし、`projects/app` フォルダを選択します。

### 使い方

1. 拡張機能のオプション画面から、監視したいサービスの「名前」と「URL」を入力して追加します。
2. 初回追加時に、そのドメインへのアクセス権限を許可してください。
3. ポップアップ画面で各サービスの稼働状況がリアルタイムに表示されます。

### プライバシーとセキュリティ

- **中継サーバーなし (No Relay Server):** 本拡張機能は、設定されたターゲットURL以外への通信を一切行いません。確認はブラウザから直接行います。
- **トラッキングなし:** アクセス解析や広告は行いません。確認はブラウザから登録したサービスへ直接行い、中継サーバーは経由しません。通常のブラウザアクセスと同様に、そのサービス向けのCookieがリクエストに付く場合がありますが、送り先はそのサービス自身であり、開発者のサーバーへ送られることはありません。
- **透明性:** 外部ライブラリを一切使用しない Vanilla JS 構成。依存関係によるブラックボックスを排除しています。

保存データ、外部通信、権限の詳細は[プライバシーポリシー](https://masanori-satake.github.io/ServiceRoute-Solo/privacy.html)を参照してください。

### 免責事項

本ソフトウェアは個人開発によるオープンソースプロジェクトであり、無保証 (AS IS) です。利用により生じたいかなる損害（データの消失、業務の中断等）についても、開発者は一切の責任を負いません。自己責任でご利用ください。

### ライセンス

[MIT License](LICENSE)

---

© 2026 Masanori SATAKE

ストア掲載文の正本: [store-listing/](store-listing/)
