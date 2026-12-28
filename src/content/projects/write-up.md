---
title: "[A write-up with a noticeably longer title]"
year: "[Year]"
order: 2
team: alone
topics: "[Main technologies or topics]"
summary: "[Two sentences. The first says what question it answers. The second says what you found out.]"
lead: "[Two or three sentences: the question, why it interested you, and what came out of it.]"
description: "[One sentence about this write-up.]"
links:
  - label: "[Source code]"
    url: "#"
  - label: "[PDF version]"
    url: "#"
figure:
  type: formula
  tex: '\hat f(\xi)=\int_{-\infty}^{\infty} f(x)\,\mathrm{e}^{-2\pi\mathrm{i}x\xi}\,\mathrm{d}x'
  em: 12
  spoken: "The Fourier transform of f at xi is the integral over all x of f of x times e to the minus 2 pi i x xi"
  label: "[Sample formula]"
  pageLabel: "[Sample formulas]"
---

## The question

[A paragraph on the starting point. Formulas can stand inside a sentence: for $f, g \in L^1(\mathbb{R})$ the transform $\hat f(\xi)$ exists for every $\xi \in \mathbb{R}$, and the factor $\mathrm{e}^{-2\pi\mathrm{i}x\xi}$ does not push the lines apart.]

## The idea

[A paragraph on the approach. A formula that needs room gets its own line, like the convolution of $f$ and $g$:]

$$
(f*g)(x)=\int_{-\infty}^{\infty} f(y)\,g(x-y)\,\mathrm{d}y
$$

[A formula the text comes back to gets a number:]

$$
\widehat{f*g}(\xi)=\hat f(\xi)\,\hat g(\xi) \tag{1}
$$

[A derivation keeps its equals signs in one line. Here $x-y$ is replaced in the inner integral:]

$$
\begin{aligned}
\widehat{f*g}(\xi)
&= \int_{-\infty}^{\infty}\left(\int_{-\infty}^{\infty} f(y)\,g(x-y)\,\mathrm{d}y\right)\mathrm{e}^{-2\pi\mathrm{i}x\xi}\,\mathrm{d}x \\
&= \int_{-\infty}^{\infty} f(y)\,\mathrm{e}^{-2\pi\mathrm{i}y\xi}\left(\int_{-\infty}^{\infty} g(x-y)\,\mathrm{e}^{-2\pi\mathrm{i}(x-y)\xi}\,\mathrm{d}x\right)\mathrm{d}y \\
&= \int_{-\infty}^{\infty} f(y)\,\mathrm{e}^{-2\pi\mathrm{i}y\xi}\,\mathrm{d}y\cdot\hat g(\xi) \\
&= \hat f(\xi)\,\hat g(\xi)
\end{aligned}
$$

![[Description of the picture]](drawing:dots-16x10 "[Picture, 16:10. One sentence on what it shows.]")

## What came out

[The result, and what you would do next. The text can point back to formula [(1)](#eq-1), and the link leads there.]
