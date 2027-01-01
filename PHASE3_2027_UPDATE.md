# 2027年版 更新（2027-01-01）

ビルド手順（作業用コピーで `_build/` から実行）:
1. `python3 make_template.py`
2. `node update_2027.js` （2027年のデータと年替わり処理）
3. `python3 generate.py` → `dist/` の中身をリポジトリ直下へ

- トップのおすすめ3件は `_build/picks.json`（芸術祭の日本語名）。会期が終わると自動で外れる。
- 終了した展覧会は自動で非表示。終了した芸術祭は「次回日程未発表（前回 …）」に自動で切り替わる。

## おすすめ診断 (shindan/)
- 元データと画面: `_build/shindan/`。直したら `python3 _build/shindan/build.py` で `shindan/` を作り直す。
- リンクカード画像は `shindan/ogp/`。会期や名称を変えたら作り直しが必要。
- 地図側の入口と `?fest=芸術祭名` は `_build/generate.py`（入口は日本語版だけ）。
- 英語版（旅行者向け・9問）は `_build/shindan/en/`。`python3 _build/shindan/en/build_en.py` で `en/quiz/` を作る。画面の文は日本語版 `page.html` からの置き換えなので、`page.html` の文を変えたら `build_en.py` の対応表も直す。
