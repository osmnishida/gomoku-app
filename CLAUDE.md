# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # Start development server (http://localhost:3000)
npm run build    # Production build + type generation
npm run start    # Start production server
npm run lint     # Run ESLint
npx tsc --noEmit # Type-check without building
```

## Architecture

This is a **Next.js 16 App Router** project with TypeScript and Tailwind CSS v4.

### Key conventions

- **App Router only** — all routes live in `src/app/`. No Pages Router.
- **`@/*` alias** maps to `src/*` (configured in `tsconfig.json`).
- **Tailwind v4** — configured via `@import "tailwindcss"` in `globals.css` and `postcss.config.mjs`. No `tailwind.config.*` file; theme tokens are declared with `@theme inline` in CSS.
- **Fonts** — Geist Sans and Geist Mono loaded via `next/font/google` in `layout.tsx`, exposed as CSS variables `--font-geist-sans` / `--font-geist-mono`.

### Important: This is Next.js 16

Breaking changes from Next.js 13–15 may apply. Before adding or modifying framework-level code (routing, server actions, middleware, caching), check `node_modules/next/dist/docs/` for the authoritative API reference.

---

## 五目並べアプリ 要件定義

### 概要

モダンで先進的なUI/UXを持つブラウザ完結型の五目並べ（Gomoku）ゲーム。サーバーサイド処理なし、全ロジックはクライアントサイドで完結する。

### ゲームルール

- 盤面: 15×15マス
- 先手: 黒石、後手: 白石
- 交互に石を置き、縦・横・斜めいずれかに5つ連続して並べたプレイヤーの勝利
- 禁じ手なし（長連・三三・四四すべて有効）

### 機能要件

#### コアゲームプレイ
- [ ] 2人対戦モード（同一デバイス）
- [ ] 石を置いた瞬間に勝敗判定を実行
- [ ] 勝利時、5つ連続した石をハイライト表示
- [ ] 引き分け判定（全マス埋まった場合）
- [ ] ゲームリセット機能

#### 手番管理
- [ ] 現在の手番（黒/白）を常に表示
- [ ] 手数カウンター表示
- [ ] 直前の手番の石の位置をマーカーで示す

#### 履歴・巻き戻し
- [ ] 1手戻る（Undo）機能
- [ ] 全手順の履歴を保持し、任意の手番に巻き戻せる（タイムトラベル）

### UI/UX要件

#### ビジュアルデザイン
- ダークテーマをベースとした洗練されたデザイン
- 盤面は木目調または落ち着いたグラデーション背景
- 石の配置アニメーション（スケール＋フェードイン）
- 勝利時の演出（ウィニングラインのアニメーション、祝福メッセージ）
- ホバー時に次の石のプレビューを半透明で表示

#### レスポンシブ
- デスクトップ・タブレット・スマートフォンすべてで快適に操作できること
- タッチ操作対応（モバイルでのタップ精度を考慮したセルサイズ）

#### アクセシビリティ
- 石の色だけに依存せず、黒石・白石を視覚的に区別できるデザイン
- キーボードナビゲーション対応（矢印キーで盤面移動、Enterで石を置く）

### 技術要件

#### ファイル構成
```
src/
  app/
    page.tsx          # ゲームページ（メインエントリ）
    layout.tsx        # 既存レイアウト（タイトル変更のみ）
  components/
    Board.tsx         # 盤面コンポーネント
    Cell.tsx          # 各マスコンポーネント
    Stone.tsx         # 石コンポーネント
    GameStatus.tsx    # ステータス表示（手番・勝者・手数）
    Controls.tsx      # リセット・Undoボタン群
    MoveHistory.tsx   # 手順履歴パネル
  lib/
    gomoku.ts         # ゲームロジック（勝敗判定・盤面操作）純粋関数のみ
  hooks/
    useGomoku.ts      # ゲーム状態管理カスタムフック
```

#### 状態管理
- `useGomoku` カスタムフックに全ゲーム状態を集約（外部ライブラリ不使用）
- 状態は `history: Board[]` の配列で管理し、Undoはインデックスを戻すだけで実現
- ゲームロジック（`gomoku.ts`）は副作用なしの純粋関数のみで構成

#### アニメーション
- CSS Transitions / Tailwind のアニメーションユーティリティを優先使用
- 複雑な演出のみ `useEffect` + CSS カスタムプロパティで実装
