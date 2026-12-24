# 音乐贺卡（Los 12 Meses） — YYC3-Tarjeta-Musical

![YYC³ Family Banner](public/yyc3-family.png)

![YYC³ Music Banner](public/yyc3-dong-music.png)

> **_YYC³_**（YanYuCloudCube™ · 注册商标）
> _言启象限 | 语枢未来_
> **_Words Initiate Quadrants, Language Serves as Core for Future_**
> _万象归元于云枢 | 深栈智启新纪元_
> **_All things converge in cloud pivot; Deep stacks ignite a new era of intelligence_**

**中文** | [English](#english)

[![CI](https://github.com/YYC-Cube/YYC3-Tarjeta-Musical/actions/workflows/ci.yml/badge.svg)](https://github.com/YYC-Cube/YYC3-Tarjeta-Musical/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Version](https://img.shields.io/badge/version-1.0.0-green.svg)](package.json)
[![React](https://img.shields.io/badge/React-19-61dafb?logo=react&logoColor=white)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-8-646cff?logo=vite&logoColor=white)](https://vite.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178c6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Tested with Vitest](https://img.shields.io/badge/tested_with-Vitest_5-729b1b?logo=vitest&logoColor=white)](tests/smoke.test.ts)
[![Contributing](https://img.shields.io/badge/contributions-welcome-orange)](CONTRIBUTING.md)
[![Code of Conduct](https://img.shields.io/badge/code_of_conduct-required-red)](CODE_OF_CONDUCT.md)
[![Security Policy](https://img.shields.io/badge/security-policy-blueviolet)](SECURITY.md)
[![Coverage](https://img.shields.io/badge/coverage-57%25-yellow)](./vitest.config.ts) <!-- yyc3:coverage-badge -->

西班牙语互动音乐贺卡「Los 12 meses del año」：12 个月份角色、WebAudio 本地合成旋律、内置语音朗读（voz-meses.mp3）、烟花与派对视觉。纯 SVG/代码绘制，基于 React 19 + Vite 8 + Tailwind CSS 4。Developed by **YYC³ Team** · YYC³ (YanYuCloudCube™).

## 🌍 设计语言 · Design Language

**双语全局全维度覆盖 / Bilingual global coverage in all dimensions**

- 当前语种 / Current language：**中文 / Chinese**（默认显示 / default display）
- 副语种 / Secondary language：English
- 可安装 YYC³ 自研语言包 / Installable YYC³ self-developed i18n package：

```bash
npm i @yyc3/i18n-core
```

> @yyc3/i18n-core 是 YYC³（YanYuCloudCube）智能应用链中的国际化基础设施层，为整个生态提供多语言、AI翻译、MCP协议集成能力。它不仅是一个独立的 i18n 框架，更是 YYC³ 生态「五高五标五化五维」核心理念在国际化领域的具体落地。
>
> @yyc3/i18n-core is the i18n infrastructure layer of the YYC³ (YanYuCloudCube) intelligent application chain, providing multilingual support, AI translation and MCP protocol integration. It is not only an independent i18n framework, but also a concrete implementation of the YYC³ "Five-High, Five-Standard, Five-Transformation, Five-Dimension" core philosophy in the internationalization domain.

## 特性

- **12 个月份角色**（`src/App.tsx`，400 行）：`months` 数据驱动，`MonthSymbol`/`MonthPortrait` 纯 SVG 角色绘制。
- **WebAudio 旋律合成**（`tone()` 函数 + `AudioContext`）：oscillator 本地合成月份歌旋律，无外部音频服务。
- **语音朗读**：内置 `src/voz-meses.mp3`，`HTMLAudioElement` 播放/暂停控制。
- **派对视觉**：`Firework` SVG 烟花、`PartyBackdrop` 星光背景、`Face` 角色表情，全部代码绘制。
- **无依赖重库**：仅 React 19 + Tailwind，零第三方 UI 组件。

## 快速开始

```bash
pnpm install
pnpm run dev
pnpm exec tsc --noEmit
pnpm run test
pnpm run build
```

## 架构

```mermaid
flowchart LR
    A["index.html → src/main.tsx 入口"] --> B["App 卡片状态机"]
    B --> C["months 数据 → MonthPortrait 角色"]
    B --> D["WebAudio tone() 旋律合成"]
    B --> E["voz-meses.mp3 语音播放"]
    B --> F["Firework / PartyBackdrop SVG 视觉"]
```

| 模块 | 职责 |
| --- | --- |
| `index.html` | 挂载点（`#root`） |
| `src/main.tsx` | React 应用入口 |
| `src/App.tsx` | 全部 UI 与音频逻辑（单文件 400 行） |
| `src/voz-meses.mp3` | 内置西语月份语音 |
| `tests/smoke.test.ts` | 基线冒烟测试（挂载点与包名校验） |

## 安全与隐私

- 纯浏览器本地贺卡：无账号、无上传、无追踪与遥测。
- 旋律由 WebAudio 本地合成，语音音频随仓库分发，无网络请求。

## 文档

<!-- yyc3:dev-docs -->
> 📘 开发者文档：[目录索引](./docs/yyc3-tarjeta-musical/README.md) · [架构说明](./docs/yyc3-tarjeta-musical/yyc3-tarjeta-musical-架构说明.md) · [快速开始与构建测试](./docs/yyc3-tarjeta-musical/yyc3-tarjeta-musical-快速开始-构建测试.md) · [发布运维与 FAQ](./docs/yyc3-tarjeta-musical/yyc3-tarjeta-musical-发布运维-FAQ.md) · [文档总索引](./docs/README.md)


| 文档 | 说明 |
| --- | --- |
| [CONTRIBUTING.md](CONTRIBUTING.md) | 贡献指南 |
| [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) | 社区行为准则 |
| [SECURITY.md](SECURITY.md) | 安全政策 |
| [docs/logs](docs/logs) | 会话日志 |

## 许可证

MIT — 见 [LICENSE](LICENSE)。

---

## English

An interactive Spanish musical card "Los 12 meses del año": 12 month characters, a locally synthesized WebAudio melody, bundled voice narration (voz-meses.mp3), fireworks and party visuals. Entirely SVG/code-drawn, built with React 19, Vite 8 and Tailwind CSS 4. Developed by **YYC³ Team** · YYC³ (YanYuCloudCube™).

### Features

- **12 month characters** (`src/App.tsx`, 400 lines): driven by the `months` data, with `MonthSymbol`/`MonthPortrait` pure-SVG character drawing.
- **WebAudio melody synthesis** (`tone()` + `AudioContext`): the month song is synthesized locally with oscillators — no external audio services.
- **Voice narration**: bundled `src/voz-meses.mp3` played through `HTMLAudioElement` with play/pause control.
- **Party visuals**: `Firework` SVG fireworks, `PartyBackdrop` starry backdrop and `Face` expressions, all code-drawn.
- **No heavy dependencies**: React 19 + Tailwind only, zero third-party UI kits.

### Quick Start

```bash
pnpm install
pnpm run dev
pnpm exec tsc --noEmit
pnpm run test
pnpm run build
```

### Architecture

```mermaid
flowchart LR
    A["index.html → src/main.tsx entry"] --> B["App card state machine"]
    B --> C["months data → MonthPortrait"]
    B --> D["WebAudio tone() synthesis"]
    B --> E["voz-meses.mp3 narration"]
    B --> F["Firework / PartyBackdrop SVG"]
```

### Security / Privacy

- Pure browser-local card: no accounts, no uploads, no tracking or telemetry.
- The melody is synthesized locally via WebAudio and the voice audio ships with the repo — no network requests.

### License

MIT — see [LICENSE](LICENSE).

---

<p align="center">
  <b>YYC³</b>（YanYuCloudCube™ · 注册商标）<br>
  言启象限 | 语枢未来<br>
  <i>Words Initiate Quadrants, Language Serves as Core for Future</i><br>
  万象归元于云枢 | 深栈智启新纪元<br>
  <i>All things converge in cloud pivot; Deep stacks ignite a new era of intelligence</i><br>
  <sub>© 2026 YanYuCloudCube™（YYC³）· <a href="mailto:admin@0379.email">admin@0379.email</a></sub>
</p>
