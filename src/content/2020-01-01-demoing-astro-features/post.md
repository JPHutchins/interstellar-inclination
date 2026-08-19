---
title: Astro Demo
author: JP Hutchins
date: 2020-01-01
tags: [astro, demo]
icon: /Astro.png
preview: |
    Demoing some of the Astro features like asides, semantic quotes/cites, math,
    inline code, code blocks, etc.
---

<style>
	.panel-annotated {
		border: 2px solid var(--background-color-aside);
		overflow: hidden;
        border-left: 2px solid black;
	}

	.panel-annotated .code-header {
		font-family: "Libertinus Serif", serif;
		font-weight: 700;
		font-style: italic;
		letter-spacing: 0.02em;
		
	}
</style>

This is a demo of some of the Astro features available to this website.

## Generate the Table of Contents

```markdown
## Table of Contents
```

## Table of Contents

# 1# Header

In this website, it should not be used because it conflicts with the page's existing `<h1>`.

## 2# Header

### 3# Header

#### 4# Header

##### 5# Header

###### 6# Header

## Footnotes w/ Return

```markdown
First footnote[^1] and second footnote.[^2]

[^1]: ["First"](https://astro.build)

[^2]: ["Second"](https://astro.build)
```

First footnote[^1] and second footnote.[^2]

[^1]: ["First"](https://astro.build)

[^2]: ["Second"](https://astro.build)

## Table

```markdown
| One | Two | Three |
| --- | --- | ----- |
| A   | B   | C     |
| D   | E   | F     |
```

| One | Two | Three |
| --- | --- | ----- |
| A   | B   | C     |
| D   | E   | F     |

## Math

### Inline

```latex
$$
\mathrm{e} = \sum_{n=0}^{\infty} \dfrac{1}{n!}
$$
```

$$
\mathrm{e} = \sum_{n=0}^{\infty} \dfrac{1}{n!}
$$

### Code Block

````
    ```math
    \mathrm{e} = \sum_{n=0}^{\infty} \dfrac{1}{n!}
    ```
````

```math
\mathrm{e} = \sum_{n=0}^{\infty} \dfrac{1}{n!}
```

## LibertinusKeyboard Ligatures

```html
To get to the menu, type <span class="keyboard">Ctrl</span> + <span class="keyboard">3</span>

<span class="keyboard">Ctrl Enter Shift Space + </span>
```

To get to the menu, type <span class="keyboard">Ctrl</span> + <span class="keyboard">3</span>

<span class="keyboard">Ctrl Enter Shift Space + </span>

## Mermaid

````markdown
    ```mermaid
    graph TB
        sq[Square shape] --> ci((Circle shape))

        subgraph A
            od>Odd shape]-- Two line<br/>edge comment --> ro
            di{Diamond with <br/> line break} -.-> ro(Rounded<br>square<br>shape)
            di==>ro2(Rounded square shape)
        end

        %% Notice that no text in shape are added here instead that is appended further down
        e --> od3>Really long text with linebreak<br>in an Odd shape]

        %% Comments after double percent signs
        e((Inner / circle<br>and some odd <br>special characters)) --> f(,.?!+-*ز)

        cyr[Cyrillic]-->cyr2((Circle shape Начало));

        classDef green fill:#9f6,stroke:#333,stroke-width:2px;
        classDef orange fill:#f96,stroke:#333,stroke-width:4px;
        class sq,e green
        class di orange
        ```
````

```mermaid
graph TB
    sq[Square shape] --> ci((Circle shape))

    subgraph A
        od>Odd shape]-- Two line<br/>edge comment --> ro
        di{Diamond with <br/> line break} -.-> ro(Rounded<br>square<br>shape)
        di==>ro2(Rounded square shape)
    end

    %% Notice that no text in shape are added here instead that is appended further down
    e --> od3>Really long text with linebreak<br>in an Odd shape]

    %% Comments after double percent signs
    e((Inner / circle<br>and some odd <br>special characters)) --> f(,.?!+-*ز)

    cyr[Cyrillic]-->cyr2((Circle shape Начало));

    classDef green fill:#9f6,stroke:#333,stroke-width:2px;
    classDef orange fill:#f96,stroke:#333,stroke-width:4px;
    class sq,e green
    class di orange
```

## Aside

```markdown
> A plain aside block.
>
> Yep, paragraphs work.
```

> A plain aside block.
>
> Yep, paragraphs work.

## Semantic Blockquote & Cite

```markdown
> "Semantic \<blockquote\> & \<cite\>"
>
> <cite>Jean Ralphio, On Grapes</cite>
```

> "Semantic \<blockquote\> & \<cite\>"
>
> <cite>Jean Ralphio, On Grapes</cite>

## Semantic Aside

Inspired by [GitHub](https://github.com/orgs/community/discussions/16925).

```markdown
> [!NOTE]
> Hello
>
> <br>
>
> newline with gap!

> [!TIP]
> Hello
>
> newline
> without gap.

> [!IMPORTANT]
> Important

> [!WARNING]
> Warning

> [!CAUTION]
> Caution
```

> [!NOTE]
> Hello
>
> <br>
>
> newline with gap!

> [!TIP]
> Hello
>
> newline
> without gap.

> [!IMPORTANT]
> Important

> [!WARNING]
> Warning

> [!CAUTION]
> Caution

## Images

```markdown
![A black cat named Cubby laying on her back with her tongue out](./cubby.jpg "Cubby")
```

![A black cat named Cubby laying on her back with her tongue out](./cubby.jpg "Cubby")

## Code Block Tab Sizes Adapt for Mobile

Tabs = 4 normally, but tabs = 2 for narrower viewing.

```rust
fn main() {
	let number = 13;
	// TODO ^ Try different values for `number`

	println!("Tell me about {}", number);
	match number {
		// Match a single value
		1 => println!("One!"),
		// Match several values
		2 | 3 | 5 | 7 | 11 => println!("This is a prime"),
		// TODO ^ Try adding 13 to the list of prime values
		// Match an inclusive range
		13..=19 => println!("A teen"),
		// Handle the rest of cases
		_ => println!("Ain't special"),
		// TODO ^ Try commenting out this catch-all arm
	}

	let boolean = true;
	// Match is an expression too
	let binary = match boolean {
		// The arms of a match must cover all the possible values
		false => 0,
		true => 1,
		// TODO ^ Try commenting out one of these arms
	};

	println!("{} -> {}", boolean, binary);
}
```

## Tabbed Code Blocks

Compare enum implementations across different languages:

```
:::tabbed-code
'''c tab="C"
enum color {
	COLOR_RED = 0,
	COLOR_GREEN,
	COLOR_BLUE,
};
'''

'''rust tab="Rust"
enum Color {
	Red,
	Green,
	Blue,
}
'''

'''typescript tab="TypeScript"
enum Color {
	Red,
	Green,
	Blue,
}
'''

'''python tab="A longer description"
def f(a: int) -> int
	return a * 2 # a really long comment that will force this to scroll on any display width, at least that's the hope!
'''
:::
```

:::tabbed-code

```c tab="C"
enum color {
	COLOR_RED = 0,
	COLOR_GREEN,
	COLOR_BLUE,
};
```

```rust tab="Rust"
enum Color {
	Red,
	Green,
	Blue,
}
```

```typescript tab="TypeScript"
enum Color {
	Red,
	Green,
	Blue,
}
```

```python tab="A longer description"
def f(a: int) -> int
	return a * 2 # a really long comment that will force this to scroll on any display width, at least that's the hope!
```

:::

## Annotated Code Blocks

Code blocks can be annotated with a title bar and a footer bar via the fence meta:

````markdown
```python header="<code>src/main.py</code> — the entry point" footer="Parses CLI arguments, dispatches to the right handler, and exits with a status code."
def main() -> None:
    print("hello")
```
````

```python header="<code>src/main.py</code> — the entry point" footer="Parses CLI arguments, dispatches to the right handler, and exits with a status code."
def main() -> None:
	print("hello")
```

The `header` is a place for a short label, like a file name; the `footer` is for a more detailed description. Both render as inline markdown — HTML, links, and emphasis work, with `<code>` standing in for code spans — and follow the page's light/dark theme, and can be restyled per article with a `<style>` block. A `class` meta attribute puts extra classes on the wrapper:

````markdown
```rust class="panel-annotated" header="lib.rs" footer="A pure function: same input, same output. See the [closed-form expression](https://en.wikipedia.org/wiki/Fibonacci_sequence#Closed-form_expression)."
pub fn fib(n: u64) -> u64 {
	match n {
		0 | 1 => n,
		_ => fib(n - 1) + fib(n - 2),
	}
}
```
````

```rust class="panel-annotated" header="lib.rs" footer="A pure function: same input, same output. See the [closed-form expression](https://en.wikipedia.org/wiki/Fibonacci_sequence#Closed-form_expression)."
pub fn fib(n: u64) -> u64 {
	match n {
		0 | 1 => n,
		_ => fib(n - 1) + fib(n - 2),
	}
}
```

The same meta works on tabbed code blocks; each tab carries its own title and footer, and the header and footer update with the tab:

````markdown
:::tabbed-code

```c tab="C" header="<code>color.c</code>" footer="A bare C enum: the tag is just an int."
enum color {
	COLOR_RED = 0,
	COLOR_GREEN,
	COLOR_BLUE,
};
```

```rust tab="Rust" header="color.rs" footer="A Rust enum with an explicit discriminant."
enum Color {
	Red = 0,
	Green,
	Blue,
}
```

:::
````

:::tabbed-code

```c tab="C" header="<code>color.c</code>" footer="A bare C enum: the tag is just an int."
enum color {
	COLOR_RED = 0,
	COLOR_GREEN,
	COLOR_BLUE,
};
```

```rust tab="Rust" header="color.rs" footer="A Rust enum with an explicit discriminant."
enum Color {
	Red = 0,
	Green,
	Blue,
}
```

:::
