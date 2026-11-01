---
title:  Duality in Convex Optimization
date: 2026-10-29 16:45:05
categories:
- Notes
tags:
- Convex Optimization
- Mathematics
featured: false
description: Based on Tsinghua University Convex Optimization Course
---

## Duality

对偶源自于找下界的思路：我们需要求解最小化问题 $\min f_0(x)$，其中 $f_i(x) \le 0, i= 1,2\ldots m (1)$。

如果 $v$ 满足下列不等式组无解
$$
f_0(x) < v , f_i(x) \le 0, i= 1,2\ldots m (2)
$$
那么$v$是问题的一个下界，最小值肯定比$v$大

考虑换一种写法有：

$$
\forall \lambda_i \ge 0 f_0(x) + \sum_{i=1}^{m} \lambda_i f_i(x) < v （3）
$$

(2) 有解 $\Rightarrow$ (3)有解，根据逆否命题 (3)无解 $\Rightarrow$ (2)无解

而(3)无解的充要条件是

$$
\min_x f_0(x) + \sum_{i=1}^{m} \lambda_i f_i(x) \ge v
$$

因此我们需要找的最好的下界是 $$v =\max_{\lambda_i \ge 0} \min_x f_0(x) + \sum_{i=1}^{m} \lambda_i f_i(x)$$

## LP Duality

线性规划（linear program, LP）是优化问题中结构最特殊的一类：目标与约束都线性，可行域是多面体，只要最优值有限就必在顶点取到。它的对偶理论也最干净——强对偶不需要任何约束规范，只需可行性。


**【定义】** LP 的**标准形**：

$$
\begin{aligned}
\text{minimize} \quad & c^T x \\
\text{subject to} \quad & A x \geq b \\
& x \geq 0
\end{aligned}
$$

**【定义】** 称

$$
\begin{aligned}
\text{maximize} \quad & b^T \lambda \\
\text{subject to} \quad & A^T \lambda \leq c
\end{aligned}
$$

### 弱对偶

**【定理】（弱对偶）** 若 $x$ 原可行、$\lambda$ 对偶可行，则

$$
c^T x \geq b^T \lambda
$$

**【证明】** 恒等式

$$
c^T x \geq (A^T\lambda)^T x = \lambda^T (Ax) \geq \lambda^T b = b^T \lambda
$$

### 四种形式的对应关系

一般 LP 不必是标准形。把原问题统一写成 min 型后，转换规则可压缩成：**一个约束对应一个对偶变量，一个变量对应一个对偶约束，符号在两侧相互镜像**。

最基本的一对（多数教材所称的 LP 对偶"基本形式"）是

$$
\min_{x} \{ c^T x : Ax \geq b,\ x \geq 0 \}
\quad \longleftrightarrow \quad
\max_{\lambda} \{ b^T \lambda : A^T \lambda \leq c,\ \lambda \geq 0 \}.
$$

若原问题是 max 型，先取负号化为 min 再套表；也可以直接记住 max 与 min 互换时不等式方向整体反转。

### 强对偶

**【定理】（LP 强对偶）** 若原问题与对偶问题至少有一个可行，则

$$
\min c^T x = \max b^T \lambda
$$

（在扩展实数意义下）；特别是两者都可行时，双方的最优值都能取到且相等。

LP 的强对偶比一般凸问题强得多：不需要 Slater 条件，也不需要严格可行性，只需要"不是完全不可行"。这是 Farkas 引理的直接推论。

**【引理】（Farkas）** 对 $A \in \mathbb{R}^{m\times n}$、$b \in \mathbb{R}^m$，下列两个系统**恰有一个**有解：

$$
\text{(i)}\quad Ax = b,\ x \geq 0;
\qquad
\text{(ii)}\quad A^T \lambda \geq 0,\ b^T \lambda < 0.
$$

几何上：或者 $b$ 落在凸锥 $\{Ax : x \geq 0\}$ 内，或者存在一个过原点、以 $\lambda$ 为法向的超平面把 $b$ 与这个锥严格分开。

**【证明（强对偶，以标准形为例）】** 设原问题可行、$p^*$ 有限。对任意 $\delta > 0$，系统

$$
Ax = b, \quad x \succeq 0, \quad c^T x \le p^* - \delta
$$


### 互补松弛

强对偶还带来一个可检验的最优性条件。把弱对偶证明中的恒等式用到不等式形的原问题 $\min\{c^Tx : Ax \succeq b,\ x \succeq 0\}$ 与其对偶 $\max\{b^T\lambda : A^T\lambda \preceq c,\ \lambda \succeq 0\}$ 上：

$$
c^T x - b^T \lambda = (c - A^T\lambda)^T x + \lambda^T (Ax - b)
$$

右端两项在可行时都非负，因此**间隙为零当且仅当每一项都为零**。

**【定理】（互补松弛）** 设 $x$、$\lambda$ 分别为原问题与对偶问题的可行点。则 $x, \lambda$ 同时最优，当且仅当

$$
\lambda_i (a_i^T x - b_i) = 0, \quad i = 1,\ldots,m;
\qquad
x_j (c_j - a_j^T \lambda) = 0, \quad j = 1,\ldots,n.
$$

**【证明】** 若两式成立，则 $c^Tx = b^T\lambda$；由弱对偶 $b^T\lambda \le d^* \le p^* \le c^Tx$ 得全部取等，故 $c^Tx = p^*$、$b^T\lambda = d^*$。反之若同时最优，则由强对偶 $c^Tx = b^T\lambda$，间隙为零，两个非负项分别必为零，即得两式。□

"互补"的含义是逐下标的二选一：原约束若严格松弛，对应的 $\lambda_i$ 必为零；$\lambda_i > 0$ 则对应约束必取等。原变量与对偶约束之间同理——$x_j > 0$ 迫使第 $j$ 个对偶约束取等，对偶约束松弛则迫使 $x_j = 0$。这是一般凸问题 KKT 条件中互补松弛部分的线性特例。

---

## Lagrange Duality

LP 的对偶能从线性组合直接算出，因为线性函数在 $\{x \succeq 0\}$ 上的下确界有闭式。一般问题沿用同一想法：把约束乘以乘子（不等式约束的乘子非负，等式约束的乘子可正可负）叠加到目标上，再对 $x$ 在**整个定义域**上取下确界——得到的仍是 $p^*$ 的下界，只是下界不再有闭式。这条思路完全不依赖凸性。

### 一般问题与 Lagrangian

**【定义】** 考虑（可以非凸的）问题

$$
\begin{aligned}
\text{minimize} \quad & f_0(x) \\
\text{subject to} \quad & f_i(x) \le 0, \quad i = 1,\ldots,m \\
& h_j(x) = 0, \quad j = 1,\ldots,p
\end{aligned}
$$

定义域 $\mathcal{D} = \bigcap_{i=0}^{m} \mathbf{dom}\, f_i \cap \bigcap_{j=1}^{p} \mathbf{dom}\, h_j \neq \emptyset$，最优值记作 $p^*$（允许 $\pm\infty$）。此处**不假设凸性**。

**【定义】** 问题的 **Lagrangian** 为

$$
L(x, \lambda, \nu) = f_0(x) + \sum_{i=1}^{m} \lambda_i f_i(x) + \sum_{j=1}^{p} \nu_j h_j(x)
$$

其中 $\lambda \in \mathbb{R}^m$ 对应不等式约束，$\nu \in \mathbb{R}^p$ 对应等式约束。

**【定义】** **Lagrange 对偶函数** $g: \mathbb{R}^m \times \mathbb{R}^p \to \mathbb{R} \cup \{-\infty\}$：

$$
g(\lambda, \nu) = \inf_{x \in \mathcal{D}} L(x, \lambda, \nu)
$$

下确界为 $-\infty$ 表示该 $(\lambda,\nu)$ 提供不了有用下界；$g$ 不可能取 $+\infty$，因为下确界不超过任意一个取值。

### 对偶函数给出下界

**【定理】（弱对偶）** 对任意 $\lambda \succeq 0$、任意 $\nu$ 与任意原问题可行点 $x$：

$$
g(\lambda, \nu) \le L(x,\lambda,\nu) \le f_0(x)
$$

从而 $g(\lambda,\nu) \le p^*$。

**【证明】** 第一个不等号来自 $g$ 的定义。第二个不等号：$f_i(x) \le 0$ 且 $\lambda_i \ge 0$ 使 $\sum_i \lambda_i f_i(x) \le 0$，而 $h_j(x) = 0$ 使等式项消失，故 $L(x,\lambda,\nu) \le f_0(x)$。再对可行 $x$ 取下确界即得 $g \le p^*$。□

这个性质对非凸问题同样成立，是 Lagrange 对偶的全部"合法性"来源。符号限制 $\lambda_i \ge 0$ 的唯一作用就是让第二个不等号成立——在 LP 中，它正是对偶变量的非负约束。

### 对偶问题总是凸的

**【定义】** **Lagrange 对偶问题**：

$$
\begin{aligned}
\text{maximize} \quad & g(\lambda, \nu) \\
\text{subject to} \quad & \lambda \succeq 0
\end{aligned}
$$

其最优值记作 $d^*$，称 $p^* - d^* \ge 0$ 为**对偶间隙**（duality gap）。

**【定理】** $g$ 是 $(\lambda,\nu)$ 的凹函数（无论原问题是否凸），因此对偶问题必是凸优化问题。

**【证明】** 固定 $x$，$L(x,\cdot,\cdot)$ 关于 $(\lambda,\nu)$ 仿射，其下方图 $\mathbf{hypo}\, L(x,\cdot,\cdot)$ 是闭半空间。而

$$
\mathbf{hypo}\, g = \bigcap_{x \in \mathcal{D}} \mathbf{hypo}\, L(x, \cdot, \cdot)
$$

是凸集的交，故 $g$ 凹。□

这是"逐点上确界保凸"的镜像版本：**sup 保凸，inf 保凹**。其意义很深：即使原问题非凸、$p^*$ 难以计算，对偶问题也总是凸的，$d^*$ 总是一个可以验证的下界。

**【注】** 对偶可行域中的有限性部分 $\{(\lambda,\nu) : g(\lambda,\nu) > -\infty\}$ 往往是**隐式**的，由 $\inf_x L$ 是否有界决定，不能写成显式约束。求解对偶问题时，这常常是主要的技术难点。

### 与共轭函数的关系

对带线性约束的凸问题，对偶函数可以用共轭函数直接写出：

$$
\min_x \{ f_0(x) : Ax \preceq b \}
\quad \Longrightarrow \quad
g(\lambda) = -b^T\lambda - f_0^*(-A^T\lambda), \quad \lambda \succeq 0.
$$

**【证明】** 直接计算：

$$
g(\lambda) = \inf_x \left( f_0(x) + \lambda^T(Ax - b) \right)
= -b^T\lambda + \inf_x \left( f_0(x) - (-A^T\lambda)^T x \right)
= -b^T\lambda - f_0^*(-A^T\lambda)
$$

最后一步用了 $f_0^*(y) = \sup_x (y^T x - f_0(x))$，取 $y = -A^T\lambda$。□

等式约束的情形完全平行：$\min\{f_0(x) : Ax = b\}$ 的对偶函数为 $g(\nu) = -b^T\nu - f_0^*(-A^T\nu)$，只是 $\nu$ 不再受 $\nu \succeq 0$ 限制。可见对偶函数不过是共轭函数加一个线性项，对偶问题则是"最大化由共轭描述的下界"。

## Strong Duality

**【定义】** **强对偶性**：如果原问题的最优值 $p^*$ 和对偶问题的最优值 $d^*$ 相等，即 $p^* = d^*$，则称该问题满足强对偶性。或者说存在原对偶可行解$(x^*, \lambda^*, \nu^*)$ 使得 $f_0(x^*) = g(\lambda^*, \nu^*)$，则称该问题满足强对偶性。

**强对偶性的意义**：有了强对偶性，对偶问题的解就是原问题的解。不然对偶问题的解始终是原问题的下界，无法直接得到原问题的解，中间存在对偶间隙。

### Slater's Condition

**【定理】**（Slater's Condition）对于凸优化问题，如果存在一个可行点 $x$，使得所有不等式约束严格成立，即 $f_i(x) < 0$ 对所有 $i$ 成立，且等式约束满足 $h_j(x) = 0$ 对所有 $j$ 成立，则该问题满足强对偶性。

Slater 条件是强对偶的充分条件，但不是必要条件。可以快速判断一个凸优化问题是否满足强对偶性，通常构造一个可行解是容易且直接的方式。

### KKT Conditions

某个形式化为如下的优化问题：

$$
\min f_0(x) \quad \text{s.t.} \quad f_i(x) \le 0, \quad i = 1,\ldots,m; \quad h_j(x) = 0, \quad j = 1,\ldots,p
$$

**【定义】** **KKT 条件**：对于一个可微优化问题，在一定条件下，原对偶最优对 $(x^*, \lambda^*, \mu^*)$，满足以下4条 KKT 条件：

1. **原问题可行性**：$x^*$ 满足所有约束条件 $f_i(x^*) \le 0$ 和 $h_j(x^*) = 0$。
2. **最优性**：
$$\nabla f_0(x^*) + \sum_i \lambda_i \nabla f_i(x^*) + \sum_j \mu_j \nabla h_j(x^*) = 0$$
3. **对偶可行性**：$\lambda_i \geq 0$。
4. **互补松弛性**：$\lambda_i^* f_i(x^*) = 0$ 对所有 $i$ 成立。

KKT 条件是强对偶性的一个重要工具，它提供了一种检验强对偶性的方法。但是KKT条件是一个必要条件，一般用来找候选的解。

而且KKT条件成立也需要条件，比如 Slater 条件。常用的条件被称为 CQ （Constraint Qualification约束品质），一些能支撑KKT的CQ包括：
- Slater 条件
- LCQ (Linear Constraint Qualification)：对于一个优化问题，如果等式约束和不等
式约束都是线性的（仿射函数），那么最优解处KKT条件成立
- LICQ (Linear Independence Constraint Qualification):对于一个优化问题，如果目标函数，等式约束和不等式约束都是可微且一阶导数连续，在最优解x处起作用的不等式约束和等式约束的梯度一起线性无关，那么最优解处KKT条件成立。

展开LICQ来讲：在某个点处，所有“起作用”的约束（等号成立的约束）的梯度向量必须是线性无关的。如果一个问题有n个等式约束，那么如果
$$
\nabla g_1(x_1,x_2),\nabla g_2(x_1,x_2) \ldots \nabla g_m(x_1,x_2)
$$
都线性无关，那么 LICQ 就成立。

（如果不满足CQ，KKT解只能是候选解，但是全局最优只会出现在KKT解或者边界上，也可以暴力计算然后筛选）


