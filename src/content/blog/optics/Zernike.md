---
title: Zernike Polynomials and Aberrations
date: 2026-11-01 10:30:00
categories:
- Optics
tags:
- Optics
featured: false
description: 泽尔尼克多项式的定义与正交性、工程中的索引与归一化约定、Zemax 表示形式，以及像差分析与解析/数值计算方法。
---

## 为什么需要 Zernike 多项式

在衍射受限系统中，点源在出瞳处产生一个理想的球面波，收敛到几何像点。实际系统的波前会偏离这个参考球面，偏差就是波前像差

$$
W(\rho,\theta)=W_{\mathrm{actual}}-W_{\mathrm{reference}},
$$

通常用光程差（OPD）表示。把出瞳归一化为单位圆，$\rho\in[0,1]$ 是归一化半径，$\theta$ 从 $+x$ 轴逆时针量起，则广义瞳函数为

$$
\mathcal{P}(\rho,\theta)=P(\rho,\theta)\exp\left[j\frac{2\pi}{\lambda}W(\rho,\theta)\right],
$$

其中 $P$ 是光瞳的振幅透过率。像面 PSF 是 $\mathcal{P}$ 的傅里叶变换模平方，OTF 是 $\mathcal{P}$ 的自相关。因此，像差分析的核心问题就是：**如何在圆瞳上把 $W$ 分解成一组有物理意义、系数相互独立的基函数**。

一组好的基函数应当满足：

- 定义在圆形光瞳上，边界条件自然；
- 正交，系数不随其他项或截断阶数变化；
- 径向和角向可分离，便于解析计算；
- 是多项式，求导、积分和数值评估都简单；
- 低阶项与经典像差（离焦、像散、彗差、球差）一一对应；
- 系数有明确的 RMS 含义，便于做公差预算。

Zernike 多项式正好满足这些要求。它由 F. Zernike 在 1934 年提出，最初用于相衬显微镜，后来成为自适应光学、干涉计量、光刻物镜和眼科学中的标准像差描述工具。

> 本文统一使用：$n$ 为径向阶，$m$ 为角向频率，$|m|\le n$，$n-|m|$ 为偶数；$\rho$ 归一化到 $[0,1]$。所有系数都会注明是 waves、nm 还是 lens units。

## 定义与性质

### 径向多项式与角向函数

实值 Zernike 多项式定义为

$$
Z_n^m(\rho,\theta)=R_n^{|m|}(\rho)
\begin{cases}
\cos(m\theta), & m\ge 0,\\[2pt]
\sin(|m|\theta), & m<0,
\end{cases}
$$

其中径向多项式为

$$
R_n^{|m|}(\rho)=
\sum_{k=0}^{(n-|m|)/2}
\frac{(-1)^k(n-k)!}
{k!\left(\dfrac{n+|m|}{2}-k\right)!\left(\dfrac{n-|m|}{2}-k\right)!}
\,\rho^{\,n-2k}.
$$

几个直接性质：

- $R_n^{|m|}(1)=1$，所以经典 Zernike 在光瞳边缘的值由角向函数决定；
- $R_n^{|m|}$ 是 $n$ 次多项式，只含 $n-2k$ 次项，奇偶性与 $n$ 一致；
- $n-|m|$ 必须为偶数，否则 $R_n^{|m|}=0$；这保证多项式在圆盘上光滑、单值；
- $m$ 的符号只改变角向函数：$m>0$ 取 $\cos$，$m<0$ 取 $\sin$。

径向多项式也可以写成 Jacobi 多项式的形式：

$$
R_n^{|m|}(\rho)
=(-1)^{(n-|m|)/2}\rho^{|m|}
P_{(n-|m|)/2}^{(|m|,0)}(1-2\rho^2).
$$

这个形式在数值计算上比直接展开阶乘更稳定。高阶时通常用 Jacobi 三项递推，而不是显式求和。

复数形式为

$$
Z_n^m(\rho,\theta)=R_n^{|m|}(\rho)e^{jm\theta},
\qquad m=0,\pm1,\pm2,\dots
$$

实值的 $\cos/\sin$ 是复数形式中 $m$ 与 $-m$ 的线性组合。复数形式在旋转下最方便：

$$
Z_n^m(\rho,\theta-\alpha)=e^{-jm\alpha}Z_n^m(\rho,\theta),
$$

即旋转只给每个角向频率乘一个相位，不改变模长。这也是 Zernike 模式在自适应光学和模式分解中好用的原因之一。

### 低阶模式

下表给出 $n\le 4$ 的经典（未归一化）Zernike 多项式。工程上大部分像差分析只关心前十几项。

| $n$ | $m$ | 名称 | $Z_n^m$（经典） |
| --- | --- | --- | --- |
| 0 | 0 | piston | $1$ |
| 1 | 1 | 沿 $x$ 的倾斜 | $\rho\cos\theta$ |
| 1 | -1 | 沿 $y$ 的倾斜 | $\rho\sin\theta$ |
| 2 | 0 | 离焦 | $2\rho^2-1$ |
| 2 | 2 | $0^\circ$ 像散 | $\rho^2\cos 2\theta$ |
| 2 | -2 | $45^\circ$ 像散 | $\rho^2\sin 2\theta$ |
| 3 | 1 | $x$ 方向彗差 | $(3\rho^3-2\rho)\cos\theta$ |
| 3 | -1 | $y$ 方向彗差 | $(3\rho^3-2\rho)\sin\theta$ |
| 3 | 3 | $0^\circ$ 三叶草 | $\rho^3\cos 3\theta$ |
| 3 | -3 | $45^\circ$ 三叶草 | $\rho^3\sin 3\theta$ |
| 4 | 0 | 一阶球差 | $6\rho^4-6\rho^2+1$ |
| 4 | 2 | 二阶像散（$0^\circ$） | $(4\rho^4-3\rho^2)\cos 2\theta$ |
| 4 | -2 | 二阶像散（$45^\circ$） | $(4\rho^4-3\rho^2)\sin 2\theta$ |
| 4 | 4 | 四叶草（$0^\circ$） | $\rho^4\cos 4\theta$ |
| 4 | -4 | 四叶草（$45^\circ$） | $\rho^4\sin 4\theta$ |

注意“0° / 45°”只是描述角向函数的取向：$\cos 2\theta$ 的极值在 $0^\circ$ 和 $90^\circ$ 方向，$\sin 2\theta$ 的极值在 $\pm45^\circ$ 方向。

### 正交性与归一化

定义单位圆盘上的内积

$$
\langle f,g\rangle
=\int_0^{2\pi}\int_0^1 f(\rho,\theta)g(\rho,\theta)\,\rho\,d\rho\,d\theta.
$$

经典 Zernike 多项式满足

$$
\langle Z_n^m,Z_{n'}^{m'}\rangle
=\frac{\pi(1+\delta_{m0})}{2(n+1)}
\,\delta_{nn'}\,\delta_{mm'}.
$$

也就是说，不同 $(n,m)$ 的模式严格正交；同一模式内，$\cos$ 与 $\sin$ 也正交。

工程上更常用**单位 RMS 归一化**：

$$
\tilde Z_n^m(\rho,\theta)
=\sqrt{\frac{2(n+1)}{1+\delta_{m0}}}\,Z_n^m(\rho,\theta),
\qquad
\frac{1}{\pi}\langle \tilde Z_n^m,\tilde Z_n^m\rangle=1.
$$

采用这组基时，展开系数 $a_n^m$ 的绝对值就是该模式对波前 RMS 的贡献：

$$
W(\rho,\theta)=\sum_{n,m}a_n^m\tilde Z_n^m(\rho,\theta),
\qquad
a_n^m=\frac{1}{\pi}\langle W,\tilde Z_n^m\rangle.
$$

对于经典（未归一化）基，系数则是

$$
a_n^m=\frac{\langle W,Z_n^m\rangle}{\langle Z_n^m,Z_n^m\rangle}.
$$

去掉 piston（常数项）后，总 RMS 满足 Parseval 关系：

$$
\sigma^2
=\frac{1}{\pi}\int_0^{2\pi}\int_0^1
\left(W-\bar W\right)^2\rho\,d\rho\,d\theta
=\sum_{\text{非 piston}}|a_n^m|^2
$$

（单位 RMS 基）。这是 Zernike 展开在工程上最有用的性质之一：总 RMS 不需要重建波前，直接由系数平方和得到。

PV（峰谷值）是 $\max W-\min W$，与 RMS 没有固定比例；同样的 RMS，PV 可能差很多。工程上更常用 RMS，因为它与 Strehl、MTF 和公差预算直接相关。小像差下 Strehl 近似为

$$
S\approx\exp\left[-\left(\frac{2\pi\sigma}{\lambda}\right)^2\right],
$$

其中 $\sigma$ 是 RMS 波前误差，单位与 $\lambda$ 相同。Maréchal 判据 $\sigma\le\lambda/14$ 对应 $S\gtrsim0.8$，常被当作“衍射受限”的工程门槛。

### 主要性质

- **完备性**：单位圆盘上平方可积的波前都可以用 Zernike 级数展开，且在 $L^2$ 意义下收敛。
- **旋转性**：$e^{jm\theta}$ 在旋转下只乘 $e^{jm\alpha}$；实值 $\cos/\sin$ 成对旋转。
- **奇偶性**：$\cos$ 项关于 $x$ 轴对称，$\sin$ 项关于 $x$ 轴反对称；$n-|m|$ 为偶数保证多项式光滑。
- **piston**：常数项，不影响成像，通常直接去掉；倾斜项对应像点平移，常在“去倾斜”后分析。
- **局限性**：在环形、矩形、分割光瞳上，圆 Zernike 不再正交；高阶 Zernike 的梯度增长很快，自由曲面设计常用 Forbes Q 等替代基。

## 为什么需要正交性

这一节是理解 Zernike 的关键。正交性不只是数学上的“漂亮”，它直接决定了系数能不能单独解释、公差能不能独立合成、像差能不能“平衡”。

### 1. 系数解耦，拟合不需要解耦合方程

在连续圆瞳上，利用正交性可以直接投影：

$$
a_j=\frac{\langle W,Z_j\rangle}{\langle Z_j,Z_j\rangle}.
$$

每个系数只依赖 $W$ 和对应的基函数，不依赖其他系数。数值上不需要构造并求逆一个 $N\times N$ 的正规矩阵；即使采样后正交性只是近似成立，正规矩阵也接近对角，条件数远好于单项式基。

### 2. 截断稳定：加高阶项不改变低阶系数

对正交基，增加更高阶的模式不会改变已经得到的低阶系数。这一点在工程上非常重要：不同设计版本、不同拟合项数、不同软件导出的系数可以直接比较。

用单项式基做一个反例。设 $W=\rho^4$，只用 $\{1,\rho^2\}$ 做最小二乘：

$$
\min_{a_0,a_1}\int_0^{2\pi}\int_0^1
\left(\rho^4-a_0-a_1\rho^2\right)^2\rho\,d\rho\,d\theta,
$$

得到

$$
a_0=-\frac16,\qquad a_1=1.
$$

如果基里再加入 $\rho^4$，精确展开变成 $a_0=0,\ a_1=0,\ a_2=1$。也就是说，$\rho^2$ 的系数从 $1$ 变成了 $0$，完全取决于你截断到哪里。用 Zernike 基就不会出现这种串扰：低阶系数只由波前在对应模式上的投影决定。

### 3. RMS 与公差预算可以直接合成

单位 RMS 基下，总 RMS 是各项系数平方和：

$$
\sigma^2=\sum a_j^2.
$$

如果两项像差来自独立的公差源，总 RMS 就按 RSS 合成：

$$
\sigma_{\mathrm{total}}
=\sqrt{\sigma_1^2+\sigma_2^2+\cdots}.
$$

因此可以给每个 Zernike 模式单独分配公差，再合成总预算。例如

$$
W=0.05\tilde Z_2^0+0.02\tilde Z_4^0
\quad(\text{单位：waves}),
$$

则

$$
\sigma=\sqrt{0.05^2+0.02^2}=0.0539\ \lambda,
\qquad
S\approx\exp[-(2\pi\times0.0539)^2]\approx0.89.
$$

如果用 PV 或单项式系数，这个合成关系就不成立。

### 4. 像差平衡：Zernike 模式本身已经是“平衡”的

经典 Seidel 球差是 $\rho^4$。把它写成经典 Zernike：

$$
\rho^4
=\frac13 Z_0^0+\frac12 Z_2^0+\frac16 Z_4^0,
$$

其中 $Z_0^0=1$ 是 piston，$Z_2^0=2\rho^2-1$ 是离焦，$Z_4^0=6\rho^4-6\rho^2+1$ 是一阶球差。也就是说，**Seidel 球差里天然混有离焦和 piston**；而 Zernike 球差 $Z_4^0$ 已经把最佳离焦包含进去了，是“平衡球差”。

因为 $Z_4^0$ 与 $Z_2^0$ 正交，对纯 $Z_4^0$ 波前，最佳离焦系数就是 $0$；再额外加离焦只会增大 RMS。这就是“像差平衡”的数学含义：在给定高阶像差下，低阶补偿项的最优值可以由正交投影唯一确定。

同样，经典 Seidel 彗差 $\rho^3\cos\theta$ 可写成

$$
\rho^3\cos\theta
=\frac23 Z_1^1+\frac13 Z_3^1,
$$

其中 $Z_1^1=\rho\cos\theta$ 是倾斜，$Z_3^1=(3\rho^3-2\rho)\cos\theta$ 是平衡彗差。Zernike 彗差已经包含了最佳倾斜（像点平移）。

### 5. 去模式不扰动其他模式

如果测量得到一个波前，想“去掉离焦”或“去掉倾斜”，在正交基下只需把对应系数置零，其他系数不变。对非正交基，去掉一项会改变所有系数，必须重新拟合。这是装调、主动光学和自适应光学中按模式闭环的基础。

## 与 Seidel 像差的对应

Seidel 像差是三阶单项式近似；Zernike 是圆瞳上的正交展开。两者不是一一对应，但低阶项有明确的换算关系。下表使用经典（未归一化）Zernike，系数均为经典系数；若换为单位 RMS，需要乘对应的归一化因子。

| Seidel 项 | 低阶表达式 | 经典 Zernike 分解 | 说明 |
| --- | --- | --- | --- |
| 离焦 | $A_d\rho^2$ | $\dfrac{A_d}{2}Z_0^0+\dfrac{A_d}{2}Z_2^0$ | 含 piston，通常去掉 |
| 像散 | $A_a\rho^2\cos^2\theta$ | $\dfrac{A_a}{4}Z_0^0+\dfrac{A_a}{4}Z_2^0+\dfrac{A_a}{2}Z_2^2$ | 含离焦；$Z_2^2$ 是平衡像散 |
| 彗差 | $A_c\rho^3\cos\theta$ | $\dfrac{2A_c}{3}Z_1^1+\dfrac{A_c}{3}Z_3^1$ | 含倾斜，$Z_3^1$ 是平衡彗差 |
| 球差 | $A_s\rho^4$ | $\dfrac{A_s}{3}Z_0^0+\dfrac{A_s}{2}Z_2^0+\dfrac{A_s}{6}Z_4^0$ | 含离焦和 piston，$Z_4^0$ 是平衡球差 |
| 场曲 | 随视场变化的离焦 | 不是单一瞳面模式 | 每一视场单独分解 |
| 畸变 | 像点位置误差 | 随视场变化的倾斜 | 不是瞳面波前模式 |

这张表解释了一个常见困惑：为什么 Zernike 球差和 Seidel 球差的系数不能直接比较。Seidel 的 $A_s$ 是 $\rho^4$ 的幅度，而 Zernike 的 $Z_4^0$ 已经把离焦扣掉了；两者相差一个低阶组合。

## 工程中的几种 Zernike 表示

### 先区分四件事

同一个物理波前，在不同软件/文献中可能有不同的 Zernike 系数。差异通常来自以下四点，必须同时确认：

1. **索引/排序**：OSA/ANSI、Noll、Fringe（University of Arizona）、Code V Standard 等；
2. **归一化**：经典 $R(1)=1$、单位 RMS、Fringe 未归一化；
3. **实值还是复数**：$\cos/\sin$ 还是 $e^{jm\theta}$；
4. **定义域**：圆瞳、环形光瞳、矩形光瞳、自由曲面。

只写“Z4”或“Z5”而不说明约定，是没有意义的。

### 索引约定

| 约定 | 起始索引 | 索引公式 | 常见用途 |
| --- | --- | --- | --- |
| OSA/ANSI | $j=0$ | $j=\dfrac{n(n+2)+m}{2}$ | 学术标准，按 $n$ 分层 |
| Noll | $j=1$ | $j=\dfrac{n(n+1)}{2}+|m|+c$ | Zemax Standard；自适应光学 |
| Fringe / Arizona | $j=1$ | $j=\left(1+\dfrac{n+|m|}{2}\right)^2-2|m|+\left\lfloor\dfrac{1-\operatorname{sgn}(m)}{2}\right\rfloor$ | 干涉仪、Zemax Fringe，常用 37 项 |

Noll 的 $c$ 取值为：

$$
c=
\begin{cases}
0, & (m>0\ \text{且}\ n\bmod4\in\{0,1\}),\\
0, & (m<0\ \text{且}\ n\bmod4\in\{2,3\}),\\
1, & \text{其他情况}.
\end{cases}
$$

$m=0$ 时 $c=1$。Fringe 公式对前 36 项成立；第 37 项是特殊的 $(12,0)$ 球差项。

### 前 15 项对照表

下表按 Noll 顺序排列。注意同一个物理模式在三种约定下的编号完全不同。

| Noll $j$ | OSA $j$ | Fringe $j$ | $(n,m)$ | 名称 | 经典 $Z_n^m$ |
| --- | --- | --- | --- | --- | --- |
| 1 | 0 | 1 | (0,0) | piston | $1$ |
| 2 | 2 | 2 | (1,1) | $x$ 倾斜 | $\rho\cos\theta$ |
| 3 | 1 | 3 | (1,-1) | $y$ 倾斜 | $\rho\sin\theta$ |
| 4 | 4 | 4 | (2,0) | 离焦 | $2\rho^2-1$ |
| 5 | 3 | 6 | (2,-2) | $45^\circ$ 像散 | $\rho^2\sin2\theta$ |
| 6 | 5 | 5 | (2,2) | $0^\circ$ 像散 | $\rho^2\cos2\theta$ |
| 7 | 7 | 8 | (3,-1) | $y$ 彗差 | $(3\rho^3-2\rho)\sin\theta$ |
| 8 | 8 | 7 | (3,1) | $x$ 彗差 | $(3\rho^3-2\rho)\cos\theta$ |
| 9 | 6 | 11 | (3,-3) | $45^\circ$ 三叶草 | $\rho^3\sin3\theta$ |
| 10 | 9 | 10 | (3,3) | $0^\circ$ 三叶草 | $\rho^3\cos3\theta$ |
| 11 | 12 | 9 | (4,0) | 一阶球差 | $6\rho^4-6\rho^2+1$ |
| 12 | 13 | 12 | (4,2) | 二阶像散（$0^\circ$） | $(4\rho^4-3\rho^2)\cos2\theta$ |
| 13 | 11 | 13 | (4,-2) | 二阶像散（$45^\circ$） | $(4\rho^4-3\rho^2)\sin2\theta$ |
| 14 | 14 | 17 | (4,4) | 四叶草（$0^\circ$） | $\rho^4\cos4\theta$ |
| 15 | 10 | 18 | (4,-4) | 四叶草（$45^\circ$） | $\rho^4\sin4\theta$ |

两个最常见的坑：

- **球差**：Noll 的 $Z_{11}$ 是 $(4,0)$，而 Fringe 的 $Z_9$ 才是 $(4,0)$；OSA 则是 $j=12$。看到“$Z_9$ 球差”时，先确认是 Fringe。
- **Fringe 的编号跳跃**：Fringe 的 $Z_{14},Z_{15},Z_{16}$ 分别是 $(5,1),(5,-1),(6,0)$，所以 $(4,4)$ 是 $Z_{17}$，不是 $Z_{14}$。不要以为 Fringe 前 15 项刚好覆盖到 $n=4$。

### 归一化与系数含义

| 形式 | 归一化 | 系数含义 | 典型来源 |
| --- | --- | --- | --- |
| 经典/未归一化 | $R_n^{|m|}(1)=1$ | 多项式幅度，不是 RMS | 教科书、部分干涉仪 |
| 单位 RMS | $N=\sqrt{\dfrac{2(n+1)}{1+\delta_{m0}}}$ | 系数绝对值 = 该模式 RMS | Zemax Standard、Noll |
| Fringe | 未归一化，按 Arizona 多项式 | 系数不是 RMS，需换算 | Zygo、Zemax Fringe |

经典系数 $a^{\mathrm{class}}$ 与单位 RMS 系数 $a^{\mathrm{RMS}}$ 描述同一个波前：

$$
a^{\mathrm{RMS}}
=a^{\mathrm{class}}\sqrt{\frac{1+\delta_{m0}}{2(n+1)}}.
$$

因为 $\tilde Z=N Z$，而 $a^{\mathrm{class}}Z=a^{\mathrm{RMS}}\tilde Z$。

工程上还要注意单位：Zernike 系数可以是 waves、nm、μm 或 lens units。1 wave 对应的长度是工作波长；同一个系数在 633 nm 和 1064 nm 下代表的物理长度不同。跨软件比较时，先把单位统一到 nm 或 waves。

### 实值与复数

- 实值形式（$\cos/\sin$）是光学设计和干涉计量的通用语言，系数是实数，物理意义直观。
- 复数形式（$e^{jm\theta}$）在旋转、角向频谱和自适应光学中更方便；一个复数系数同时包含 $\cos$ 和 $\sin$ 两个实模式。
- 两种形式的系数不是简单相等：是否对 $e^{jm\theta}$ 引入 $1/\sqrt2$ 因子、如何定义实数基，都会改变换算关系；跨库转换时按各自的归一化定义核对。

### 环形 Zernike

中心遮拦系统（卡塞格林、同轴三反、部分干涉仪）的光瞳是环域 $\varepsilon\le\rho\le1$，其中 $\varepsilon$ 是遮拦比。圆 Zernike 在环域上**不再正交**，直接拟合会出现模式串扰，系数也不再是独立的 RMS 贡献。

环形 Zernike 用一组在环域上正交的径向多项式：

$$
\int_\varepsilon^1 R_n^{|m|}(\rho;\varepsilon)R_{n'}^{|m|}(\rho;\varepsilon)\,\rho\,d\rho=0
\quad(n\ne n').
$$

其归一化因子与 $\varepsilon$ 有关，$\varepsilon=0$ 时退化为圆 Zernike。工程上有两种做法：

1. 使用现成的环形 Zernike（Zemax 的 `Zernike Annular Phase`、`Annular Zernike Sag`、`Zernike Annular Coefficients`，参数 `Obscuration`）；
2. 对圆 Zernike 在环域上做 Gram-Schmidt 正交化，得到数值正交基；适合任意遮拦、非圆光瞳或实测掩膜。

### Zemax 中的具体形式

OpticStudio 把 Zernike 分成“面型”和“分析”两类。面型直接改变几何或相位，分析窗口则对波前 OPD 做拟合。

**面型：**

| 类型 | 作用 | 系数单位 | 排序/归一化 | 关键参数 |
| --- | --- | --- | --- | --- |
| Zernike Standard Sag | 面形矢高 | lens units | Standard/Noll，单位 RMS | Norm Radius、Extrapolate、Decenter X/Y |
| Zernike Fringe Sag | 面形矢高 | lens units | Fringe 1–37，未归一化 | Norm Radius、Extrapolate、Decenter X/Y |
| Zernike Standard Phase | 相位/波前 | waves | Standard/Noll，单位 RMS | Norm Radius、Diffract Order、Extrapolate |
| Zernike Fringe Phase | 相位/波前 | waves | Fringe 1–37，未归一化 | Norm Radius、Diffract Order |
| Zernike Annular Phase | 环形相位 | waves | Annular Zernike | Obscuration、Norm Radius、Diffract Order |
| Annular Zernike Sag | 环形面形 | lens units | Annular Zernike | Obscuration、Norm Radius |

**分析窗口：**

| 类型 | 作用 | 系数单位 | 排序/归一化 | 关键设置 |
| --- | --- | --- | --- | --- |
| Zernike Standard Coefficients | 拟合波前 OPD | waves | Standard/Noll，单位 RMS | Sampling、Terms、Field、Wavelength |
| Zernike Fringe Coefficients | 拟合波前 OPD | waves | Fringe 1–37，未归一化 | Sampling、Terms、Field、Wavelength |
| Zernike Annular Coefficients | 拟合环形光瞳 OPD | waves | Annular Zernike | Obscuration、Sampling、Terms、Field |

使用时的几个要点：

- **`Standard` 与 `Fringe` 不是同一种东西**：排序、归一化、系数量纲都不同。同一个波前在两组基下的系数不能直接比较，必须重建波前后重新拟合。
- **`Norm Radius`**：定义 $\rho=r/R_{\mathrm{norm}}$。它必须与拟合时使用的光瞳半径一致；改了这个值，所有系数都会变。
- **“单位 RMS”指多项式归一化**：Sag 面型的系数仍是 lens units，Phase/分析系数才是 waves；不要因为看到“RMS”就以为系数是 waves。
- **`Extrapolate`**：控制 `Norm Radius` 之外的表面如何延拓。光学设计里通常让光瞳落在归一化半径内，避免外推区影响追迹。
- **`Diffract Order`**：相位面型的衍射级次，只在相位型 Zernike 面型中使用。
- **`Obscuration`**：环形 Zernike 的遮拦比，必须与系统实际中心遮拦一致。
- **Sag 与波前的换算**：反射面在正入射下 $\Delta\mathrm{OPD}\approx2s$；折射面 $\Delta\mathrm{OPD}\approx(n-1)s$（空气中）。斜入射时还要乘角度因子：

  $$
  \Delta\mathrm{OPD}_{\mathrm{refl}}=2n s\cos\theta_i,
  \qquad
  \Delta\mathrm{OPD}_{\mathrm{refr}}
  =(n_2\cos\theta_2-n_1\cos\theta_1)s.
  $$

  相位面型直接以 waves 给出相位，不需要做这个几何换算。

### 数据交换的坑

从 Zemax、Zygo、Code V 或自研代码之间交换 Zernike 系数时，最容易出错的是：

- **归一化半径**：同一个面形，$R_{\mathrm{norm}}$ 不同，系数差一个比例；
- **排序**：Noll、Fringe、OSA 的编号不同，尤其球差和 $m\ne0$ 的项；
- **归一化**：经典、单位 RMS、Fringe 的系数含义不同；
- **单位**：waves、nm、lens units；
- **波长**：相位系数必须绑定工作波长；
- **符号与角度起点**：$\theta$ 从 $x$ 还是 $y$ 轴量起、顺时针还是逆时针；
- **piston/tilt 是否已去除**：干涉仪和设计软件常默认去掉 piston/tilt。

最稳妥的验证方法：**用对方的系数重建一个波前，再投影到自己的基上**，比较重建误差；不要只做编号重排。

## 用 Zernike 描述和分析像差

### 从系数到像质指标

给定一组 Zernike 系数，可以直接得到：

- **RMS**：单位 RMS 基下 $\sigma=\sqrt{\sum a_j^2}$（去 piston）；
- **PV**：重建波前后取 $\max-\min$；
- **Strehl**：小像差下用 $S\approx\exp[-(2\pi\sigma/\lambda)^2]$；
- **PSF/MTF**：用 $P\exp[j2\pi W/\lambda]$ 做 FFT，得到 PSF，再算 MTF。

例如 $\sigma=0.05\lambda$ 时 $S\approx0.91$；$\sigma=\lambda/14\approx0.071\lambda$ 时 $S\approx0.82$。当像差较大时，指数近似不再可靠，应直接计算 PSF。

### 像差平衡与最佳焦点

Zernike 模式本身是平衡像差，这给“最佳焦点”“最佳像点”提供了明确判据：

- **球差**：纯 $Z_4^0$ 的最佳离焦系数为 $0$；Seidel 球差 $\rho^4$ 的最佳焦点则对应把 $Z_2^0$ 分量去掉。
- **彗差**：纯 $Z_3^1$ 的最佳倾斜系数为 $0$；Seidel 彗差的最佳像点对应把 $Z_1^1$ 分量去掉。
- **像散**：$Z_2^{\pm2}$ 的最佳焦点位于弧矢/子午焦点之间；离焦项 $Z_2^0$ 描述残余的场曲/离焦。
- **场曲**：不是单一瞳面模式，而是离焦系数随视场变化；逐视场分解后看 $Z_2^0(H)$。

工程上的“最佳焦点”通常定义为使总 RMS 最小的像面位置。由于离焦与高阶像差正交，最佳焦点就是让离焦系数为零的位置（在已选定的 Zernike 基和光瞳内）。

### 视场依赖

三阶像差随视场的典型规律：

| 像差 | 视场依赖 | 典型来源 |
| --- | --- | --- |
| 球差 | 近似常数 | 孔径、面形、折射率 |
| 彗差 | $\propto H$ | 设计残余、元件偏心/倾斜 |
| 像散 | $\propto H^2$ | 设计残余、面形、装调 |
| 畸变 | $\propto H^3$ | 主光线位置误差 |

（$H$ 为归一化视场。）逐视场拟合 Zernike，得到“系数 vs 视场”曲线，可以区分设计残差和装调误差：例如全视场近似恒定的彗差更像元件偏心，而随视场线性增长的彗差更像设计残余。Zemax 的 `Zernike Coefficients vs Field` 分析就是做这件事。

### 公差与装调

Zernike 系数是很好的装调/公差指标，因为不同扰动有相对固定的模式签名：

- **元件偏心/倾斜**：主要产生彗差，其次像散；偏心量通常与彗差系数近似线性。
- **轴向间距/焦点**：离焦，严重时引入球差。
- **镜面面形误差**：像散、彗差、三叶草等，取决于加工和支撑。
- **三点支撑/安装应力**：三叶草（$m=\pm3$）最典型。
- **热变形/折射率变化**：离焦和球差。
- **视场相关**：用不同视场的系数变化区分“设计”与“装调”。

做公差预算时，可以把每个 Zernike 模式的 RMS 作为独立指标，按 RSS 合成；Zemax 的 `TEZI`/`TEXI` 操作数分别用 Standard/Fringe Zernike 描述面形不规则度。注意：模式之间的独立性只在圆瞳、正交基下成立；环形或非圆光瞳要先正交化。

### 典型应用

- **望远镜/相机装调**：拟合波前 Zernike，按彗差/像散/三叶草调整次镜或透镜组。
- **光刻投影物镜**：波前 RMS 要求到亚纳米，Zernike 系数是镜头规格和补偿器设计的核心指标。
- **人眼波前像差**：Shack-Hartmann 波前像差仪输出 Zernike 系数，低阶为离焦/像散，高阶为球差/彗差。
- **自适应光学**：变形镜的影响函数投影到 Zernike 或 Karhunen-Loève 模式，按模式闭环校正。
- **干涉计量/自由曲面**：面形误差用 Zernike 或 Forbes Q 表示；Zygo 等干涉仪直接输出 Fringe 系数。
- **光学设计优化**：把 Zernike 系数作为优化目标或约束，控制特定像差而不是只控制 spot size。

### 什么时候不该用 Zernike

- **非圆光瞳**（矩形、椭圆、离轴）：圆 Zernike 不正交，系数会串扰；用 Legendre/Chebyshev、Gram-Schmidt 或其他正交基。
- **环形光瞳**：用环形 Zernike；不要直接把圆 Zernike 拟合到环域。
- **分割光瞳/拼接镜**：段间 piston、倾斜和间隙导致不连续，Zernike 会出现 Gibbs 型振荡；用分段基、样条或每段单独拟合。
- **超大像差**：Zernike 级数收敛慢，高阶项梯度大；考虑 Forbes Q、XY 多项式或直接网格。
- **自由曲面**：Zernike 不是为自由曲面制造/计量设计的；Forbes Q 等基在数值动态范围和制造约束上更好。

## 工程计算

### 解析方法

**1. 径向多项式**

- 低阶（$n\lesssim10$）：显式阶乘求和足够，双精度即可。
- 中高阶：用 Jacobi 形式加三项递推，避免阶乘溢出和大幅相消。
- 高阶：用归一化基和递推，检查数值条件；不要直接算 $n!$。

**2. 系数投影**

全圆瞳、连续数据：

$$
a_n^m=\frac{\langle W,Z_n^m\rangle}{\langle Z_n^m,Z_n^m\rangle},
$$

单位 RMS 基则

$$
a_n^m=\frac{1}{\pi}\int_0^{2\pi}\int_0^1
W(\rho,\theta)\tilde Z_n^m(\rho,\theta)\,\rho\,d\rho\,d\theta.
$$

常见波前的闭式结果可以直接用上面的 Seidel 对应表，例如 $\rho^4$、$\rho^3\cos\theta$、$\rho^2$。

**3. 索引与归一化换算**

- OSA/ANSI、Noll、Fringe 的编号按前表的公式互转；
- 经典系数与单位 RMS 系数按 $a^{\mathrm{RMS}}=a^{\mathrm{class}}/N$ 换算；
- 不确定时，最可靠的办法是重建波前后重新投影，而不是只改编号。

**4. 斜率数据**

Shack-Hartmann 或剪切干涉仪给的是波前斜率，不是波前本身。对每个 Zernike 模式求

$$
\frac{\partial Z_n^m}{\partial x},\qquad
\frac{\partial Z_n^m}{\partial y},
$$

用梯度基做最小二乘，得到系数后再积分或直接模态重建。斜率数据对 piston 不敏感（梯度为零）；倾斜对应常数斜率，容易与传感器零位/参考倾斜混在一起，需要单独约束。

**5. 环形/非圆光瞳**

- 环形：用环形 Zernike，或在环域上对圆 Zernike 做 Gram-Schmidt；
- 任意掩膜：直接对掩膜内的采样点做最小二乘，不要假设正交性；
- 分割光瞳：分段拟合，或使用局部基。

### 数值方法

**1. 采样与积分**

- **笛卡尔网格 + 圆掩膜**：像素等面积，最小二乘不需要额外权重；边界像素的离散误差随采样密度减小。适合 FFT/PSF 和图像数据。
- **极坐标网格**：面积元是 $\rho\,d\rho\,d\theta$，最小二乘要乘 $\sqrt{\rho}$ 权重，否则中心会被过采样。
- **Gauss-Legendre（径向）+ 均匀/周期（角向）**：适合高精度积分和投影。
- **采样数**：采样点应明显多于模式数；高阶模式需要更高采样，避免角向混叠。

**2. 最小二乘**

构造设计矩阵

$$
A_{ij}=Z_j(\rho_i,\theta_i),
$$

解

$$
A\mathbf{a}=\mathbf{W}.
$$

用 QR 或 SVD（`numpy.linalg.lstsq`），不要显式构造 $A^TA$，因为那会把条件数平方。对遮拦、渐晕、非圆光瞳，使用加权最小二乘：

$$
\min_{\mathbf{a}}\sum_i w_i\left(W_i-\sum_j a_j Z_j(\rho_i,\theta_i)\right)^2.
$$

权重 $w_i$ 可以取面积元、测量置信度或 1/噪声²。

**3. 直接投影 vs 最小二乘**

- 全圆瞳、均匀采样、基正交：直接投影最快，也最稳定；
- 有遮拦/非圆/缺测：正交性被破坏，必须解完整的最小二乘；
- 高阶/噪声大：加 Tikhonov 正则化，或只拟合到信噪比允许的阶数。

**4. 斜率拟合**

设计矩阵的列改为 $\partial Z_j/\partial x$ 和 $\partial Z_j/\partial y$，把两个方向的斜率堆叠起来求解。斜率拟合存在 piston 零空间（梯度为零），常数斜率对应 tilt，容易和传感器零位/参考倾斜混在一起；高阶模式对噪声更敏感，通常需要约束或正则化。

**5. 数值稳定性**

- 使用双精度；
- 使用单位 RMS 或归一化径向多项式；
- 高阶用递推/Jacobi，避免阶乘和幂次相消；
- 检查设计矩阵的条件数；
- 拟合后重建波前，检查残差 RMS 和系数是否合理。

### 计算流程清单

1. **定义光瞳和单位**：光瞳半径、归一化半径、波长、$W$ 的单位。
2. **选择约定**：排序（Noll/Fringe/OSA）、归一化（经典/单位 RMS）、实值/复数。
3. **预处理**：去掉 piston，按需去掉 tilt；处理遮拦和缺测。
4. **构造设计矩阵或投影**：全圆瞳可投影；有掩膜用加权最小二乘。
5. **拟合/投影**：QR/SVD，检查条件数和残差。
6. **换算与验证**：统一单位，重建波前，检查残差 RMS 和已知系数。
7. **计算指标**：RMS、PV、Strehl；必要时算 PSF/MTF。
8. **跨软件校验**：确认 `Norm Radius`、排序、归一化、波长和符号。

## Take Home Message

- Zernike 是单位圆上的正交多项式基：$n$ 是径向阶，$m$ 是角向频率，$n-|m|$ 必须为偶数。
- 正交性带来四个直接好处：系数解耦、截断稳定、RMS 可按平方和/RSS 合成、像差平衡有唯一答案。
- 经典 Seidel 球差 $\rho^4$ 和彗差 $\rho^3\cos\theta$ 都含有低阶项；Zernike 的球差/彗差是已经平衡过的版本，不能直接和 Seidel 系数比较。
- 工程上必须同时说明“排序 + 归一化 + 单位 + 定义域”。只写 Z4/Z5 没有意义。
- Zemax 的 `Standard` 系列使用 Noll 顺序和单位 RMS；`Standard Coefficients/Phase` 以 waves 表示波前，`Standard Sag` 以 lens units 表示矢高。`Fringe` 系列使用 Arizona 1–37 顺序和未归一化多项式；环形光瞳用 Annular Zernike。
- Sag 面型与 Phase/波前面型的系数单位不同：Sag 是 lens units，Phase 是 waves；反射面 OPD 在正入射下约为 $2s$，折射面约为 $(n-1)s$。
- 全圆瞳直接投影最快；有遮拦/非圆光瞳用加权最小二乘或 Gram-Schmidt；高阶用递推和双精度。
- Zernike 不是万能的：非圆光瞳、自由曲面、分割光瞳和大像差要考虑环形 Zernike、Forbes Q、Legendre/Chebyshev 或分段基。

## 参考资料

- R. J. Noll, *Zernike polynomials and atmospheric turbulence*, J. Opt. Soc. Am. 66, 207 (1976).
- M. Born and E. Wolf, *Principles of Optics*, 7th ed.（Zernike 展开与像差理论）.
- V. N. Mahajan, *Zernike annular polynomials for imaging systems with annular pupils*, J. Opt. Soc. Am. 71, 75 (1981).
- Ansys Zemax OpticStudio 文档：Zernike Standard/Fringe/Annular 面型与分析窗口.
- G. W. Forbes, *Characterizing the shape of freeform optics*, Opt. Express 20, 2483 (2012).
