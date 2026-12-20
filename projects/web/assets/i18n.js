const i18n = {
  ja: {
    title: "ServiceRoute-Duo - サービス稼働状況チェッカー",
    subtitle: "ユーザー視点のサービス稼働状況＆接続経路チェッカー",
    about_title: "プロジェクト概要",
    about_p1:
      "ServiceRoute-Duoは、ブラウザから社内外の各種Webサービスへの可用性と接続経路を、ユーザー視点で監視・特定するためのChrome拡張機能です。",
    about_p2:
      "「サービスにアクセスできない」とき、それがサーバー側の障害なのか、プロキシの設定ミスなのか、あるいは単なるセッション切れ（認証エラー）なのかを、ユーザーの手元で即座に切り分けます。",
    features_title: "主な特徴",
    feature1_title: "障害原因の即時特定",
    feature1_p:
      "HTTPステータスやリダイレクトを解析し、問題の起点を10秒以内に特定します。",
    feature2_title: "中継サーバーなし・プライバシー",
    feature2_p:
      "データはすべてブラウザ内に保存。中継サーバーなし。確認はブラウザから直接行います。",
    feature3_title: "アダプティブ・ポーリング",
    feature3_p:
      "稼働状況に応じてチェック間隔を最適化。ネットワーク負荷を最小限に抑えます。",
    feature4_title: "業務時間外スリープ",
    feature4_p:
      "夜間や休日は自動でチェックを停止。無駄なトラフィックを発生させません。",
    cta_title: "今すぐ始めましょう",
    cta_p: "Chrome ウェブストアから無料でインストールできます。",
    links_title: "リンク",
    link_usage: "使いかたガイド",
    link_privacy: "プライバシーポリシー",
    link_repo: "GitHub リポジトリ",
    nav_home: "ホーム",
    nav_usage: "使いかた",
    nav_privacy: "プライバシー",
    back_home: "ホームに戻る",
    usage_title: "ServiceRoute-Duo の使いかた",
    usage_step1_t: "1. サービスの追加",
    usage_step1_p:
      "拡張機能のオプション画面を開き、「サービス名」と監視したい「URL」を入力して追加ボタンを押します。",
    usage_step2_t: "2. 権限の許可",
    usage_step2_p:
      "URLを追加すると、ブラウザからそのドメインへのアクセス権限を求めるポップアップが表示されます。「許可」を選択してください。",
    usage_step3_t: "3. 稼働状況の確認",
    usage_step3_p:
      "ブラウザ右上の拡張機能アイコン（ポップアップ）をクリックすると、現在の稼働状況が一覧で表示されます。異常が検知された場合は、色付きのアイコンで通知されます。",
    usage_step4_t: "4. 監視時間の設定",
    usage_step4_p:
      "オプション画面の「監視時間設定」から、自動チェックを行う時間帯や曜日を指定できます。業務時間外はチェックを停止してバッテリーや通信量を節約します。",
  },
  en: {
    title: "ServiceRoute-Duo - Service Availability Checker",
    subtitle:
      "User-centric service availability and connectivity route checker",
    about_title: "Project Overview",
    about_p1:
      "ServiceRoute-Duo is a Chrome extension for monitoring and identifying the availability and connectivity routes to various internal and external web services from the user's perspective.",
    about_p2:
      "When you 'cannot access a service', it immediately determines whether it is a server-side failure, a proxy misconfiguration, or a simple session timeout (authentication error) right at the user's fingertips.",
    features_title: "Key Features",
    feature1_title: "Instant Root Cause Analysis",
    feature1_p:
      "Analyzes HTTP status and redirects to identify the source of the problem within 10 seconds.",
    feature2_title: "No Relay Server & Private",
    feature2_p:
      "All data is stored within the browser. No relay server — checks run directly from your browser.",
    feature3_title: "Adaptive Polling",
    feature3_p:
      "Optimizes check intervals based on availability, minimizing network load.",
    feature4_title: "Off-hours Sleep",
    feature4_p:
      "Automatically stops checks during nights and weekends to avoid unnecessary traffic.",
    cta_title: "Get Started Now",
    cta_p: "Available for free on the Chrome Web Store.",
    links_title: "Links",
    link_usage: "Usage Guide",
    link_privacy: "Privacy Policy",
    link_repo: "GitHub Repository",
    nav_home: "Home",
    nav_usage: "Usage",
    nav_privacy: "Privacy",
    back_home: "Back to Home",
    usage_title: "How to Use ServiceRoute-Duo",
    usage_step1_t: "1. Adding a Service",
    usage_step1_p:
      'Open the extension\'s options page, enter the "Service Name" and the "URL" you want to monitor, and click the add button.',
    usage_step2_t: "2. Granting Permissions",
    usage_step2_p:
      'After adding a URL, a browser popup will appear requesting access to that domain. Please select "Allow".',
    usage_step3_t: "3. Checking Status",
    usage_step3_p:
      "Click the extension icon (popup) in the top right of your browser to see a list of current statuses. If an abnormality is detected, it will be indicated with a colored icon.",
    usage_step4_t: "4. Monitoring Time Settings",
    usage_step4_p:
      'From the "Monitoring Time Settings" in the options page, you can specify the time periods and days for automatic checks. Checks will stop during off-hours to save battery and data usage.',
  },
};

function updateContent() {
  const lang = navigator.language.startsWith("ja") ? "ja" : "en";
  const texts = i18n[lang];

  document.title = texts.title;
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (texts[key]) {
      el.textContent = texts[key];
    }
  });
}

document.addEventListener("DOMContentLoaded", updateContent);
