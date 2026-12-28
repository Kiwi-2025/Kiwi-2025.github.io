---
title: RCWA 交叉验证
date: 2026-12-21 17:47:16
description: 把 meent、grcwa、torcwa、SPECTRA-RCWA 放在一起，对照 Ansys Lumerical 做一套可复现的 RCWA 基准测试。
tags:
  - Optics
  - RCWA
  - 数值仿真
  - Python
repo: https://github.com/Kiwi-2025/rcwa-cross-validation
featured: true
draft: false
---

## 这是什么

开源的 RCWA 求解器到底能不能复现 Lumerical 的结果？当某一级衍射刚好被「关闭」（Rayleigh 反常）时又会发生什么？

这个仓库把四个开源求解器——[meent](https://github.com/kc-ml2/meent)、[grcwa](https://github.com/weiliangjinca/grcwa)、[torcwa](https://github.com/kch3782/torcwa)、[SPECTRA-RCWA](https://github.com/hyoseokp/SPECTRA-RCWA)——和 Ansys Lumerical 放在同一批结构上跑对照，覆盖平面薄膜、一维光栅和二维阵列三类算例。所有数字都留在仓库里，可以自己复现、也可以自己反驳。

> 如果你手上有仓库里没覆盖的算例，欢迎开 issue 或 PR。任何建议都很受欢迎。

## 覆盖范围

| 章节 | 看什么 |
| --- | --- |
| 计算算例 | 选一个结构，确认扫描范围，打开对应 notebook |
| 远场结果 | 80 组激励下的 320 对「求解器—参考」组合，全部通过已发表的功率与复场校验 |
| Rayleigh 观察 | 12 个周期结构上跟踪 44 组截止行为；352 点 CPU 扫描含 meent、grcwa 与 Lumerical，两个 GPU 槽位待补 |
| 收敛分析 | 验收判据，以及对阶数、网格、切片、材料处理的五项定向检查 |

## 从一个算例看起

B02 是一块高对比度光栅，最适合说明「远场通过」和「截止点异常」回答的不是同一个问题。原始的远场数据点在文档记录的数值模式下全部通过；但在 525 nm 附近的截止点，p 偏振反射率对傅里叶阶数变得非常敏感——而这个截止点本身落在原定的波长范围之外。

仓库里打包了 864 张图和一个 viewer HTML，在本地打开就能切换算例、采样点和偏振，直接比较绝对差值；空的位置表示还没算。

## 复现与数据

- `BENCHMARK_REPORT.md`：完整报告，按计算算例 / 远场结果 / Rayleigh 观察 / 收敛分析四章组织。
- `results/`：数值记录、绘图和独立的近场证据。
- `TECHNICAL_APPENDIX.md`：软件版本、成对比较方式和求解器设置。
- `docs/reproduction.md`：本地运行、notebook 与报告生成；`docs/conventions.md` 和 `docs/rayleigh.md` 约定测的到底是什么量。

要提算例的话，把几何、材料模型、激励范围和观测量写清楚就够了。

## 另外

原理部分我单独写过一篇 [RCWA 笔记](/blog/rcwa/)，从麦克斯韦方程组推到一维光栅的 TE 情形；衍射级次、角度和强度的工程计算在[光栅笔记](/blog/grating/)里。这个仓库是那套推导的数值对照。

本仓库的基准材料（报告、算例模型、图、数据和复现代码）用 MIT 协议发布，第三方软件和素材各自保留原协议。
