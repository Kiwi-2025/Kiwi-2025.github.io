---
title: SideThread —— DSH 插件
date: 2026-12-24 15:48:07
description: 给 DSH 加标签页的插件，每个对话一个标签页，输入草稿分开保存，历史会话可以搜索。
tags:
  - TypeScript
  - 插件
  - DSH
  - 项目记录
repo: https://github.com/Kiwi-2025/dsh-sidethread
draft: false
---

## 这是什么

DSH 里所有对话挤在同一列里，来回切几个线程就得上下翻。SideThread 把它们变成浏览器式的标签页——**每个对话一个标签页**。

DSH（DeepSeek Harness）是跑在本地的工具，Node.js 22.13+ / npm 10+，所以这个插件也是纯本地的一层 UI 增强，不碰后端。

## 装上之后能做什么

- **标签页**：每个对话一个标签页，可以改名、搜索、排序、切换。
- **草稿分离**：每个标签页单独存输入框草稿，切走再切回来不会丢。
- **历史会话搜索**：在面板里搜过往会话，不只搜当前这个。
- **面板宽度可调**，可以设一个简短的会话名，配一组快捷键。
- v0.3.0 起改进了搜索（40 多条用例），Web profile 下 Electron 对话框走 DSH host。

## 怎么装

推荐用 DSH CLI 装：

```sh
dsh plugin --profile desktop add dsh-sidethread
```

也可以直接从 GitHub Release 装：

```sh
npm install https://github.com/Kiwi-2025/dsh-sidethread/releases/download/v0.3.0/dsh-sidethread-0.3.0.tgz
```

从 [Releases](https://github.com/Kiwi-2025/dsh-sidethread/releases/latest) 下载 `.tgz` 也可以，注意 DSH 的**版本要对得上**——插件会在自己的 `manifest.json` 里声明兼容的 DSH 版本，装之前确认一下。

## 0.1.0 能跑通什么

最早那一版是给自己用的：目的是看看在 DSH 的插件模型里，一套独立的会话级 UI 状态能存到哪儿、能不能跨重启活着、以及 DSH 的 CLI 和它自己的前端之间到底谁负责渲染。这些结论都写进 README 了，后来的版本基本是在这个框架上补细节。
