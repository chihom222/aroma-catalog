# GitHub Pagesへのデプロイ手順

## 1. Gitリポジトリの初期化

```bash
cd ~/mothership-lab/aroma-catalog
git init
git add .
git commit -m "Initial commit: Aroma Encyclopedia"
```

## 2. GitHubにリポジトリを作成

1. https://github.com/new にアクセス
2. Repository name: `aroma-catalog` (またはお好きな名前)
3. Public を選択
4. **「Initialize this repository with a README」にチェックを入れない**
5. 「Create repository」をクリック

## 3. リモートリポジトリを追加してプッシュ

GitHubに表示される「…or push an existing repository from the command line」のコマンドをコピーして実行：

```bash
git remote add origin https://github.com/YOUR_USERNAME/aroma-catalog.git
git branch -M main
git push -u origin main
```

## 4. GitHub Pagesを有効化

1. GitHubのリポジトリページで「Settings」タブをクリック
2. 左メニューから「Pages」を選択
3. Source: 「Deploy from a branch」を選択
4. Branch: 「main」を選択、フォルダは「/ (root)」を選択
5. 「Save」をクリック

## 5. 公開URLを確認

数分後、以下のようなURLで公開されます：

```
https://YOUR_USERNAME.github.io/aroma-catalog/
```

---

## 注意事項

- Web UIからのアップロードは使用しないでください（ファイルサイズ制限があります）
- 必ずコマンドラインからpushしてください
- 画像は43MBありますが、GitHubのリポジトリサイズ制限（1GB）内なので問題ありません
