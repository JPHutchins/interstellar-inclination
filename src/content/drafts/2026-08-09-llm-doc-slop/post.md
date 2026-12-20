---
title: "LLM Doc-slop: the Risk of Specifications, Documentation, and Code Comments"
author: JP Hutchins
date: 2026-08-09
tags: [ai, llm, rant, "functional programming"]
preview: "Specification-driven development, documentation, and verbose code comments, are an existential threat to software."
---

<style>
	.pull-quote {
		display: block;
		font-family: Georgia, serif;
		font-size: 1.4rem;
		line-height: 1.35;
		font-style: italic;
		border-left: 2px solid currentColor;
		padding: 0.25rem 0 0.25rem 1rem;
		margin: 1.5rem 0;
	}

	.quote-mark {
		float: left;
		font-family: Georgia, serif;
		font-size: 5rem;
		line-height: 1;
		margin: -0.4em 0.2em -0.3em -0.2em;
		opacity: 0.6;
		height: 4rem;
	}

	.quote img {
		display: block;
		margin-left: auto;
		margin-right: auto;
	}

	.quote img[alt*="Screenshot"] {
		max-width: 550px;
		width: 100%;
	}
</style>

I'd love to take more time with this and develop a more nuanced take, backed up with industry statistics, token-consumption benchmarks, and attempt to tease out some notion of "outcomes" -- and perhaps I will, someday -- but I am feeling like the problem of __excess prose within computer programs__ is metastasizing so quickly that I should at least get this _rant_ published.

## The Single Source of Truth

<span class="pull-quote">Humans are the architects and maintainers regardless of how much code is written by an LLM.</span>

Software development has a principle that some (TODO: joke citation "me") hold sacred: the "**S**ingle **S**ource **O**f **T**ruth" principle, usually abbreviated to "SSOT". SSOT is the philosophy that expands _The Pragmatic Programmer's_ (TODO: citation) "**D**on't **R**epeat **Y**ourself" ("DRY") beyond the code and into the documentation and other long-lived assets like databases or other records.

Applied with an engineer's intuition, these principles result in more maintainable software. As time goes on, custody may change hands multiple times, and the SSOT makes transferring and rebuilding _context_ for the code base easier. Here are some mundane examples from an engineer's day-to-day:

> **Functions**
> 
> 1. **SSOT**: A function is updated and yields consistent behavior throughout the system (or fails loudly at compile-or-test time).
> 2. **Where's Waldo**: A function is updated and the behavior is only applied to a few locations because another function duplicated its behavior and the maintainer didn't see it.

> **Documentation**
>
> 1. **SSOT**: API docs are generated as build artifacts so that drift between concrete type-schemas, their comment lines, and the documentation is _impossible_.
> 2. **RTFM**: A maintainer doesn't notice _every_ location(s!?!) of the API docs and leaves it to the users to find the inconsistencies.

> **Types (AKA data)**
> 
> 1. **SSOT**: A type is updated and results in errors across the code base signaling all the places that this change needs to be accounted for.
> 2. **If it quacks like a duck**: The type is narrowly scoped and loosely-coupled (or type-erased) so that the maintainer doesn't realize that more changes were needed until bug reports start coming in.

SSOT is the principle that makes humans capable of having meaningful context for the code base in which they are working -- the architecture, the design, and the implementation. So, do LLMs benefit the same for their own context? It does not matter: humans are the _architects and maintainers_ of these code bases regardless of how much of the _implementation_ was written by an LLM.

## This is a New Problem

<span class="pull-quote">An existential risk to computer programs and systems that rely on them</span>

I know there were some folks "vibe-coding" or doing AI-assisted development for years before 2026, but I think that my experience is shared with others to some extent: I found LLM-generated code completely unusable until the release of Anthropic's Claude Code Opus 4.5 on November 24th, 2025. Prior to this, I had been using various agents and harnesses primarily as a rubber-ducky (citation), research aid, code-completer (GH Copilot), and syntax- or api-lookup machine. Sometimes I might give it a sandbox to experiment in and bring back its kills (TODO improve cat metaphor) but I was always reading and applying the changes myself.

### December 2025

The industry response to Opus 4.5 was rapid, and this was not a collective hallucination: agents could ship _good_ code. Enjoy some selected (over)reactions from within a _month_ of Opus 4.5's release.

> <span class="quote-mark" aria-hidden="true">&ldquo;</span>A few software engineers at some of the best tech cos told me this week "My entire job these days is prompting Cursor or Claude Code with Opus 4.5 to do what I need and sanity checking it."
>
> We've crossed some intangible threshold of AI generalizing to "most" software.
> <cite>Deedy ([X, 2025-12-14](https://x.com/deedydas/status/2000472514854825985))</cite>

> <span class="quote-mark" aria-hidden="true">&ldquo;</span>I've never felt this much behind as a programmer. The profession is being dramatically refactored as the bits contributed by the programmer are increasingly sparse and between. I have a sense that I could be 10X more powerful if I just properly string together what has become available over the last ~year and a failure to claim the boost feels decidedly like skill issue. There's a new programmable layer of abstraction to master (in addition to the usual layers below) involving agents, subagents, their prompts, contexts, memory, modes, permissions, tools, plugins, skills, hooks, MCP, LSP, slash commands, workflows, IDE integrations, and a need to build an all-encompassing mental model for strengths and pitfalls of fundamentally stochastic, fallible, unintelligible and changing entities suddenly intermingled with what used to be good old fashioned engineering. Clearly some powerful alien tool was handed around except it comes with no manual and everyone has to figure out how to hold it and operate it, while the resulting magnitude 9 earthquake is rocking the profession. Roll up your sleeves to not fall behind.
> <cite>Andrej Karpathy ([X, 2025-12-26](https://x.com/karpathy/status/2004607146781278521))</cite>
>

> <span class="quote-mark" aria-hidden="true">&ldquo;</span>**Claude Code is writing itself.** 
>
> Claude Code’s creator: 
>
> “In the last thirty days, I landed 259 PRs -- 497 commits, 40k lines added, 38k lines removed. Every single line was written by Claude Code + Opus 4.5. Claude.”
> <cite>Cory House quoting Boris Cherny ([X, 2025-12-26](https://x.com/housecor/status/2004920297053725091))

> [!NOTE] Author's note
> 
> The statement "Claude Code is writing itself" is factually inaccurate and misrepresents what Boris Cherny was saying. But the internet had a field day with it,  to Anthropic's (presumed) delight, since it helps prop up artificial general intelligence delusions like recursive self improvement and the "singularity".

### Today

I may have been skeptical about LLM-assisted development throughout the "vibe-coding" era -- and I am still skeptical about the true cost (citation) -- but I use Claude Code with Opus 5 (or lately deepseek-flash-v4-0731 and deepseek-pro-v4-0813) everyday. I "haven't written much code" in 2026, yet I've produced more code than ever. Not only do I use LLMs for professional and hobby development, I am even creating tools that use, or are used by, LLMs: [camas, a task runner with MCP support (static analysis guard rails for LLM slop)](https://github.com/JPhutchins/camas) and [code-review, which is working really well for me and changing how I iterate on OSS](TODO link to blog article here).

This is all to say that I think LLM-assisted development is a good thing -- setting aside economic (citation) and environmental problems (citation) for sake of argument -- that can be a net positive for the pace of software-assisted research and development across industries.

But I'm deeply concerned by how it's being used.

Doc slop is a new problem because writing documentation used to be hard, undervalued, work. Now, it requires little effort -- or thought -- to produce mountains of specifications, documentation, and code comments. In fact, this production of prose is often the default operating mode of LLMs (find citation(s)). Something that used to be in the realm of chiding from CS profs, senior engineers, and tongue-in-cheek maxims like _"Code stoned, debug sober, document drunk"_ -- then pushed to the last possible moment in delivery schedule -- has suddenly become included in every LLM-assisted code repository.

And it is an existential risk to computer programs and the systems that rely on them.


TODO: move to footnote
> I am guilty of this myself; I have let a doc-slop README proliferate in [camas](https://github.com/JPHutchins/camas/blob/main/README.md) and left comments festering elsewhere.

## Prose

Checkout this reply to Karpathy's tweet from Yuchen Jin.

> <span class="quote-mark" aria-hidden="true">&ldquo;</span>AI didn't replace programmers. It replaced the programming language.
>
> ![Screenshot attached to Yuchen Jin's tweet reply](yuchen-jin-screenshot.jpg "Screenshot attached to Yuchen Jin's tweet, 2025-12-26: Andrej Karpathy tweeted on 2023-01-24 The hottest new programming language is English")
>
> <cite>Yuchen Jin ([X, 2025-12-26](https://x.com/Yuchenj_UW/status/2004612206403444973))</cite>

In as much as this rant _has_ a thesis, it is that prose is not suitable to replace -- or even augment -- programming languages. The view that it can, stems from a _belief_ -- a faith, a manifestation -- that we have already invented a _good programming language_, on top of which we are now building further abstractions. We have not. We have not developed "the perfect programming language" or "the perfect machine architecture" or "the perfect instruction sets". I feel there is nothing more dangerous in software, or the wider tech industry, than a _faith in existing technology_. It's a nihilistic "end of history" kind of capitulation to the AI-hype wave.

A new paradigm instead of progress. A cash-in instead of continued investment. Replace workers instead of empower them (TODO doctorow citation or subsection). Stochastics instead of determinism.

**Prose instead of code.**

### Code is the Spec

So, why is code better than prose for defining computer programs?

> <span class="quote-mark" aria-hidden="true">&ldquo;</span><span style="font-size:1.4rem; font-weight: bold">A sufficiently detailed spec is code</span>
> 
> <cite>Gabriella Gonzalez, [Haskell for all, 2026-03-24](https://haskellforall.com/2026/03/a-sufficiently-detailed-spec-is-code)</cite>

[That article](https://haskellforall.com/2026/03/a-sufficiently-detailed-spec-is-code), which I suggest you read, leads with this comic by CommitStrip.com (from 2016!):

> <h4 style="margin-top: 0; text-align: center;">A comprehensive and precise spec</h4>
> 
> ![A very comprehensive and precise spec](comic.jpg "Panel 1, Person Left: Some day we won't even need coders any more. We'll be able to just write the specification and the program will write itself. Panel 2, Person Right: Oh wow, you're right! We'll be able to write a comprehensive and precise spec and bam, we won't need programmers any more! Person Left: Exactly! Panel 3, Person Right: And do you know the industry term for a project specification that is comprehensive and precise enough to generate a program? Person Left: Uh... no... Panel 4, Person Right: Code. It's called code.")
>
> <cite>A comprehensive and precise spec, [CommitStrip.com, 2016-08-25](https://web.archive.org/web/20260521130335/https://www.commitstrip.com/en/2016/08/25/a-very-comprehensive-and-precise-spec/)</cite>

Gonzalez argues that there are two primary misconceptions that advocates of spec-driven-development put forward.

> **_Misconception 1: specification documents are simpler than the corresponding code_**
>
> She demonstrates that by the time the specification document sufficiently covers the required specificity, not only has it become complex, but it has stumbled and can only prop itself up on the crutches of _code snippets themselves_.

<span class="pull-quote">Code without a program</span>

For my thesis, I'll add that the code snippets are remarkably dangerous _because they are not treated as code_. They are never type checked, never analyzed, never compiled or run -- they are code without a program, and if they are added to a code base repository then they become a critical failure to maintain a coherent SSOT.

> **_Misconception 2: specification work must be more thoughtful than coding work_**
>
> Gonzalez argues that spec-driven-development relies on a misplaced belief that workers will pour all of their "new found extra time" (citation needed to justify the scare quotes) into the construction, reading, review, and maintenance of these detailed specification documents -- a so-called higher level of abstraction.
> 

At the same time, the industry is in a race to capitalize on efficiency gains by laying off workers (citations), no longer investing in training engineers capable of this work (citations), or arguing that some jobs can be replaced completely (who writes that spec then?) (citations).

In industry practice, it's worse than you might think: **_we are writing the spec documents using LLMs_**. (citation needed to people suggesting this, popularity of grilling) Is that the "more thoughtful" work that we've enabled?

In industry practice, it's worse than you might think: **_we are writing the spec documents using LLMs_**. Is that the "more thoughtful" work that we've enabled?

"What about planning and iterating with an LLM?" you might ask. Continue to generate these documents, but avoid the impulse to commit the documents to a code base unless the sole purpose of that code base is for collaborating and iterating on a massive agent-assisted planning phase. Treat the plans and specs as either private context between you and your agents or put it in a channel outside of the code base. I plan extensively when working with agents -- I even "plan the plans that plan plans" -- and my new favorite place to store this information is in a ticketing system like GitHub Issues, Jira, Linear, et. al. This provides a redundant durable storage location for local agent session, visibility of the process, enables handoff to other programmers or agents, and is does not rot the context of the code base the first time the code deviates from the ephemeral spec.

> [!NOTE] The Higher Level of Abstraction (TOO RANTY and self-congratulatory)
>
> It should surprise no one that proponents of functional programming, like myself and Gonzalez, are included in the chorus proclaiming that spec-driven-development will not work. That is because functional programmers are engaged in building the higher levels of abstraction that make programs more complete, expressive, efficient, and above all, provably (citation to program correctness problem) correct.
>
> LLMs are very good at writing in functional programming languages and styles (citation needed) because at allows writing the program _declaratively_ -- describing **what** the program is doing -- rather than _imperatively_ -- defining **how** the program works. Code is provably correct by the type system, statically analyzed for further characteristics, and runtime-tested when required. That said, we still don't have "the perfect programming language". Languages are evolving rapidly -- with help from LLMs! -- and I'm betting on the programmers that continue to produce elegant abstractions for writing terse, expressive, provably correct code, rather than those writing prose specifications and tacitly accepting the _ad-absurdum_ future that LLMs should be allowed to write code that only they can understand, or even byte-code itself.

"What about planning and iterating with an LLM?" you might ask. I'd say that you should continue to generate these documents -- I do. Treat these plans and specs as either private context for you and your agents or put it in a channel outside of the code repository. I plan extensively when working with agents -- I even "plan the plans that plan plans" -- and my new favorite place to store them is in a ticketing system like GitHub Issues, Jira, Linear, et. al., but anythong works. This provides redundant durable storage for local agents, organizational visibility of your process, and enables handoff to other programmers or agents. Most importantly, it does not rot the context of the repository the first time the code deviates from this ephemeral plan.

### Documentation

> TODO: overlaps with specs and comments. Support user-facing prose that lacks specificity and is not falsifiable. Note that documentation can be enhanced to be more safe; use doctests if documentation must be in a document format; but prefer generating documentation from code comments to get tight-coupling. You (or an LLM) are more likely to remember to update the docs if they are right next to one another in code. The key is to avoid SSOT violations.
>
> And actually, this is again presenting solutions instead of explaining problems. So ideally we move to a solutions section, then link, or say "but we address this later".

Overspecification has given you a head start at context-rotted spaghetti-code, so now it's time to add the sauce: precise out-of-band documentation that contradicts both your specification and code!

Hmmmm, this is sorta the main thesis, so it probably needs to be tighter and earlier. This section is just an aside about "user facing documentation".

Internal, maintainer-facing documentation that is not tightly coupled to the code is never necessary. The justification is straightforward: the audience is programmers who can read the code in order to understand what it does. As we invent better programming languages, this becomes more efficient. In the meanwhile we have tools like docstrings, debug logs, linters, test suites, formatters, static analysis, LLMs, and more. On the other hand, external, user-facing documentation, particularly that intended for non-programmers, _may_ benefit from loosely-coupled prose describing _how_ or _why_ to use the program.

This post will close with proactive suggestions and discuss the evolution of my own workflow, but documentation is a special case that has diverse needs.

1. You probably don't need documentation (yet). How many people are on the project? How complex is it? How settled is the architecture? A good way to tell whether or not you would benefit from documentation is by your tolerance to breaking changes. If your tolerance is "zero, and we backport every LTS release", your project much more _ready_ for documentation because it is relatively static compared with the pace of most software in 2026.
2. Documentation does not have to be in the same repository. It doesn't even need to be in a repository at all. Documentation can be published as an article highlighting some "cool stuff you did".
3. Documentation can be generated from the code. This is a preview of the next section on code comments, but it is my preferred means of producing "pretty" documentation if I want it (I don't). TODO: warnings about bad docstrings
4. Consider having contributors write the documentation instead of LLMs -- 😲 -- so that it really captures the most important points succinctly.

Where does that leave documentation for developers? This is something I am very passionate about as a so-called _self-taught_ programmer because I remember the bitter frustration I'd feel seeing obscure `sh` incantations and lacking the background to know how/where to use them. Fortunately things have gotten much better! I am older, wiser, and understand that `sh`-descendants are trash languages that should _never_ be used anyway. So, other than avoiding archaic, error-prone, boomer tooling, am I actually recommending something for onboarding new developers to your project?

Yeah.

#### Code, Not Prose

Here's what I want to see in a README.md or CONTRIBUTING.md:

```markdown
## Development Setup

### Requirements
- `nix`: https://nix.dev/install-nix.html

### Development Environment
'''
nix develop
'''
Use `camas` to see and run tasks.
```

Imagine a new contributor seeing this for the first time -- they might be pretty worried. "Wow. There's nothing here, this is useless." But, after they enter `nix develop` -- which configured a reproducible environment on their machine -- they will find `camas --list` and figure out _what_ tasks are available:
```console
➜ nix develop
...nix things happen
➜ camas
...camas runs the default task, cool, but...
Ctrl-C!
➜ camas --help
...aw OK, too much info though!
➜ camas --list
Available tasks from /home/jp/llm-doc-slop/tasks.py:
  all                  rust | cross | vscode.all
  check                rust_check | cross | vscode.all
  clippy_fix_fast      cargo clippy --fix --allow-dirty --allow-staged --all-targets --all-features  ~1.77s
  test_fast            cargo nextest run --all-features  ~6.19s
```

That's everything that most contributors are going to need for now: they have a development environment and know how to build the software and run the tests. When they get curious, they also know _where_ those tasks are defined: `tasks.py`.
```python
from camas import Parallel, Sequential, Task
clippy_fix_fast = Task(
	"cargo clippy --fix --allow-dirty --allow-staged --all-targets --all-features",
	mutates=True,
	when=RUST,
)
check = Parallel(rust_check, cross, vscode)
rust = Sequential(rust_fix, rust_check)
all = Parallel(rust, cross, vscode)
```
This is great! Knowing _where_ tasks were defined lead them to learn _how_ to define tasks. And that notation for `all` makes more sense now -- `rust | cross | vscode.all` -- "It's a parallel composition of three task nodes... wow, I wonder if that's fully hierarchical and type safe?" they think.

If they get even more curious about the project dependencies, they can look at the `flake.nix` to understand where these dependencies came from and how to declare others.
```nix
inputs = {
	nixpkgs.url = "github:NixOS/nixpkgs/nixpkgs-unstable";
	crane.url = "github:ipetkov/crane";
	flake-utils.url = "github:numtide/flake-utils";
	rust-overlay = {
		url = "github:oxalica/rust-overlay";
		inputs.nixpkgs.follows = "nixpkgs";
	};
	camas = {
		url = "github:JPHutchins/camas/0.1.29";
		inputs.nixpkgs.follows = "nixpkgs";
	};
};
```

There is no benefit to repeating in prose "use `camas check` to run the tests and linters" or "we use crane for building rust in nix", but there is harm: the code will no longer be the SSOT.

Finally, there is no truer "rubber meets the road" location for development environment setup than the continuous integration itself:
```yaml
validate:
	runs-on: ubuntu-latest
	steps:
		- uses: actions/checkout@v7
		- uses: nixbuild/nix-quick-install-action@v35
		- run: nix develop --command camas
```

I am (painfully) aware that it's not possible to have such a clean development environment for most projects and most tooling, so it's really helpful to have a procedural example -- like the GitHub Actions "steps" above -- when declarative tooling is not available.

Eliminating documentation from the loosely-coupled prose documents in your repository is not enough. Even the tightly-coupled documentation on your types, constants, and functions can violate SSOT with the very lines of code it's meant to document.

Even the tightly-coupled documentation on your types, constants, and functions can violate SSOT with the very lines of code it's meant to document. Exhibit: [`LeaveOneGroupOut.split`](https://github.com/scikit-learn/scikit-learn/blob/cedc9d8c5f868b70eeae8b18f18c83675cdd1a36/sklearn/model_selection/_split.py#L1420-L1444) from scikit-learn.

```python
def split(self, X, y=None, groups=None):
```

The signature tells us almost nothing -- `X` is required, `y` and `groups` are optional, and something gets split, probably `X`? -- so a two-dozen-line docstring (the "Original" tab below) steps in to do the type system's job in prose:

- the parameters and return value lack types
- parameter names are repeated in the docs (SSOT violation)
- none of the prose is checkable
- and some of it is *false*

That last one deserves a closer look. The signature says `groups=None`: optional. But the docstring entry for `groups` quietly omits the `default=None` notation that `X` and `y` carry, and the sibling method `get_n_splits` [says the quiet part out loud](https://github.com/scikit-learn/scikit-learn/blob/cedc9d8c5f868b70eeae8b18f18c83675cdd1a36/sklearn/model_selection/_split.py#L1404-L1408):

```text
groups : array-like of shape (n_samples,), default=None
    ... This 'groups' parameter must always be specified to
    calculate the number of splits, though the other parameters can be
    omitted.
```

"Default is `None`; must always be specified." The parameter is *required*, and the truth lives in a third place entirely -- [the runtime](https://github.com/scikit-learn/scikit-learn/blob/cedc9d8c5f868b70eeae8b18f18c83675cdd1a36/sklearn/model_selection/_split.py#L1378-L1379):

```python
if groups is None:
    raise ValueError("The 'groups' parameter should not be None.")
```

One parameter's contract, smeared across three channels: a signature that says "optional," a docstring that says "actually, required," and a `ValueError` that enforces it -- at runtime, in your notebook or CI, instead of in your editor. (`split` is a generator, so it won't even raise when you call it -- only when you begin iterating.) Why doesn't the signature just require it? Because `split` is one signature shared by *every* cross-validator, including those, like `KFold`, for which `groups` is meaningless. `=None` is the ambiguity that lets two incompatible contracts share a signature, and the docstring is left absorbing the difference -- in uncheckable prose.

And what does `LeaveOneGroupOut.split` actually *do*?

```python
    return super().split(X, y, groups)
```

That's the whole body. The override doesn't change behavior; it exists to host the docstring. Meanwhile, the things prose is uniquely qualified to tell us go unsaid: splits are yielded in [sorted group-label order](https://github.com/scikit-learn/scikit-learn/blob/cedc9d8c5f868b70eeae8b18f18c83675cdd1a36/sklearn/model_selection/_split.py#L1384-L1391), the number of splits equals the number of unique groups, and fewer than two groups raises -- at runtime, again. The prose budget was spent restating the types, badly, leaving nothing for the semantics that only prose can carry.

The "Improved" version eliminates the SSOT violations by creating new types, tightly coupling each docstring to its type. It also makes `groups` keyword-only and required -- honest, but breaking for positional callers, which is why this work has to happen *before* an API is public.

:::tabbed-code

```python tab="Original"
def split(self, X, y=None, groups=None):
	"""Generate indices to split data into training and test set.

	Parameters
	----------
	X : array-like of shape (n_samples, n_features)
		Training data, where `n_samples` is the number of samples
		and `n_features` is the number of features.

	y : array-like of shape (n_samples,), default=None
		The target variable for supervised learning problems.

	groups : array-like of shape (n_samples,)
		Group labels for the samples used while splitting the dataset into
		train/test set.

	Yields
	------
	train : ndarray
		The training set indices for that split.

	test : ndarray
		The testing set indices for that split.
	"""
	return super().split(X, y, groups)
```

```python tab="Types, newtypes, & doctests"
DesignMatrix: TypeAlias = npt.ArrayLike
"""Shape ``(n_samples, n_features)``. Anything ``indexable`` accepts."""

PerSample: TypeAlias = npt.ArrayLike
"""Shape ``(n_samples,)``."""

Targets: TypeAlias = PerSample | None
GroupLabels: TypeAlias = PerSample

RowIndices: TypeAlias = np.ndarray[tuple[int], np.dtype[np.intp]]
"""Row positions, in ascending order."""

TrainTest: TypeAlias = tuple[RowIndices, RowIndices]
"""Train first, then test."""


def split(
	self,
	X: DesignMatrix,
	y: Targets = None,
	*,
	groups: GroupLabels,
) -> Iterator[TrainTest]:
	"""Hold out one group per split.

	>>> X = np.zeros((4, 2))
	>>> groups = np.array([1, 1, 2, 2])
	>>> def folds(**kw):
	...     return [(a.tolist(), b.tolist())
	...             for a, b in LeaveOneGroupOut().split(X, **kw)]
	>>> folds(groups=groups)
	[([2, 3], [0, 1]), ([0, 1], [2, 3])]

	>>> folds(groups=groups) == folds(y=np.arange(4), groups=groups)
	True

	>>> next(LeaveOneGroupOut().split(X, y=np.arange(3), groups=groups))
	Traceback (most recent call last):
		...
	ValueError: Found input variables with inconsistent numbers of samples: [4, 3, 4]
	"""
	return super().split(X, y, groups)
```

```python tab="PEP 727"
def split(
	self,
	X: A[
		npt.ArrayLike,
		Doc("Shape ``(n_samples, n_features)``. Anything ``indexable`` accepts."),
	],
	y: A[
		npt.ArrayLike | None,
		Doc("Shape ``(n_samples,)``."),
	] = None,
	*,
	groups: A[
		npt.ArrayLike,
		Doc("Shape ``(n_samples,)``."),
	],
) -> A[
	Iterator[tuple[RowIndices, RowIndices]],
	Doc("Train first, then test."),
]:
	"""Hold out one group per split.

	>>> X = np.zeros((4, 2))
	>>> groups = np.array([1, 1, 2, 2])
	>>> def folds(**kw):
	...     return [(a.tolist(), b.tolist())
	...             for a, b in LeaveOneGroupOut().split(X, **kw)]
	>>> folds(groups=groups)
	[([2, 3], [0, 1]), ([0, 1], [2, 3])]

	>>> folds(groups=groups) == folds(y=np.arange(4), groups=groups)
	True
	"""
	return super().split(X, y, groups)
```

```python tab="Structs for input -> output"
class GroupSplit(NamedTuple):
	X: npt.ArrayLike
	"""Shape ``(n_samples, n_features)``. Anything ``indexable`` accepts."""
	groups: npt.ArrayLike
	"""Shape ``(n_samples,)``."""
	y: npt.ArrayLike | None = None
	"""Shape ``(n_samples,)``."""


type RowIndices np.ndarray[tuple[int], np.dtype[np.intp]]
"""Row positions, in ascending order."""


class Fold(NamedTuple):
	train: RowIndices
	test: RowIndices


def split(self, inputs: GroupSplit, /) -> Iterator[Fold]:
	"""Hold out one group per split.

	>>> X = np.zeros((4, 2))
	>>> groups = np.array([1, 1, 2, 2])
	>>> for fold in LeaveOneGroupOut().split(GroupSplit(X, groups)):
	...     print(fold.test)
	[0 1]
	[2 3]
	"""
	return super().split(inputs.X, inputs.y, inputs.groups)
```

:::

<span class="pull-quote">The code is the documentation.</span>

### Code Comments

Because code comments exist in a channel outside of the program itself, they are subject to taste and culture. Shortly after joining a new company, my manager said *"Comments are future lies."* Back then it came across as a pragmatic perspective -- don't overspecify -- won through years of experience across diverse teams. The code comments that drift from the code and become lies sow confusion, and while wrong comments may not be "future _bugs_", they are certainly future annoyances.

Fast forward again to today, the summer of 2026, and I think that the saying should be:

<span class="pull-quote">"Comments are future context rot."</span>

And that context rot will likely cause bugs because judgement is no longer held by a meticulous maintainer but instead a stochastic agent easily swayed by an overspecified code comment, perhaps written by an LLM itself.

So you see that I am not going to let code comments escape from their category without a fight; comments are prose and we must treat them as such. Before you navigate away muttering "heretic..." under your breath, let's make some definitions, because I think that my point of view is quite mainstream among professional programmers.

Of course, not all code comments are equal, and I'm putting forward this hierarchy of how worthy they are to exist within a code base.

> [!NOTE] Terminology
>
> - _doctest_: a program that executes example code
> - _docstring_: structured code comment supported by a language
> - _inline comment_ or _comment_: any code comment that is not a docstring
> 
> The terms _doctest_ and _docstring_ originate from Python and are used to describe equivalent attributes of all languages. These particular terms are chosen for their clarity and ubiquity.

**Doctests**

Doctests are embedded within prose but they are _not prose_, they are not "code without a program", and they should be used always; no notes 💅. For the uninitiated -- oh, how exciting! -- doctests are example code in a docstring, or other prose, that are executable. They have their origins in Literate Programming (citation needed) and the modern design is lead by Python's introduction of the builtin [`doctest`](https://docs.python.org/3/library/doctest.html) module [in 2001](https://docs.python.org/3/whatsnew/2.1.html). Since then, other languages (or libraries), have added support in C++, Haskell, Elm, Rust, Elixir, and more. (citation wikipedia doctest)

TODO: establish through-line that the reason these are acceptable is because they are checkable. An LLM can "check its work". TODO: add section on epistimology

**Docstrings**

Docstrings _are prose_, but their syntax is narrowly defined in ways that enable programmatic capabilities. Some common examples include editor hints, editor linking (in-editor hyperlinks to other `<file>:<line>`), and pretty documentation generation (like [rustdoc](https://doc.rust-lang.org/rustdoc/what-is-rustdoc.html)).

Docstrings are valuable; they enable fluent navigation of code, the generation of pretty, publishable, documentation, as well as a place for the programmer -- not an LLM -- to explain how public types and functions are meant to be used, with examples in doctest blocks as verification. Indeed, docstrings are (usually) required to enable doctests, and it is perfectly reasonable for the doctest to be the only thing contained within the docstring.

TODO: do we well-enough cover that docstrings that violate SSOT? Can be avoided with good names and types.

 **Inline Comments**

Inline comments are prose that is ignored by the compilers/interpreters/linters. I will be putting forward the position that they are rarely justified, and actively harmful, especially in the LLM-generated code era.

<hr>
<br>

Serendipitously, Jon Gjengset published a post, [On comments](https://blog.helsing.ai/posts/on-comments/), on August 7th 2026, just a few weeks before publication of this post. I recommend jumping to that now since it establishes some principles that Gjengset and I agree on, but also many that I will be arguing against, with urgency. Let's begin with common ground: when we need to communicate in prose, we should answer **_"Why?"_, not _"What?"_**.

Gjengset gives nine examples of inline code comments justifying some aspect of the code. I'll add: in the era of LLMs, those explanations can help to avoid tedious relitigation with every agent that comes upon it!

1. **TODOs**: why something is incomplete
2. **References**: why the code has this shape
3. **Correctness**: why the steps produce the outcome (consider mutex)
4. **Hard-learned lessons**: why the workaround is needed
5. **Rationale for constants**: why this value is chosen
6. **Load-bearing choices**: why this invariant must hold
7. "**Why not X"**: why not X alternative
8. **Intentional trade-offs**: why X over Y

The last one is not a _why_, which we will discuss later, in specificity:

9. **Algorithm outlines**: _what_ and/or _how_ this algorithm works (the _why_ overlaps with the first 8 examples)

Examples 1 - 8 are places where prose is required because they are inexpressible in the programming language itself -- they originate from a different domain entirely. For example "why something is incomplete" may be a business decision; "references" and "tradeoffs" may be grounded by institutional knowledge; "load-bearing choices" may be made due to requirements given by stakeholders.

Where Gjengset and I diverge is in the chosen _channel_ for this prose; Gjengset is providing broad encouragement for that channel being _inline comments_, something I will concede for only the most critical examples, and suggest other channels as much as possible. For example, sometimes inline comments are justified by severity of absence and code convention itself, like Rust's `// SAFETY:` prose. Rust is not always capable of providing safety AND performance, so it provides the `unsafe { }` block escape hatch -- "out of the fryer and into the frying pan" (the frying pan is C) -- and encourages that the safety of the unsafe block be documented in this _external channel_; an unverifiable (TODO link Miri, or is it Kani?) inline comment explaining what safety the unsafe block has and _why Rust cannot express it_. Which is all to say that it is possible to write safe, unsafe Rust, just like it is possible to write safe C; it needs a programmer's reasoning and intuition.

Before I suggest alternative channels and the coercion of agent compliance, let's explore the channels already discussed that are _usually_ more appropriate than inline comments: the language itself -- its syntax, type system, doctests and docstrings. Indeed it's another point of agreement between Gjengset and I:

> <span class="quote-mark" aria-hidden="true">&ldquo;</span>Hopefully it goes without saying that you should avoid writing code with such invisible invariants if at all possible (eg, using types in languages with expressive type systems). And that having good assertions and testing is important to catch things like this. After all, sometimes people don't read comments even if they're perfectly placed and phrased. But sometimes the best we can do is a strategically placed comment.
>
> <cite>Jon Gjengset (["On comments", helsing.ai, 2026-08-07](https://blog.helsing.ai/posts/on-comments/))</cite>

Unfortunately, the given examples are demonstrably not "the best we can do" because they do not take advantage of the features that would harbor them in the language rather than set them adrift in a sea of prose.

**Types**

> we must collect into a BTreeSet here as the code below assumes that iteration is ordered
>
> these kinds of load-bearing code invariants are vital to write down. Without them, an innocent developer may come along much later and swap the BTreeSet for a HashSet to improve performance
>
> <cite>Jon Gjengset (["On comments", helsing.ai, 2026-08-07](https://blog.helsing.ai/posts/on-comments/))</cite>

Prose is the wrong channel because we don't need Rust to "assume" anything about the types. We can make the following improvements:

- Remove "This map's key is really (Tag, Key, requesting_shard)" in favor of self-documenting types
- Remove "Buffered upquery responses waiting for more replay pieces" in favor of its already expressive type name

:::tabbed-code

```rust tab="Original"
/// Buffered upquery responses that are waiting for
/// more replay pieces.
///
/// Stored as a btreemap so that when we iterate, we
/// first get all the replays of one tag, then
/// all the records of another tag, etc. This lets us
/// avoid looking up info related to the same tag more
/// than once. By placing the upquery key in the
/// btreemap key, we can also effectively check the
/// replay pieces for all values of `requesting_shard`
/// (the `usize`) if we do find a key match for an
/// update.
///
/// This map's key is really (Tag, Key, requesting_shard)
replay_pieces: BTreeMap<
	(Tag, Vec<DataType>, usize),
	ReplayPieces
>,
```

```rust tab="Suggested"



/// Upquery key: one value per key column, in output column order.
type Key = Vec<DataType>;

/// Index of the downstream shard that issued the upquery.
#[derive(Clone, Copy, PartialEq, Eq, PartialOrd, Ord, Debug)]
struct RequestingShard(usize);

/// Ordered so iteration groups by tag, then by key, then by
/// requesting shard. Grouping by tag lets us look up per-tag
/// info once per group; grouping by key lets one key match
/// serve every `RequestingShard` waiting on it.
replay_pieces: BTreeMap<
	(Tag, Key, RequestingShard),
	ReplayPieces
>,
```

:::

> [!TIP] Structs self-document better than anonymous tuples
>
> <details><summary>Boop!</summary>
> ```rust
> #[derive(Clone, PartialEq, Eq, PartialOrd, Ord, Debug)]
> struct ReplayKey {
>   tag: Tag,
>   key: Key,
>   requesting_shard: RequestingShard,
> }
> ```
> </details>
> 

**Constants**

> We've all read (and, let's be honest, written) code like this:
> ...
> ```ini
> max_packet_size = 1492
> ```
> ...
> But do you remember why the max packet size was 1492? Was it required for correctness?
> ...
> For constants like these (often called "magic numbers"), a comment explaining what the constant represents (if it doesn't have a name already), how it was chosen, and the consequences of changing it, is usually warranted. Sometimes, merely giving the constant a name is sufficient, whereas other times several paragraphs about testing methodology may be worthwhile. Use your judgement!
> 
> <cite>Jon Gjengset (["On comments", helsing.ai, 2026-08-07](https://blog.helsing.ai/posts/on-comments/))</cite>

Agreed, and my judgement is that the constant should be tied to the protocol using expression of the language itself.

```rust
#[derive(Clone, Copy, PartialEq, Eq, PartialOrd, Ord)]
pub struct Mtu(u16);

const ETHERNET_RFC_894_MTU: Mtu = Mtu(1500);
const PPPOE_OVERHEAD: u16 = 8;
const MTU_PPPOE: Mtu = Mtu(EETHERNET_RFC_894_MTU.0 - PPPOE_OVERHEAD);
```

I'm OK with code comments that I have written or reviewed, and have a very narrow purpose, such as helping users understand how to use an API.

Mostly, I don't think code needs to have comments because they are commonly a dangerous SSOT violation, and I can finally describe an alternative that works with-or-without LLMs.

TODO: Another beat. Carefully written prose interleaved with code assumes that we are still in the era of "carefully written code" or "a software engineer only writes 50 lines of code a day". I don't think people will argue with this. So now, if we don't have that careful pace, with meticulously crafted prose and thorough peer review, should we keep up the same practices. I am arguing no, we need more sophisticated languages that provide the deterministic guard rails for generative programming.

I've got some preliminary numbers here. And it feels right. I've been feeling like "I" write 3,000 lines a day. Lately it's been bloated by unattended "review loop" runs that I am experimenting with via code-review (link), but that is exactly the kind of pace that we're seeing right now. I have to say that I feel strange sense of shame about it; that I couldn't possibly vouch for it all, review it all. And to be fair, the vast majority it is on my own personal OSS projects, not professional work, so I am putting only my credibility, not my job, in peril. But that's what this article is about. How to enforce quality with such a pace!

```
Here they are.

Headline

┌──────────────────────┬──────────────────────────────────────────────────────┐
│                      │                                                      │
├──────────────────────┼──────────────────────────────────────────────────────┤
│ Commits              │ 974 (826 on default branches)                        │
├──────────────────────┼──────────────────────────────────────────────────────┤
│ PRs opened           │ 247 — 199 merged, 48 still open                      │
├──────────────────────┼──────────────────────────────────────────────────────┤
│ Code written         │ 108,836 additions / 29,226 deletions = 138,062 churn │
├──────────────────────┼──────────────────────────────────────────────────────┤
│ Raw churn incl. junk │ 184,198                                              │
├──────────────────────┼──────────────────────────────────────────────────────┤
│ Active days          │ 29 of 31, mean 33.6 commits/active day               │
└──────────────────────┴──────────────────────────────────────────────────────┘

By org

owner                     PRs    code +   code -  code churn  raw churn
JPHutchins                205    62,199   14,118      76,317     87,543
client-1                    8    28,939   10,322      39,261     51,600
client-2                   17     9,171    2,615      11,786     16,212
client-3                   11     8,321    1,825      10,146     27,947
s-zeng                      1         0      299         299        532
intercreate                 2        85       11          96         96
pyserial                    1        85       11          96         96
zephyrproject-rtos          1        36       25          61         61
makerspet                   1         0        0           0        111

client-1 is the density outlier — 8 PRs carrying 39k lines, ~4,900 per PR. And client-3 is where the junk concentrates: 10,146 code lines out of 27,947 raw, because that generated netlist lives there.

Top repos

client-1/client-1-project-1       5 PRs    34,942
JPHutchins/salix                 55 PRs    33,650
JPHutchins/code-review           49 PRs    17,161
JPHutchins/jphfmt                62 PRs    10,823
JPHutchins/camas                 22 PRs     9,480
client-2/client-2-project-1       6 PRs     8,410
client-3/client-3-project-1      10 PRs     6,623
JPHutchins/dhall-python          10 PRs     4,731

jphfmt has the most PRs (62) but a third of client-1-project-1' lines from 5 — tight iterative loop vs. big drops.

By language

.py     596 files    55,392 +   12,640 -   68,032   49.3%
.c      252 files    17,686 +    7,006 -   24,692   17.9%
.ts     307 files    16,062 +    2,760 -   18,822   13.6%
.rs     214 files    13,503 +    4,058 -   17,561   12.7%
.h       85 files     2,150 +      430 -    2,580    1.9%
.tsx     36 files     1,304 +      902 -    2,206    1.6%
.dhall  379 files       884 +    1,196 -    2,080    1.5%

Python is half your month. .dhall is the interesting one — 379 files touched for only 2,080 lines, and net negative. Lots of small edits across a wide surface.

PR size

Median 243 lines, mean 772 — so the mean is a lie told by three PRs over 5k.

tiny  <50        41 PRs
small 50-200     69 PRs
medium 200-1k   100 PRs   <- the real center of gravity
large 1k-5k      34 PRs
huge  >5k         3 PRs   (largest: 50,921)

Cadence

2026-07-31 Fri 148 ████████████████████████████████████████
2026-08-15 Sat 115 ███████████████████████████████
2026-08-04 Tue  84 ███████████████████████
2026-08-14 Fri  67 ██████████████████
2026-08-16 Sun  51 ██████████████

By weekday — Friday and Saturday are your heaviest, Wednesday your lightest:

Mon   85 ██████████████
Tue  160 ███████████████████████████
Wed   64 ███████████
Thu   96 ████████████████
Fri  267 █████████████████████████████████████████████
Sat  204 ██████████████████████████████████
Sun   98 █████████████████

Only two zero days: Jul 25 and Aug 2, both weekends. Peak hours are 16:00–19:00 UTC with a long tail past midnight — though those are the timezone offsets as recorded in the commits, so read them as UTC, not as your local clock.
```

TODO: this section is boring and should be an appendix or something. Move on directly to the "sampling theory" concept of WHERE to put the new wealth of prose where it can't do further harm.

First, an example of harmful code comments so that it's clear _I am not f#$&ing around_.

> I am using python & docstrings as an example, but all programming languages share these features.

### File Level

```python
"""BLE transport module.

This module provides an async context manager `connection` that
provides a safe way to manage connection lifecycle. Use of 
`Transport` itself would required careful try/finally blocks.
The `Transport` class itself has 2 required arguments...
```
These comments create the unacceptable maintenance burden of needing to restate the contents of the module in the module docstring. The contents of the module are known. It's what's in the file 🤦‍♀️. Specificity should never be in prose, so this -- or nothing at all -- would be acceptable:
```python
"""BLE transport module."""
```

### Type Level

Docstrings, _if needed_, should be tightly coupled to the field, not the container, to mitigate the risk of drift when fields are edited.

### Function Level

Docstrings, _if needed_, should be tightly coupled to the parameters themselves. Function level docstrings should be vague enough that they are not falsifiable as the function is edited. Specifically, it should never say the name of type of a parameter or the type of output. The real documentation for the function is the code contained within the function, but a comment may be necessary to explain _why_ something is done, or _how_ users should use the function.

When possible -- if the language supports it -- docstrings should have examples under test. It's beautiful because it allows writing type-safe, statically analyzed, runtime checkable documentation. LLMs are very good at writing them and SSOT violations are mostly mitigated deterministically.

Here's an example of some uncheckable SSOT violations from a [numpy function](https://github.com/numpy/numpy/blob/87310db7f2a791b4a4e8503d4111359d85052cd4/numpy/matrixlib/defmatrix.py#L36-L70):
```python
def asmatrix(data, dtype=None):
	"""
	Interpret the input as a matrix.

	Unlike `matrix`, `asmatrix` does not make a copy if the input is already
	a matrix or an ndarray.  Equivalent to ``matrix(data, copy=False)``.

	Parameters
	----------
	data : array_like
		Input data.
	dtype : data-type
	   Data-type of the output matrix.

	Returns
	-------
	mat : matrix
		`data` interpreted as a matrix.

	Examples
	--------
	>>> import numpy as np
	>>> x = np.array([[1, 2], [3, 4]])
	>>> m = np.asmatrix(x)
	>>> x[0,0] = 5
	>>> m
	matrix([[5, 2],
			[3, 4]])
	"""
	return matrix(data, dtype=dtype, copy=False)
```
Numpy uses doctests which is awesome! That last line is an _assertion_, run in the test suite, that `m == matrix([[5,2], [3,4]])`, demonstrating that there is no copy and `m` is holding a mutable ref to `x`. Yet, the docstring has many SSOT violations that are redundant and uncheckable, therefore creating surface area for drift. Some portions are especially egregious, done just for the sake of useless ceremony, such as naming the the return value `mat`, which is an untyped "matrix", I guess? `date : array_like Input data.`... yeahhhh, no shit? Here's an improved version.
```python
def asmatrix(data: ArrayLike, dtype: DTypeLike | None = None) -> _Matrix:
	"""Equivalent to ``matrix(data, copy=False)``.

	>>> import numpy as np
	>>> x = np.array([[1, 2], [3, 4]])
	>>> m = np.asmatrix(x)
	>>> x[0,0] = 5
	>>> m
	matrix([[5, 2], [3, 4]])
	"""
	return matrix(data, dtype=dtype, copy=False)
```
> [!NOTE] Author's Note
>
> You could (pedantically) argue that the leading prose is made unnecessary by the `doctest`. I would, but I also would have made the behavior that the `doctest` is showing more clear. And I'm trying not to scare people off with how strict my rules are... ultimately this kind of thing must always be up to the programmer's judgement.
>
> Also, I'm not picking on `numpy` -- it's really old and I don't envy the maintenance effort of adding all the static typing!
>
> I also know how docs are generated from the docstrings, Python doc string "standards", etc. But, those generated docs, when they rely on uncheckable prose -- yep, you guessed it -- are a dangerous SSOT violation.






