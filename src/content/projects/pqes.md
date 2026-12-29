---
title: "Reading PQES messages without the key"
year: 2026
order: 1
team: alone
topics: "Cryptanalysis, lattices, Python"
summary: "PQES is a post-quantum encryption scheme proposed in 2025. I showed that its messages can be read from the public key alone, by solving a closest-point problem in a two-dimensional lattice."
lead: "PQES is a signcryption scheme from 2025 that claims IND-CCA2 security against quantum adversaries. A passive attacker can test guesses against its ciphertexts and recover any plaintext with a two-dimensional lattice reduction."
description: "Two attacks on the PQES encryption scheme: a passive distinguisher and plaintext recovery via a closest vector problem in dimension two."
links:
  - label: "Source code"
    url: "https://github.com/brain0100power/PQES-Kara-et-al"
  - label: "The paper"
    url: "https://doi.org/10.3390/s25154728"
figure:
  type: diagram
  drawing: lattice
  fill: true
  alt: "A two-dimensional lattice drawn as a grid of dots. A cross marks the target point given by the ciphertext. One dot, circled, lies right next to the cross; all other dots are much farther away."
  wide: true
---

## The scheme

PQES was proposed by Kara, Hammoudeh, Alamri and Alamri in *Sensors* in 2025. It works with single large integers instead of the vectors and matrices of usual lattice schemes. The receiver has a private key $(s, e)$ and a public key $(a, b)$ with

$$
b = a s + e \bmod p .
$$

To encrypt a message $m$, the sender picks $r_1$ and $r_2$ and computes

$$
u = r_1\,(a - m) \bmod p, \qquad v = r_1\,(b + r_2) \bmod p .
$$

At the sizes in the paper, $p$ is a prime of 995 bits, messages have 200 bits, and $r_1$, $r_2$ are reduced modulo a second prime $p'$ of 257 bits. The paper derives them from the signature, but for the attacks, we only need that $r_1 < p'$.

That bound is not an accident: decryption depends on it. Section 4.2.3 of the paper lists the conditions that make decryption work. With $M = 2^{200}$ as the bound on messages, they are:

$$
\begin{aligned}
&\text{(c1)} && p' < s \\
&\text{(c2)} && p' M s < e \\
&\text{(c3)} && p' e < p
\end{aligned}
$$

Since $b - a s \equiv e$, the receiver first computes

$$
d = v - u s \bmod p = r_1\,(e + r_2 + m s) \bmod p = r_1e + r_1\,(r_2 + m s) \bmod p .
$$

Each condition then makes one step of decryption work:

- **No wrap-around, by (c3).** By (c1), $r_2 < s$, and (c2) says $p' M s < e$. With $r_1 \le p' - 1$ this gives

  $$
  \begin{aligned}
  r_2 + m s &< (m+1)s \le M s < \frac{e}{p'} , \\
  r_1 (e + r_2 + m s) &< (p' - 1)\left(e + \frac{e}{p'}\right) < p' e < p .
  \end{aligned}
  $$

  The reduction modulo $p$ therefore does nothing, and $d = r_1 e + r_1 (r_2 + m s)$ holds over the integers.
- **Division by $e$, by (c2).** The second term of $d$ is smaller than $e$: $r_1 (r_2 + m s) < p' M s < e$. So the integer division of $d$ by $e$ gives the quotient $r_1$ and the remainder $r_1 (r_2 + m s)$.
- **Division by $s$, by (c1).** Dividing the remainder by $r_1$ gives $r_2 + m s$. Since $r_2 < p' < s$, the integer division by $s$ gives the quotient $m$ and the remainder $r_2$.

Together the conditions force $p > p' e > p'^2 M s$, so $p$ has to be far larger than $r_1$. With 257 against 995 bits, $r_1$ is a tiny number modulo $p$, and so is $r_1 m$. Both attacks exploit this, and only use $a$ and $u$.

The example below uses smaller sizes than the proposed scheme, but it meets all of the conditions: $p = 100\,003$, $p' = 17$, messages of 4 bits ($M = 16$), the private key $s = 19$, $e = 5\,501$, and the public $a = 159\,434$. Encrypting $m = 11$ with $r_1 = 13$ and $r_2 = 5$ gives $u = 72\,439$. Decryption finds $d = 74\,295 = 13 \cdot 5\,501 + 2\,782$, then $2\,782 = 13 \cdot 214$ and $214 = 11 \cdot 19 + 5$. The quotients are $r_1 = 13$ and $m = 11$, and the last remainder is $r_2 = 5$.

## Testing a guess

Given a candidate plaintext $m'$, solve the equation for $r_1$:

$$
r' = u\,(a - m')^{-1} \bmod p .
$$

The inverse exists because $p$ is prime. If $m' = m$, then $r' = r_1 < p'$. Otherwise

$$
r' = r_1 \cdot \frac{a - m}{a - m'} \bmod p ,
$$

so $r'$ is the small $r_1$ times a fixed factor $c \ne 1$. Multiplying by $c$ modulo $p$ enables $r'$ to take any value in $\mathbb{Z}_p$. Thus, $r'$ falls below $p'$ only by chance. Since $p$ is about $2^{738}$ times larger than $p'$, roughly one value in $2^{738}$ satisfies $r'\le p'$, which is our distinguishing condition. In the example, $m' = 11$ gives 13, and $m' = 12$ gives $12\,745$.

This breaks indistinguishability in its weakest form. The attacker chooses two messages, receives the encryption of one of them, and can tell which one it was, with no oracle at all. IND-CCA2, which the paper claims in Theorem 1, only gives the attacker more power, so it cannot hold either. We could happily stop here (or unhappily) and live with the fact that the scheme is not IND-EAV secure. But it gets worse.

## From the ciphertext to a lattice

There are $2^{200}$ possible messages, and we can recover the plaintext given only part of the public key and the ciphertext. Write $A = a \bmod p$ and $M = 2^{200}$. The congruence $u \equiv r_1 (A - m)$ means that, for some integer $k$,

$$
A r_1 - k p - u = r_1 m .
$$

That is one equation with three unknowns $r_1$, $k$ and $m$. But it is linear in $r_1$ and $k$, and the right side is small (relatively speaking): $r_1 m < 2^{457}$, while $u$ and $p$ have 995 bits. We can express this equation using the following lattice: 

$$
L = \left\{ \begin{pmatrix} M x \\ A x + p y \end{pmatrix} : x, y \in \mathbb{Z} \right\} .
$$

Choosing $x = r_1$ and $y = -k$ gives a point of $L$, and by the equation above it lies close (error of only $r_1m$) to the public target $t = (0, u)$:

$$
w = \begin{pmatrix} M r_1 \\ A r_1 - k p \end{pmatrix} = \begin{pmatrix} M r_1 \\ u + r_1 m \end{pmatrix}, \qquad w - t = \begin{pmatrix} M r_1 \\ r_1 m \end{pmatrix} .
$$

The factor $M$ is important to get the target closer to a lattice point w.r.t. the spaces between lattice points in the worst case. Without it, the error $(r_1, r_1 m)$ lies in a relatively thin box of $2^{257}$ by $2^{457}$. Stretching the first axis by $M$ turns that box into a square of side $2^{457}$. The upper bound on the error gets longer by a factor of at most $\sqrt{2}$, but the lattice density decreases by $2^{200}$, so $w$ stands out more clearly as a close point to the target.

Why should $w$ be the closest lattice point to $t$, and not just one of many close ones? The lattice has determinant $M p \approx 2^{1194}$, the area each point takes up. For a random $A$ the lattice typically has no unusually short vectors, so neighbouring points are about $\sqrt{M p} \approx 2^{597}$ apart. The target lies within $\lVert w-t \rVert < 2^{458}$ of $w$, about $2^{139}$ times closer than to any other point. Without the stretching, the spacing would be about $\sqrt{p} \approx 2^{497}$ and the margin only $2^{40}$. Finding the closest vector $w$ therefore gives

$$
r_1 = \frac{(w - t)_1}{M}, \qquad m = \frac{(w - t)_2}{r_1} .
$$

The paper states that lattice attacks "do not apply to PQES", since the scheme has no high-dimensional structure. That is a false assumption: the closest vector problem is hard in high dimensions, but this lattice has dimension two, where it can be solved efficiently.

## Solving it in two dimensions

The basis $(M, A)$, $(0, p)$ is very skewed: both vectors are typically far longer than the spacing of the lattice. Lagrange–Gauss reduction fixes that by finding a "close"-to-orthogonal basis of the lattice. Keep $b_1$ the shorter vector, subtract from $b_2$ the integer multiple of $b_1$ that makes it shortest, swap, and repeat until $b_2$ no longer gets shorter than $b_1$. The vectors shrink quickly, and the number of steps grows only with the bit length, which makes the procedure efficient. Here `dot` is the inner product, and `round_div` divides and rounds to the nearest integer:

```python
def lagrange_reduce(b1, b2):
    if dot(b1, b1) > dot(b2, b2):
        b1, b2 = b2, b1
    while True:
        q = round_div(dot(b1, b2), dot(b1, b1))
        b2 = (b2[0] - q * b1[0], b2[1] - q * b1[1])
        if dot(b2, b2) >= dot(b1, b1):
            return b1, b2
        b1, b2 = b2, b1
```

The result is a basis of two short vectors that are nearly orthogonal: their angle lies between 60° and 120°, because when the loop stops,

$$
|\langle b_1, b_2 \rangle| \le \frac{\lVert b_1 \rVert^2}{2} \quad\text{and}\quad \lVert b_1 \rVert \le \lVert b_2 \rVert .
$$

In such a basis, rounding works. Write $t = c_1 b_1 + c_2 b_2$ with real $c_1, c_2$, and round both coefficients to integers. This is Babai's rounding. It lands on the closest point or very near it, so the code checks the 25 points (our rounded integer coordinate with respective integer offsets between $-2$ and $2$) around it, nearest first, and keeps the first one that satisfies all conditions: $M$ divides the first coordinate of $w-t$, and $r_1 < p'$ where $r_1$ divides the second coordinate, and finally $m < M$ with $r_1 (A - m) \equiv u$.

In the example, $A = a \bmod p = 59\,431$, and five reduction steps turn $(16, 59\,431)$ and $(0, 100\,003)$ into $(1\,104, 616)$ and $(-592, 1\,119)$. Both have length about $1\,265 \approx \sqrt{16 \cdot 100\,003}$, the spacing estimated above. The target $(0, 72\,439)$ has coefficients $26.80$ and $49.98$. Rounding them to 27 and 50 gives $w = (208, 72\,582)$, circled in the figure below, and

$$
w - t = (208,\ 143) = (16 \cdot 13,\ 13 \cdot 11),
$$

which gives $r_1 = 13$ and $m = 11$.

![The lattice of the example near the target, in a coordinate system with the first coordinate M x from minus 2 000 to 3 000 and the second coordinate A x plus p y from 71 000 to 74 000. Eleven lattice points form a slightly rotated square grid with a spacing of about 1 265. A cross marks the target t at (0, 72 439). The lattice point w at (208, 72 582), right next to it, is circled. Two arrows start at w: the reduced basis vectors b1 and b2.](drawing:lattice-plot "The lattice of the example around the target. Cross: the target $t = (0, 72\\,439)$ given by the ciphertext. Circled: the closest lattice point $w = (208, 72\\,582)$, which gives $r_1 = 13$ and $m = 11$. Arrows: the reduced basis vectors $b_1 = (1\\,104, 616)$ and $b_2 = (-592, 1\\,119)$. Both axes have the same scale, so distances are true.")

## Result

[The repository](https://github.com/brain0100power/PQES-Kara-et-al) implements PQES encryption with the paper's parameter sizes, the distinguisher and the plaintext recovery. Both attacks need nothing but the public value $a$ and the first ciphertext component $u$. They do not use the private key or any decryption oracle, and they work just as well for a classical attacker as for a quantum one. Recovering a 64-byte message takes about 1.4 milliseconds on my computer. The attacks concern confidentiality only; they say nothing about the signatures.
