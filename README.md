# Aroma Encyclopedia - アロマ図鑑アプリ

エレガントでiPadに最適化されたアロマ図鑑Webアプリです。

## 📱 機能

### 基本機能
- ✅ アロマ一覧表示（カード形式）
- ✅ 詳細表示（タップで拡大、全情報表示）
- ✅ 検索機能（名前・学名で検索）
- ✅ フィルタリング（効能別）
- ✅ スムーズなアニメーション
- ✅ iPad最適化（タッチ操作に対応）
- ✅ オフライン対応

## 🎨 デザイン

- **スタイル**: エレガント系
- **フォント**: セリフ体（Cormorant Garamond + Noto Serif JP）
- **カラー**: ゴールドアクセント、アイボリー背景
- **レイアウト**: カード型グリッド、余白重視

## 📂 ファイル構成

```
aroma-catalog/
├── index.html          # メインHTMLファイル
├── css/
│   └── style.css       # スタイルシート
├── js/
│   └── app.js          # JavaScript（機能）
├── data/
│   └── aromas.json     # アロマデータ（ここを編集）
├── images/             # 画像フォルダ
│   ├── lavender.jpg
│   ├── rose.jpg
│   └── ...
└── README.md           # このファイル
```

## 🔧 アロマデータの追加・更新方法

### ステップ1: 画像を準備

1. Canvaで作成した画像を `images/` フォルダに保存
2. ファイル名は英語（小文字）で（例: `lavender.jpg`, `rose.jpg`）
3. 推奨サイズ: 800×800px 以上（正方形）

### ステップ2: JSONファイルを編集

`data/aromas.json` ファイルを開いて、以下の形式で追加：

```json
{
  "id": 6,
  "name": "ティーツリー",
  "latin_name": "Melaleuca alternifolia",
  "category": ["浄化", "リフレッシュ"],
  "properties": "抗菌作用、抗ウイルス作用、免疫力向上",
  "message": "ここにお客様へのメッセージを書きます。心に響く言葉で、アロマの持つエネルギーを伝えてください。",
  "image": "images/teatree.jpg",
  "color": "#A8D5BA"
}
```

### 各項目の説明

| 項目 | 説明 | 例 |
|------|------|------|
| `id` | 連番（重複しないように） | `6` |
| `name` | アロマの日本語名 | `"ラベンダー"` |
| `latin_name` | 学名（斜体で表示されます） | `"Lavandula angustifolia"` |
| `category` | 効能カテゴリ（配列、複数可） | `["リラックス", "睡眠"]` |
| `properties` | 性質・効能 | `"鎮静作用、抗不安作用"` |
| `message` | お客様へのメッセージ | `"深い安らぎと癒しを..."` |
| `image` | 画像パス | `"images/lavender.jpg"` |
| `color` | カラーコード（カード装飾用） | `"#9B89B3"` |

### カテゴリー一覧

フィルター機能で使用できるカテゴリー：
- リラックス
- 睡眠
- 集中力
- リフレッシュ
- 自己愛
- 癒し
- 官能的
- 自信
- 気分向上
- ストレス軽減

※新しいカテゴリーを追加する場合は、`index.html` のフィルターボタンも追加してください。

## 🚀 使い方

### 開発環境での表示

1. **ローカルサーバーを起動**（JSONファイルを読み込むため）

```bash
cd ~/mothership-lab/aroma-catalog

# Pythonがインストールされている場合
python3 -m http.server 8000

# または、VS Code の Live Server 拡張機能を使用
```

2. ブラウザで開く
   - http://localhost:8000

### iPadでの表示

#### 方法1: GitHub Pages（無料、おすすめ）

1. GitHubアカウントを作成（無料）
2. リポジトリを作成
3. このフォルダの内容をアップロード
4. Settings → Pages で公開
5. 生成されたURLをiPadのブックマークに保存

#### 方法2: Vercel（無料）

1. Vercelアカウントを作成（無料）
2. このフォルダをドラッグ&ドロップでデプロイ
3. 生成されたURLをiPadで開く

#### 方法3: iPad + iCloud Drive

1. このフォルダをiCloud Driveに保存
2. iPadの「ファイル」アプリから `index.html` を開く
※ この方法ではJSONファイルが読み込めない場合があります

## 📝 カスタマイズ

### カラーを変更したい場合

`css/style.css` の最初の部分（`:root`）を編集：

```css
:root {
    --color-primary: #C9A66B; /* メインカラー（ゴールド） */
    --color-secondary: #8B7355; /* サブカラー（ブラウン） */
    --color-bg: #FAF8F3; /* 背景色（アイボリー） */
    ...
}
```

### フィルターボタンを追加したい場合

`index.html` の `.filter-box` セクションに追加：

```html
<button class="filter-btn" data-filter="新しいカテゴリ">新しいカテゴリ</button>
```

## 💡 Tips

### Excelからデータを作る場合

1. Excelで以下の列を作成：
   - ID | 名前 | 学名 | カテゴリ1 | カテゴリ2 | 性質 | メッセージ | 画像名 | カラー

2. オンラインツールでJSON変換：
   - https://www.convertcsv.com/csv-to-json.htm

3. 生成されたJSONを `data/aromas.json` にコピー

### 画像が表示されない場合

- 画像ファイル名が正しいか確認
- 画像パスが `images/ファイル名.jpg` になっているか確認
- ファイル拡張子（.jpg, .png）が正しいか確認

## 🎯 今後の拡張案

- [ ] お気に入り機能
- [ ] ブレンドレシピ提案
- [ ] 気分診断機能
- [ ] QRコード生成（店頭表示用）
- [ ] PDFエクスポート
- [ ] 多言語対応（英語など）

---

**制作**: Harmony Web Design
**更新日**: 2026年2月11日
