---
title: "[Project title]"
year: "[Year]"
order: 4
team: alone
topics: "[Main technologies or topics]"
summary: "[One sentence: what it is and why you made it.]"
figure:
  type: diagram
  drawing: automaton
  alt: "[Description of the diagram]"
  label: "[Sample diagram]"
  wide: true
---

[A few paragraphs about this project: the starting point, what you did and what came out of it.]

## Sample code and table

[Code stands in its own area, like this function for the diagram above. It accepts every word of a and b that ends in abb:]

```python
STEPS = {
    0: {"a": 1, "b": 0},
    1: {"a": 1, "b": 2},
    2: {"a": 1, "b": 3},
    3: {"a": 1, "b": 0},
}

def accepts(word: str) -> bool:
    state = 0
    for letter in word:
        state = STEPS[state][letter]
    return state == 3
```

[A table does the same. Short code such as `accepts("babb")` can stand inside a sentence.]

| State | after a | after b |
|---|---|---|
| $q_0$ | $q_1$ | $q_0$ |
| $q_1$ | $q_1$ | $q_2$ |
| $q_2$ | $q_1$ | $q_3$ |
| $q_3$, accepting | $q_1$ | $q_0$ |

## What came out

[The result, and what you would do next.]

- [A point worth remembering]
- [Another one]
