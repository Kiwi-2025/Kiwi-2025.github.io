---
title: RCWA
date: 2026-12-08 23:46:05
categories:
- Optics
tags:
- Optics
featured: true
description: Based on conversation with Gemini, written by ChatGPT and edited by Kiwi.
---

**严格耦合波分析(RCWA，又称傅里叶模态法 FMM)** 是一种频域半解析电磁仿真方法，核心思想是在周期方向（$x, y$）做傅里叶级数展开，在传播方向（$z$）求解本征模并解析传播。它将偏微分形式的麦克斯韦方程组转化为线性代数特征值问题，特别适合求解**周期性微纳结构与复杂多层衍射光栅**的严格电磁场解。

本文用最简单的一维光栅做例子，选一种最简单的偏振情况——TE 偏振：假设光栅的凹槽沿 $y$ 方向无限延伸，光在 $x$-$z$ 平面内传播，且电场只有 $y$ 方向的分量 $E_y(x,z)$（就像一根沿着 $y$ 轴上下抖动的绳子，波沿着 $x$-$z$ 平面传过去）。讲解 RCWA 的基本原理和实现方法。

对于二维光栅，RCWA 的原理类似，只是傅里叶展开和矩阵维度更高。

## 麦克斯韦方程组→波动方程

首先回一下大学物理学习的麦克斯韦方程组：（这里给出在介质中的微分形式）

$$
\begin{aligned}
\nabla \cdot \mathbf{D} &= \rho \\
\nabla \cdot \mathbf{B} &= 0 \\
\nabla \times \mathbf{E} &= -\frac{\partial \mathbf{B}}{\partial t} \\
\nabla \times \mathbf{H} &= \frac{\partial \mathbf{D}}{\partial t} + \mathbf{J}
\end{aligned}
$$

其中，在各向同性的非铁磁性介质中，电位移矢量 $\mathbf{D}$ 和磁感应矢量 $\mathbf{B}$ 与电场 $\mathbf{E}$ 和磁场 $\mathbf{H}$ 的关系为：

$$
\begin{aligned}
\mathbf{D} &= \varepsilon \mathbf{E} = \varepsilon\varepsilon_0 \mathbf{E}\\
\mathbf{B} &= \mu_0 \mathbf{H} \Rightarrow \mathbf{H} = \frac{1}{\mu_0}\mathbf{B}
\end{aligned}
$$

我们考虑的是无源介质，即 $\rho = 0$，$\mathbf{J} = 0$，并且假设介质是非磁性的，即 $\mu = \mu_0$。RCWA 只需要用到安培定律和法拉第定律：

$$
\begin{aligned}
    \nabla \times \mathbf{E} = - \mu_0 \frac{\partial \mathbf{H}}{\partial t} \\
    \nabla \times \mathbf{H} = \varepsilon \varepsilon_0 \frac{\partial \mathbf{E}}{\partial t}
\end{aligned}
$$

### 时谐麦克斯韦方程组

在时谐情况下，电场和磁场可以表示为：

$$
\begin{aligned}
    \mathbf{E}(\mathbf{r}, t) &= \text{Re}\left\{ \mathbf{E}(\mathbf{r}) e^{j \omega t} \right\} \\
    \mathbf{H}(\mathbf{r}, t) &= \text{Re}\left\{ \mathbf{H}(\mathbf{r}) e^{j \omega t} \right\}
\end{aligned}
$$

化简安培定律和法拉第定律得到：

$$
\begin{aligned}
    \nabla \times \mathbf{E} &= - j \omega \mu_0 \mathbf{H} \\
    \nabla \times \mathbf{H} &= j \omega \varepsilon \varepsilon_0 \mathbf{E}
\end{aligned}
$$

得到分量式，其中我们关心的是 TE 偏振的情况，即电场只有 $y$ 分量 $E_y$，磁场有 $x$ 和 $z$ 分量 $H_x, H_z$。于是得到：

$$
\frac{\partial E_y}{\partial z} = j\omega\mu_0 H_x, \qquad \frac{\partial E_y}{\partial x} = -j\omega\mu_0 H_z
$$

$$
\frac{\partial H_x}{\partial z} - \frac{\partial H_z}{\partial x} = j\omega\varepsilon_0 \varepsilon(x) E_y
$$

把前两个式子里的 $H_x, H_z$ 代入第三个式子消掉磁场，再利用真空波数 $k_0 = \omega\sqrt{\mu_0\varepsilon_0} = \frac{2\pi}{\lambda_0}$，你会得到一个非常清爽的标量波动方程：

$$
\frac{\partial^2 E_y}{\partial x^2} + \frac{\partial^2 E_y}{\partial z^2} + k_0^2 \varepsilon(x) E_y = 0
$$

这就是第一步的全部成果：对于 1D TE 偏振，麦克斯韦方程组说白了就是上面这一个二阶偏微分方程。如果 $\varepsilon$ 是个常数（比如全空间都是空气），这方程初中生级别的高数就能解——解就是普通的平面波。

麻烦在于：光栅沿 $x$ 方向是一条玻璃、一条空气交替排列的，所以 $\varepsilon(x)$ 是一个周期性的方波函数。正是这个变化的 $\varepsilon(x)$，把偏微分方程变得没法直接手算。RCWA 核心就是数值求解这个偏微分方程，得到光栅的严格电磁场解。

## 偏微分方程→代数方程

### Floquet-Bloch 展开

既然 $\varepsilon(x)$ 是以周期 $\Lambda$ 重复的，那么照在光栅上的光场 $E_y(x,z)$ 必然也会带有周期性。

先回忆一下傅里叶级数：任何一个周期为 $\Lambda$ 的函数，都可以拆成一堆不同频率的简谐波（$e^{j m \frac{2\pi}{\Lambda} x}$）的叠加。

但是，光场 $E_y(x,z)$ 和光栅 $\varepsilon(x)$ 有一点点区别：如果光是垂直入射的（$\theta = 0$）：光栅每个周期都一样，光场每个周期也完全一样，直接对 $E_y$ 做普通傅里叶级数展开就行。

如果光是斜着入射的（$\theta \neq 0$）：入射光本身带有一个沿 $x$ 方向行进的相位项 $e^{-j k_{x,0} x}$（其中 $k_{x,0} = k_0 n_1 \sin\theta$）。

当你向右平移一个光栅周期 $\Lambda$ 时，光栅长得一模一样，所以光场的振幅分布不变，但整体会多出一个固定的入射相位差 $e^{-j k_{x,0} \Lambda}$。这种“一个平面波底色 $\times$ 一个周期函数”的形式，在数学和物理里就叫做 Floquet-Bloch 展开：

$$
E_y(x, z) = \underbrace{e^{-j k_{x,0} x}}_{\text{入射光的倾斜底色}} \cdot \underbrace{\sum_{m=-\infty}^{\infty} S_m(z) e^{j m \frac{2\pi}{\Lambda} x}}_{\text{周期为 }\Lambda\text{ 的傅里叶级数}}
$$

把两个指数合并一下，记 $K = \frac{2\pi}{\Lambda}$（光栅矢量），并定义第 $m$ 阶的横向波矢 $k_{x,m} = k_{x,0} - m K$，式子就写成上一篇里的样子：

$$
E_y(x, z) = \sum_{m=-M}^{M} S_m(z) e^{-j k_{x,m} x}
$$

这个式子的物理意义非常直观：每一个整数 $m$（$0, \pm 1, \pm 2, \dots$）就对应光栅产生的第 $m$ 级衍射光！

未知函数 $S_m(z)$ 代表第 $m$ 级衍射光在深度 $z$ 处的复振幅。计算机没法算到无穷大，所以我们只保留 $-M$ 到 $+M$ 阶（共 $N = 2M+1$ 阶），这就是截断

### 卷积矩阵

现在，把第二步的展开式代回第一步的波动方程：

$$
\frac{\partial^2 E_y}{\partial x^2} + \frac{\partial^2 E_y}{\partial z^2} + k_0^2 \mathbf{\varepsilon(x) E_y(x,z)} = 0
$$

前两项都很听话，第 $m$ 阶自己管自己；唯一捣乱的是第三项 $\varepsilon(x) E_y(x,z)$，因为它是两个关于 $x$ 的函数相乘。我们把周期方波 $\varepsilon(x)$ 也展开成傅里叶级数：

$$
\varepsilon(x) = \sum_{p} \varepsilon_p e^{j p K x}
$$

（这里的 $\varepsilon_p$ 是已知的数，对矩形光栅来说就是方波的傅里叶系数，很容易解析算出。）现在把两个级数硬乘在一起：

$$
\varepsilon(x) E_y(x,z) = \left( \sum_{p} \varepsilon_p e^{j p K x} \right) \left( \sum_{q} S_q(z) e^{-j k_{x,0} x} e^{j q K x} \right) = e^{-j k_{x,0} x} \sum_{p} \sum_{q} \varepsilon_p S_q(z) e^{j (p+q) K x}
$$

最关键的一步来了：我们想收集所有频率等于第 $m$ 阶（即指数上满足 $p + q = m$）的项。既然 $p + q = m$，那么 $p = m - q$。所以，乘积结果中落在第 $m$ 阶衍射波上的总振幅就是：

$$
\sum_{q=-M}^{M} \varepsilon_{m-q} S_q(z)
$$

如果你学过信号与系统，一眼就能认出来：这就是离散卷积！ 空间域的两个函数相乘，到了傅里叶域必然变成它们的系数做卷积。

#### 矩阵形式

为了看得清清楚楚，我们假设只截断到 $M = 1$（只保留 $m = -1, 0, +1$ 这 3 个衍射级次），把上面这个求和分别对 $m = -1, 0, +1$ 写出来：

- 当 $m = -1$ 时：$\varepsilon_{0} S_{-1} + \varepsilon_{-1} S_{0} + \varepsilon_{-2} S_{+1}$
- 当 $m = 0$ 时：$\varepsilon_{1} S_{-1} + \varepsilon_{0} S_{0} + \varepsilon_{-1} S_{+1}$
- 当 $m = +1$ 时：$\varepsilon_{2} S_{-1} + \varepsilon_{1} S_{0} + \varepsilon_{0} S_{+1}$

把它写成矩阵乘向量的形式：

$$
\begin{bmatrix} \varepsilon_0 & \varepsilon_{-1} & \varepsilon_{-2} \\ \varepsilon_1 & \varepsilon_0 & \varepsilon_{-1} \\ \varepsilon_2 & \varepsilon_1 & \varepsilon_0 \end{bmatrix} \begin{bmatrix} S_{-1}(z) \\ S_0(z) \\ S_{+1}(z) \end{bmatrix} = \llbracket \varepsilon \rrbracket \mathbf{s}(z)
$$

这就是卷积矩阵 $\llbracket \varepsilon \rrbracket$ 的全部真相！为什么叫托普利兹矩阵（Toeplitz Matrix）？ 你看它的每一条对角线上的元素都是完全一样的（主对角线全是 $\varepsilon_0$，次对角线全是 $\varepsilon_1$ 和 $\varepsilon_{-1}$），具有这种特征的矩阵在数学上就叫托普利兹矩阵。它的物理意义是什么？ 看第二行（$m=0$ 级）：原本 0 级光 $S_0$ 自己走自己的，但现在被矩阵里的 $\varepsilon_1$ 和 $\varepsilon_{-1}$ 强行和 $-1$ 级光 $S_{-1}$、$+1$ 级光 $S_{+1}$ 掺和在了一起。光栅的周期结构就像一个桥梁，让不同级次的衍射波互相交换能量——这正是“耦合波分析（Coupled-Wave Analysis）”这个名字的由来！

### 代数方程化

现在把波动方程的三项全部按 $m = -1, 0, +1$ 写成矩阵形式（为了美观，两边同除以 $k_0^2$，并令 $z' = k_0 z$、$\tilde{k}_{x,m} = k_{x,m}/k_0$）：

$$
\underbrace{-\begin{bmatrix} \tilde{k}_{x,-1}^2 & 0 & 0 \\ 0 & \tilde{k}_{x,0}^2 & 0 \\ 0 & 0 & \tilde{k}_{x,+1}^2 \end{bmatrix} \mathbf{s}}_{\frac{\partial^2 E_y}{\partial x^2}} + \underbrace{\frac{d^2 \mathbf{s}}{dz'^2}}_{\frac{\partial^2 E_y}{\partial z^2}} + \underbrace{\llbracket \varepsilon \rrbracket \mathbf{s}}_{k_0^2 \varepsilon(x) E_y} = 0
$$

把第一项和第三项移到等号右边：

$$
\frac{d^2 \mathbf{s}}{dz'^2} = \left( \mathbf{K}_x^2 - \llbracket \varepsilon \rrbracket \right) \mathbf{s}
$$

你看，这正是上一篇中看似天书一样的 TE 偏振核心方程 $\frac{d^2 \mathbf{s}}{dz'^2} = \mathbf{\Omega}_{\text{TE}}^2 \mathbf{s}$！总结一下我们刚才干了一件多厉害的事：原本是一个包含 $(x, z)$ 两个变量的偏微分方程（PDE），经过 Floquet-Bloch 展开和卷积矩阵的包装，彻底消掉了 $x$，变成了一个只关于深度 $z'$ 的常微分方程组（ODE）。

## 代数求解

接下来就从这个矩阵常微分方程出发，走完“求解光栅内部的场、匹配两侧边界、计算衍射效率”这条完整流程。先考虑一层厚度为 $h$ 的一维 TE 光栅，上下两侧分别是均匀介质。为避免和前文的周期 $\Lambda$ 混淆，记无量纲厚度为

$$
D = k_0 h.
$$

保留 $N=2M+1$ 个傅里叶级次后，层内方程写成

$$
\frac{d^2\mathbf{s}}{dz'^2}=\mathbf{A}\mathbf{s},
\qquad
\mathbf{A}=\mathbf{K}_x^2-\llbracket\varepsilon\rrbracket.
$$

这里的求解是对截断后的有限维系统而言的；增加保留的傅里叶级次，才能逐步检验它是否收敛到原来的周期结构问题。

### 第一步：用特征值分解解耦方程

先看标量方程

$$
\frac{d^2s}{dz'^2}=\lambda^2s.
$$

它的通解是两个相反方向的指数项之和：

$$
s(z')=c^+e^{-\lambda z'}+c^-e^{+\lambda z'}.
$$

现在 $\mathbf{A}$ 是矩阵，非对角元素把不同衍射级次耦合在了一起。若 $\mathbf{A}$ 可对角化，做特征值分解

$$
\mathbf{A}=\mathbf{W}\mathbf{\Lambda}^2\mathbf{W}^{-1},
\qquad
\mathbf{\Lambda}=\operatorname{diag}(\lambda_1,\ldots,\lambda_N).
$$

$\mathbf{W}$ 的列是特征向量，$\mathbf{\Lambda}^2$ 的对角元是对应特征值。令 $\mathbf{s}=\mathbf{W}\mathbf{c}$，方程便变成 $N$ 个互不耦合的标量方程。于是层内电场系数向量可以写成

$$
\mathbf{s}(z')=
\mathbf{W}\left[
e^{-\mathbf{\Lambda}z'}\mathbf{c}^+
+e^{\mathbf{\Lambda}(z'-D)}\mathbf{c}^-
\right].
$$

$\mathbf{c}^+$ 和 $\mathbf{c}^-$ 分别包含两种 $z$ 方向的本征模振幅。对传播模，通常取 $\lambda_i=j\beta_i$、$\beta_i>0$；对倏逝模，取 $\operatorname{Re}(\lambda_i)\ge 0$，并按辐射条件选择根。$\lambda_i$ 是无量纲的纵向传播常数：纯虚数对应沿 $z$ 传播的模式，正实部对应沿相应方向衰减的模式。

后向项写成 $e^{\mathbf{\Lambda}(z'-D)}$，是为了让数值计算更稳。对 $0\le z'\le D$ 且 $\operatorname{Re}(\lambda_i)\ge0$ 的倏逝模，前向项和后向项的指数模长都不超过 $1$；传播模的指数模长为 $1$。这样可以避免在光栅层内产生极大的增长指数。实际计算仍需留意 $\mathbf{W}$ 的条件数以及特征值分解的数值精度。

### 第二步：由电场求出切向磁场

界面匹配需要同时用到切向电场 $E_y$ 和切向磁场 $H_x$。沿用前文的时谐约定 $e^{j\omega t}$，定义无量纲磁场

$$
\widetilde{H}_x=-j\sqrt{\frac{\mu_0}{\varepsilon_0}}H_x.
$$

由 $\frac{\partial E_y}{\partial z}=j\omega\mu_0H_x$ 以及 $z'=k_0z$ 得到

$$
\widetilde{H}_x=-\frac{\partial E_y}{\partial z'}.
$$

因此，对应的傅里叶系数向量满足

$$
\mathbf{u}(z')=-\frac{d\mathbf{s}(z')}{dz'}.
$$

对层内电场解求导，令 $\mathbf{V}=\mathbf{W}\mathbf{\Lambda}$，得到

$$
\mathbf{u}(z')=
\mathbf{V}\left[
e^{-\mathbf{\Lambda}z'}\mathbf{c}^+
-e^{\mathbf{\Lambda}(z'-D)}\mathbf{c}^-
\right].
$$

前向模和后向模之间的负号来自对场求导，也体现了两种传播方向对应的磁场符号相反。

### 第三步：写出光栅外部的场

上下两侧是均匀介质，衍射级次之间不再耦合。令两侧介电常数分别为 $\varepsilon_1$ 和 $\varepsilon_2$，第 $m$ 阶的无量纲横向波矢为 $\widetilde{k}_{x,m}=k_{x,m}/k_0$，则纵向波矢为

$$
\widetilde{k}_{zj,m}=
\sqrt{\varepsilon_j-\widetilde{k}_{x,m}^{\,2}},
\qquad j=1,2.
$$

对无损外侧介质，传播级次取正实根，倏逝级次取 $-j\sqrt{\widetilde{k}_{x,m}^{\,2}-\varepsilon_j}$。这个分支约定使反射场在上方远离界面时、透射场在下方远离界面时都衰减。把各级波矢排成对角矩阵 $\mathbf{K}_{z1}$ 和 $\mathbf{K}_{z2}$。再令 $\boldsymbol{\delta}_0$ 为入射阶上的单位列向量，即 $m=0$ 分量为 $1$、其余分量为 $0$；把入射电场振幅归一化为 $1$，反射和透射振幅向量分别记为 $\mathbf{r}$、$\mathbf{t}$。

入射区 $z'\le0$ 中，入射波沿 $+z$ 传播、反射波沿 $-z$ 传播：

$$
\begin{aligned}
\mathbf{s}_{\mathrm{I}}(z')
&=\boldsymbol{\delta}_0e^{-j\mathbf{K}_{z1}z'}
+\mathbf{r}e^{+j\mathbf{K}_{z1}z'},\\
\mathbf{u}_{\mathrm{I}}(z')
&=j\mathbf{K}_{z1}\left[
\boldsymbol{\delta}_0e^{-j\mathbf{K}_{z1}z'}
-\mathbf{r}e^{+j\mathbf{K}_{z1}z'}
\right].
\end{aligned}
$$

在上表面 $z'=0$：

$$
\mathbf{s}_{\mathrm{I}}(0)=\boldsymbol{\delta}_0+\mathbf{r},
\qquad
\mathbf{u}_{\mathrm{I}}(0)=j\mathbf{K}_{z1}(\boldsymbol{\delta}_0-\mathbf{r}).
$$

透射区 $z'\ge D$ 中，只有沿 $+z$ 远离光栅的透射波：

$$
\begin{aligned}
\mathbf{s}_{\mathrm{III}}(z')
&=\mathbf{t}e^{-j\mathbf{K}_{z2}(z'-D)},\\
\mathbf{u}_{\mathrm{III}}(z')
&=j\mathbf{K}_{z2}\mathbf{t}e^{-j\mathbf{K}_{z2}(z'-D)}.
\end{aligned}
$$

所以在下表面 $z'=D$：

$$
\mathbf{s}_{\mathrm{III}}(D)=\mathbf{t},
\qquad
\mathbf{u}_{\mathrm{III}}(D)=j\mathbf{K}_{z2}\mathbf{t}.
$$

### 第四步：在上下界面匹配边界条件

定义层内传播矩阵

$$
\mathbf{X}=e^{-\mathbf{\Lambda}D}.
$$

它包含各本征模通过整层时的相位变化和衰减。切向电场、磁场在界面连续。在上表面 $z'=0$，层内解为 $\mathbf{s}(0)=\mathbf{W}\mathbf{c}^++\mathbf{W}\mathbf{X}\mathbf{c}^-$，$\mathbf{u}(0)=\mathbf{V}\mathbf{c}^+-\mathbf{V}\mathbf{X}\mathbf{c}^-$；在下表面 $z'=D$，层内解为 $\mathbf{s}(D)=\mathbf{W}\mathbf{X}\mathbf{c}^++\mathbf{W}\mathbf{c}^-$，$\mathbf{u}(D)=\mathbf{V}\mathbf{X}\mathbf{c}^+-\mathbf{V}\mathbf{c}^-$。匹配两侧外部场，得到四组方程：

$$
\begin{aligned}
\boldsymbol{\delta}_0+\mathbf{r}
&=\mathbf{W}\mathbf{c}^++\mathbf{W}\mathbf{X}\mathbf{c}^-,\\
j\mathbf{K}_{z1}(\boldsymbol{\delta}_0-\mathbf{r})
&=\mathbf{V}\mathbf{c}^+-\mathbf{V}\mathbf{X}\mathbf{c}^-,\\
\mathbf{W}\mathbf{X}\mathbf{c}^++\mathbf{W}\mathbf{c}^-
&=\mathbf{t},\\
\mathbf{V}\mathbf{X}\mathbf{c}^+-\mathbf{V}\mathbf{c}^-
&=j\mathbf{K}_{z2}\mathbf{t}.
\end{aligned}
$$

未知量是 $\mathbf{r}$、$\mathbf{t}$、$\mathbf{c}^+$、$\mathbf{c}^-$，共 $4N$ 个标量。消去 $\mathbf{r}$ 和 $\mathbf{t}$ 后，可直接求解一个 $2N\times2N$ 的线性系统：

$$
\begin{bmatrix}
j\mathbf{K}_{z1}\mathbf{W}+\mathbf{V}
& (j\mathbf{K}_{z1}\mathbf{W}-\mathbf{V})\mathbf{X}\\
(\mathbf{V}-j\mathbf{K}_{z2}\mathbf{W})\mathbf{X}
& -(\mathbf{V}+j\mathbf{K}_{z2}\mathbf{W})
\end{bmatrix}
\begin{bmatrix}
\mathbf{c}^+\\
\mathbf{c}^-
\end{bmatrix}
=
\begin{bmatrix}
2j\mathbf{K}_{z1}\boldsymbol{\delta}_0\\
\mathbf{0}
\end{bmatrix}.
$$

用线性求解器求出 $\mathbf{c}^+$、$\mathbf{c}^-$ 后，代回边界电场式即可得到

$$
\mathbf{r}=\mathbf{W}\mathbf{c}^++\mathbf{W}\mathbf{X}\mathbf{c}^- -\boldsymbol{\delta}_0,
\qquad
\mathbf{t}=\mathbf{W}\mathbf{X}\mathbf{c}^++\mathbf{W}\mathbf{c}^-.
$$

这就给出了所有保留级次的反射和透射复振幅。多层结构可以对每层重复求模态和传播矩阵，再逐个匹配相邻界面的切向场。实际计算通常把各层写成散射矩阵并逐层级联；倏逝模经过厚层时会出现很大的增长指数，散射矩阵形式能避免直接传递这些增长项，通常比直接连乘传递矩阵稳定。数值求解时应解线性方程组，避免显式计算矩阵逆。

### 第五步：从复振幅计算衍射效率

衍射效率是穿过光栅平面的功率通量之比，因此除了振幅平方，还要乘上纵向能流因子。对无损外侧介质、相同的非磁性磁导率，以及单位振幅的 $m=0$ 入射波，第 $m$ 阶反射和透射效率分别是

$$
\mathrm{DE}_{R,m}
=|r_m|^2\frac{\operatorname{Re}(\widetilde{k}_{z1,m})}
{\widetilde{k}_{z1,0}},
\qquad
\mathrm{DE}_{T,m}
=|t_m|^2\frac{\operatorname{Re}(\widetilde{k}_{z2,m})}
{\widetilde{k}_{z1,0}}.
$$

分母中的 $\widetilde{k}_{z1,0}$ 是正实数。倏逝级次的纵向波矢为纯虚数，实部为零，因此它们不向远场输送平均法向功率；不过它们仍参与层内场和界面匹配，不能在求解时删掉。若外侧介质有吸收，或入射振幅采用了不同归一化，应按实际坡印廷矢量重新计算功率比。

若所有材料均无吸收，所有可传播反射级次和透射级次的效率之和应为 $1$：

$$
\sum_{m\in\text{propagating}}
\left(\mathrm{DE}_{R,m}+\mathrm{DE}_{T,m}\right)=1.
$$

这是检查符号、归一化和级次索引的关键自检项。数值计算中还应逐步增加截断阶数 $M$，观察关心的级次效率是否收敛；高折射率反差或不连续介电常数下，傅里叶展开可能收敛较慢，需要更多级次，并在更一般的 TE/TM 矢量 RCWA 中采用合适的傅里叶因子分解。

## 从波动方程到衍射效率：计算闭环

把整个过程连起来，单层一维 TE 光栅的计算顺序是：先截断傅里叶级次并构造卷积矩阵，再求解层内本征模；用电场和磁场的连续条件建立边界线性系统，解出 $\mathbf{r}$ 和 $\mathbf{t}$；最后把复振幅换算成功率效率，并通过能量守恒与截断阶数收敛性检查结果。对于二维周期结构，思路相同，只是傅里叶级次变成二维索引，场向量和本征矩阵也随之扩展。

