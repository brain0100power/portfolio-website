---
title: "Reading PQES messages without the key"
year: 2026
order: 1
team: alone
topics: "Cryptanalysis, lattices, Python"
summary: "PQES is a post-quantum encryption scheme proposed in 2025. I showed that anyone can read its messages using only the public key, within milliseconds."
lead: "PQES is an encryption and signature scheme from a 2025 paper. The paper claims strong security, also against quantum computers. I found two attacks that need nothing but the public key: one tells which of two messages was sent, the other reads any message."
description: "Two attacks on the PQES encryption scheme that read messages from the public key alone."
links:
  - label: "Source code"
    url: "https://github.com/brain0100power/PQES-Kara-et-al"
  - label: "The paper"
    url: "https://doi.org/10.3390/s25154728"
figure:
  type: diagram
  drawing: lattice
  alt: "A regular grid of dots. A cross marks a spot given by the ciphertext. One dot, circled, lies right next to the cross; all other dots are much farther away."
  wide: true
---

## The scheme

PQES was proposed by Kara, Hammoudeh, Alamri and Alamri in the journal *Sensors* in 2025. At its heart, encrypting a message is one line of arithmetic:

$$
u = r_1\,(a-m) \bmod p
$$

Here $m$ is the message, written as a number, $a$ is part of the receiver's public key, and $r_1$ is a secret number that the sender picks at random for every message. "mod $p$" means: keep only the remainder after dividing by $p$, a fixed prime number with 995 binary digits. It works like a clock that starts again at 0 after 12, so every result lies between 0 and $p$. The ciphertext has a second part, which the attacks don't need.

The weak point is $r_1$. To decrypt, the receiver gets $r_1$ back with an ordinary division, and that only works if $r_1$ is much smaller than $p$. The paper keeps it below a prime with 257 binary digits. That is huge by everyday standards, but next to $p$ it is tiny: smaller by a factor of about $2^{738}$.

The example below uses small numbers so you can follow it: $p = 1{,}000{,}003$, the public number $a = 566{,}199$, messages from 0 to 255, and $r_1$ from 1 to 20. The sender encrypts $m = 170$ with $r_1 = 13$ and sends $u = 358{,}356$.

## Checking a guess

Suppose an attacker has a guess for the message. They can turn the equation around and compute which $r_1$ the guess would need:

$$
r_1 = u\,(a-m)^{-1} \bmod p
$$

Since $p$ is prime, every number except 0 has an inverse in this clock arithmetic, so the division always works. For the right guess, the result is the real $r_1$, which is small. For a wrong guess, it is a number that looks random and lies anywhere between 0 and $p$. In the example, the guess 170 gives 13, but the guess 171 gives 651,829. At the real sizes, a wrong guess passes as small only by a fluke, with a chance of roughly 1 in $2^{738}$.

The paper proves a security notion called IND-CCA2. Roughly, it says: an attacker who chooses two messages cannot tell which of the two was encrypted, even if the receiver decrypts other messages for them. This check tells them right away, without any help. In my tests it picked the right message 1,000 times out of 1,000.

## Reading any message

Guessing only helps when there are few possible messages. A real message block has 200 bits, so there are $2^{200}$ of them, far too many to try. The second attack doesn't guess at all. It uses the fact that the product $r_1 m$ is small as well.

In the example, multiply $a$ by $r_1 = 13$ and take the remainder: the result is 360,566, only 2,210 above $u$, and $2{,}210 = 13 \cdot 170$. This always happens: on the clock, $r_1 a$ lands just $r_1 m$ after $u$. So the attacker looks for a small multiplier whose multiple of $a$ lands just after $u$. In the example, one can try all 20 multipliers, and only 13 lands close. At the real sizes there are $2^{257}$ multipliers, again far too many.

## The grid

The trick is to draw every multiplier $r$ as a point. How far right the point lies depends on $r$. How far up it lies is where $r a$ lands, plus or minus any number of full turns of the clock. Adding two such points gives another one, so together they form a regular grid. The picture at the top of the page shows it for the example numbers.

The ciphertext marks one spot in this picture, the cross. The point for the real $r_1$, circled, lies right next to it. At the real sizes it is at most $2^{458}$ away, while the grid points are about $2^{597}$ apart. So reading the message comes down to one question: which grid point is closest to the cross? From that point's position, the attacker reads off $r_1$ and $r_1 m$, and divides to get $m$.

To make the two directions comparable, the first one is stretched by the number of possible messages. Then the answer is close in both directions, not just in one.

Finding the closest grid point is believed to be hard when the grid has hundreds of dimensions, and modern post-quantum encryption relies on that. The paper says that such lattice attacks "do not apply to PQES". But this grid has only two dimensions, and there the problem is easy. An algorithm by Lagrange and Gauss, a two-dimensional cousin of Euclid's algorithm for the greatest common divisor, turns the skewed grid into one with short, almost square cells. After that, rounding and a short search find the closest point.

## What came out

- Both attacks use only the public key and the first part of the ciphertext. They need neither the private key nor any help from the receiver.
- At the paper's sizes, the second attack read 1,000 random messages out of 1,000, each under a fresh key, in about 1.4 milliseconds per 64-byte message on my computer.
- It is not luck. For a random public key, the chance that some other grid point is closer than the right one is below $2^{-275}$. For any given key, this can also be checked directly.
- My code implements the encryption, with $r_1$ drawn at random. In the paper, $r_1$ is derived from the signature, but it stays below the same bound, and that bound is all the attacks use. They are about keeping messages secret. They say nothing about whether the signatures can be forged.
