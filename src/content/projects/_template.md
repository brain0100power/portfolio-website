---
# Copy this file, give it a short name without spaces, such as fast-fourier.md, and fill it in.
# The name becomes the address: /projects/fast-fourier/. Files starting with _ are ignored.
title: "Title of the project"
year: 2026                          # or "2025 to 2026"
order: 1                            # position in the list; every number only once
team: alone                         # or the number of people, for example 3
topics: "Main technologies or topics"
summary: "One or two sentences for the list: what it is and why you made it."

# Optional, delete what you don't need:
lead: "A longer summary for the top of the project page."
description: "One sentence for search engines."
links:
  - label: "Source code"
    url: "https://github.com/..."

# The key figure. Keep one of the three:
figure:
  type: picture
  image: ./images/screenshot.png    # PNG, JPG or WebP in src/content/projects/images/
  alt: "What the picture shows, for people who can't see it"
  wide: true                        # takes more of its row; good for landscape pictures
# figure:
#   type: formula
#   tex: 'a^2+b^2=c^2'
#   em: 7                           # width of the formula; raise it if the formula is cut off
#   spoken: "a squared plus b squared equals c squared"
# figure:
#   type: diagram
#   drawing: network                # an SVG in src/content/drawings/, without .svg
#   alt: "What the diagram shows"
---

## The question

Text in Markdown. A formula in a sentence: $a^2+b^2=c^2$.

## The idea

$$
\int_0^1 x^2\,\mathrm{d}x=\frac13 \tag{1}
$$

A link to formula [(1)](#eq-1).

![What the picture shows](./images/detail.png "Caption")

## What came out

The result, and what you would do next.
