# Changelog

## [1.0.17] - 2026-12-14

### English

- Renamed the extension from ServiceRoute-Solo to ServiceRoute-Duo: this extension connects to the services the user registers, so it does not fit the Solo series promise of not connecting to anything. Display names, documentation, and store listing text were updated, and the "Fully local" wording was replaced with "No relay server" phrasing to match the rename; the extension ID, stored settings, and repository name are unchanged, and there is no behaviour change. Store submission is pending a separate decision.

### 日本語

- 拡張機能名を ServiceRoute-Solo から ServiceRoute-Duo へ改名しました。ユーザーが登録したサービスへ接続する拡張であり、「つながない」という Solo シリーズの約束に合わないためです。表示名・文書・ストア掲載文を更新し、「完全ローカル」の表記は改名に合わせて「中継サーバーなし」の表現へ差し替えました。拡張ID・保存済み設定・リポジトリ名は変更していません。動作の変更はなく、ストアへの提出は別途判断します。

## [1.0.16] - 2026-12-09

### English

- Reconciled the canonical store listing text under `store-listing/` against the live store text (2026-12-09) and recorded the result in both files: the detailed description in `edge.md` is a transcription of the README and differs from the live Edge listing, so which text wins must be decided at submission time (the body was not rewritten). Also fixed clear errors in `edge.md`: the Chrome Web Store links in the installation sections now point to Microsoft Edge Add-ons, the missing Edge public page URL and product ID were added, and the collapsed host-permission notation (`http://_/_`) was restored to `http://*/*` / `https://*/*` in both files. No behaviour change, and no store submission for this version.

### 日本語

- ストア掲載文の正本（`store-listing/`）をストア側の現行文と照合し（2026-12-09）、結果を両ファイルに記録しました。`edge.md` の詳細説明は README 転記で Edge の現行掲載文とは別物であり、どちらを正とするかは提出時に決める必要があります（本文の大書き換えは行っていません）。あわせて明らかな誤りを直しました。`edge.md` のインストール節の Chrome ウェブストアへのリンクを Microsoft Edge アドオンへ差し替え、欠けていた Edge 公開ページの URL と製品 ID を追加し、両ファイルで崩れていたホスト権限の表記（`http://_/_`）を `http://*/*` / `https://*/*` に戻しました。動作の変更はなく、この版はストアへ提出しません。

## [1.0.15] - 2026-12-09

### English

- Expanded the Japanese README to a full translation with the same sections as the English text, and added a language switch. No behaviour change.

### 日本語

- README の日本語を、英語と同じ節構成の全文に拡張し、言語切替を追加しました。動作の変更はありません。

## [1.0.14] - 2026-12-08

### English

- Added the store-listing source of truth under `store-listing/` (Chrome / Edge). No behaviour change.

### 日本語

- ストア掲載文の正本を `store-listing/`（Chrome / Edge）に追加しました。動作の変更はありません。

## [1.0.13] - 2026-12-08

### English

- Replaced the browser's built-in alert dialogs on the options page: form validation errors now appear inside the add/edit dialog, and import failures use the extension's own modal.
- When no service is registered yet, the popup's empty state now offers a button that opens Settings.

### 日本語

- 設定画面のブラウザ標準の警告ダイアログを置き換えました。入力チェックのエラーは追加・編集ダイアログ内に表示し、インポート失敗は自前モーダルで知らせます。
- 監視対象が未登録のとき、ポップアップの空状態に設定画面を開くボタンを表示するようにしました。
