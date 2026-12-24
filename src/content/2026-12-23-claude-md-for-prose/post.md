---
title: "CLAUDE.md Fights LLM Doc-slop"
author: JP Hutchins
date: 2026-12-23
tags: [rant, llm, "Claude Code", agent, harness, ai, prose]
preview: "I've had success in limiting the amount of prose that agents add to repositories by giving them alternative places to store context."
---

:::drop-cap
I began writing a rant about the creeping effects of LLM-written prose in early August of 2026. By then, I had already been using an earlier version of the CLAUDE.md discussed here for a few months, and I was quite happy with the state of my agentic workflows and the quality of the code being produced. The catalyst for publishing my ideas on the subject came as I took over an unstaffed project for one of my company's clients. This project had LLM-generated specification documents (from `/plan` or [grilling](https://www.aihero.dev/skills-grilling), techniques that I support) scattered across our client's ticketing and documentation systems, and committed to the repository in what can best be described as a "vibe-coded" python implementation. The requirements and design were fragmented and duplicated in four places: the ticket, the published documentation, the specification documents committed to the repository, and the implementation itself. Appalled, I realized that this was a logical, but not inevitable, progression in agentic workflows; perhaps it was hastened by programmers' adoption of spec-driven development. But how could I be responsible for these disparate tomes of dense, insufferable, claudish prose? How could I have confidence that the program, written as the ineloquent slop that the "stop looking at the code" crowd craves, met the requirements? Did the architecture -- _was there a design?_ -- provide a firm foundation for the deliverable milestones?
:::

At the time, I felt that the rot caused by bloated LLM-written prose's contamination of software was urgent, so I began writing about it. Over weeks, I began to see that what had started as a rant was revealing a nuanced thesis that deserved support from a much longer paper. Which, in turn, brought the need for more research, reading, citations, and editing. And, so it goes: that paper, a manifesto against specifications, documentation, and code comments, remains in draft. But, it's long past time to share the approach that has been working(-ish) for me this past year. This time, properly as a _rant_.

The aforementioned paper will illuminate the dangers of prose and present my "Sampling Theory of Prose", but for now, until that paper is published (I'll update this post when it is), you must accept (or at least tolerate) the following statements as axiomatic:


<style>
	#llm-axioms {
		border: 2px solid;
		border-color: var(--turquoise);
		padding-top: 1em;
		margin-bottom: 1em;
	}
</style>

<div id="llm-axioms">

1. LLMs cannot know,[^1] understand,[^2] or _prove_[^3] anything.
2. The limitations imposed by **1.** are mitigated by agent harnesses;[^4] their ability to execute deterministic experiments such as tests, analysis, and proofs[^5], enables LLMs to make repeatable and traceable "decisions".[^6]
3. Prose is uncheckable[^7] by **2.** and therefore its use in a repository[^8] should be limited,[^9] and subject to the engineer's discretion, authoring, and approval.[^10]

</div>

[^1]: ["Talking About Large Language Models"](https://arxiv.org/abs/2212.03551), Murray Shanahan, 2022. arxiv.org. Retrieved 2026-12-22. "A bare-bones LLM doesn't 'really' know anything because all it does, at a fundamental level, is sequence prediction."

[^2]: ["Climbing towards NLU: On Meaning, Form, and Understanding in the Age of Data"](https://aclanthology.org/2020.acl-main.463/), Emily M. Bender and Alexander Koller, 2020. aclanthology.org. Retrieved 2026-12-22. "In this position paper, we argue that a system trained only on form has a priori no way to learn meaning."

[^3]: ["LLMs Can't Plan, But Can Help Planning in LLM-Modulo Frameworks"](https://arxiv.org/abs/2402.01817), Subbarao Kambhampati et al., 2024. arxiv.org. Retrieved 2026-12-22. "We argue that auto-regressive LLMs cannot, by themselves, do planning or self-verification (which is after all a form of reasoning) [...]"

[^4]: ["Harness engineering for coding agent users"](https://martinfowler.com/articles/harness-engineering.html), Birgitta Böckeler, 2026. martinfowler.com. Retrieved 2026-12-22. "Computational - deterministic and fast, run by the CPU. Tests, linters, type checkers, structural analysis. Run in milliseconds to seconds; results are reliable."

[^5]: ["The stochastic parrots have apparently proved the Riemann Hypothesis"](https://scottaaronson.blog/?p=10344), Scott Aaronson, 2026. scottaaronson.blog. Retrieved 2026-12-22. "I note that, so far, not one of the AI results with Lean certificates has needed to be retracted (while several without Lean certificates have needed to be)."

[^6]: ["Lean verification of the Riemann Hypothesis"](https://leanprover-community.github.io/blog/posts/riemann-hypothesis/), Lean FRO and the Mathlib Initiative, 2026. leanprover-community.github.io. Retrieved 2026-12-22. "By now, dozens of people have reported correct compilation of the codebase, reproducing the same raw proof export file."

[^7]: ["DocPrism: Multi-lingual Detection of Incorrectness Inconsistencies between Code and Documentation"](https://arxiv.org/abs/2511.00215), Xiaomeng Xu et al., 2025. arxiv.org. Retrieved 2026-12-22. "Plain use of LLMs for this task yields unacceptably high inconsistency flag rates [...] DocPrism maintains a low flag rate of 17%, and achieves a precision of 0.63 without performing any fine-tuning."

[^8]: ["Software Documentation Issues Unveiled"](https://emadpres.github.io/pdfs/icse2019.pdf), Emad Aghajani et al., 2019. ICSE 2019. Retrieved 2026-12-22. "Up-to-dateness problems account for 39% of issues related to documentation content."

[^9]: ["Documentation Best Practices"](https://google.github.io/styleguide/docguide/best_practices.html). google.github.io. Retrieved 2026-12-22. "A small set of fresh and accurate docs is better than a large assembly of 'documentation' in various states of disrepair."

[^10]: ["LLVM AI Tool Use Policy"](https://llvm.org/docs/AIToolPolicy.html). llvm.org. Retrieved 2026-12-22. "Contributors must read and review all AI-generated code or text before they ask other project members to review it. The contributor is always the author and is fully accountable for their contributions."

I already opposed code comments and over-documentation before the introduction of generative AI. LLMs simply lowered the cost of mixing prose with your code to near-zero. Consider: code comments and documentation are commonly taught as a "best practice", yet, in practice, that task is often deprioritized[^11] because engineering labor is scarce and businesses don't especially care how your CS prof would have graded your PR. Further, experienced programmers have been bitten by reading documentation or code comments that are _wrong and wasted time_, and it may even become company culture that prose should be limited. Not because of a concern that the prose may be wrong when it's written, but because nothing -- other than code review and discretion (more labor) -- is available to check that the prose has been _maintained_.

[^11]: ["Open Source Survey"](https://opensourcesurvey.org/2017/), GitHub, 2017. opensourcesurvey.org. Retrieved 2026-12-22. "Incomplete or outdated documentation is a pervasive problem, observed by 93% of respondents, yet 60% of contributors say they rarely or never contribute to documentation."

> [!NOTE] The Sampling Theory of Prose
> 
> Like a discrete sample of a continuous signal, prose corresponding to code is only representative of the code at that singular point in revision history. Git commit messages[^18] provide the perfect means of attaching prose to that discrete moment instead of blurring it across history.

You might wonder where the specification, comments, and documentation go? They go to the abstraction layers provided by the programming language and the design patterns available to all; ignorance of which leads to what the Linux style guide calls "badly written code". 

> [!QUOTE]
> NEVER try to explain HOW your code works in a comment: it's much better to write the code so that the working is obvious, and it's a waste of time to explain badly written code.
>
> <cite>[Linux kernel coding style](https://www.kernel.org/doc/html/latest/process/coding-style.html), kernel.org</cite>

The specification [IS the code](https://web.archive.org/web/20260521130335/https://www.commitstrip.com/en/2016/08/25/a-very-comprehensive-and-precise-spec/), comments are not necessary because the code is expressive, and internal documentation is less valuable than the contracts that the type (or even effect-) system[^12] can express because those types are verified deterministically.[^13] I consider losses of clarity a combined defect of **1.** my limited capabilities as a programmer, **2.** flaws of the programming language, and **3.** the eternal, but beautiful, wait for new programming language principles. Point **3.** is quite important; it acknowledges that our programming languages are at all moments worse than they will ever be. The gap between what we can _design_ and what we can _code_ is what justifies the use of prose to record the reasoning or proof that cannot _yet_ be expressed by the language itself. For example, I think threads are a bad abstraction[^14] for a bad, lazy design,[^15] but I use them anyway because it's what I've got, and _if I'm using them in an unsafe language_, some prose is necessary[^16] to explain "why this mutex is needed", or "why this one is _not_".

[^12]: ["An empirical study on the impact of static typing on software maintainability"](https://doi.org/10.1007/s10664-013-9289-1), Stefan Hanenberg et al., 2014. Empirical Software Engineering. Retrieved 2026-12-22. "This paper describes an experiment that tests whether static type systems improve the maintainability of software systems, in terms of understanding undocumented code, fixing type errors, and fixing semantic errors. The results show rigorous empirical evidence that static types are indeed beneficial to these activities, except when fixing semantic errors."

[^13]: ["Communicating in Types"](https://www.youtube.com/watch?v=SOz66dcsuT8), Kris Jenkins, GOTO 2024. youtube.com. Retrieved 2026-12-22. "These days they form a sub-language that helps us express ideas about software clearly & succinctly. A true design language." See also ["Types As Design Tools"](https://www.youtube.com/watch?v=6mUAvd6i4OU), Kris Jenkins, 2016.

[^14]: ["The Problem with Threads"](https://www2.eecs.berkeley.edu/Pubs/TechRpts/2006/EECS-2006-1.html), Edward A. Lee, 2006. eecs.berkeley.edu. Retrieved 2026-12-22. "They discard the most essential and appealing properties of sequential computation: understandability, predictability, and determinism."

[^15]: ["Trio: Async concurrency for mere mortals"](https://www.youtube.com/watch?v=oLkfnc_UMcE), Nathaniel J. Smith, PyCon 2018. youtube.com. See also ["Notes on structured concurrency, or: Go statement considered harmful"](https://vorpus.org/blog/notes-on-structured-concurrency-or-go-statement-considered-harmful/), Nathaniel J. Smith, 2018. vorpus.org. Retrieved 2026-12-22. "The popular concurrency primitives – go statements, thread spawning functions, callbacks, futures, promises, ... they're all variants on `goto`, in theory and in practice."

[^16]: With `--strict`, the Linux kernel's patch checker flags mutex definitions that have no comment: [`checkpatch.pl`](https://github.com/torvalds/linux/blob/453cf5ed1430f5943f319719d9e0136dddd0f75a/scripts/checkpatch.pl#L6767-L6773). github.com/torvalds/linux. Retrieved 2026-12-22. "$1 definition without comment"

If you cannot understand the program without prose, it's because of poor code quality, your own shortcomings, or the constraints of the programming language itself.

Fortunately, analogous to your ability to design and understand a program, LLMs are also able to interpret the program from the code alone.[^17]

[^17]: ["Testing the Effect of Code Documentation on Large Language Model Code Understanding"](https://aclanthology.org/2024.findings-naacl.66/), William Macke and Michael Doyle, 2024. aclanthology.org. Retrieved 2026-12-22. "We show that providing an LLM with 'incorrect' documentation can greatly hinder code understanding, while incomplete or missing documentation does not seem to significantly affect an LLM's ability to understand code."



[^18]: ["Submitting patches: the essential guide to getting your code into the kernel"](https://www.kernel.org/doc/html/latest/process/submitting-patches.html). kernel.org. Retrieved 2026-12-22. "The text should be written in such detail so that when read weeks, months or even years later, it can give the reader the needed details to grasp the reasoning for why the patch was created."

Here are the anti-LLM-doc-slop excerpts from my otherwise brief CLAUDE.md. It acknowledges the necessity of prose as context for humans and LLMs and introduces the concept of "human readers" and "LLM readers", illustrating how the LLM should write for each. Committed prose is strongly discouraged, and alternative context storage locations are provided. In the future, I may add a clause prohibiting agents from writing anything in user-facing prose docs like README.md, not because what it writes is _wrong_, but because it's _unreadable rubbish_, and that's worse.

> Ellipsis (...) is used to indicate that content unrelated to this post was cut.[^19] The item about `/code-review --include-nits` is essential because otherwise your `/code-review` passes may not raise violations.

[^19]: If you're curious, the rest of my CLAUDE.md is mostly instructions that get the agent to approximately write the same code that I might have written; lessons slowly learned from ESC -> ALL CAPS!!! conversations.

<style>
	#claude-md {
		border: 2px solid;
		border-color: var(--turquoise);
		padding-top: 1em;
		padding-left: 10px;
		padding-right: 10px;
		margin-bottom: 1em;
	}
	#claude-md-title {
		text-align: center;
		text-decoration: underline;
	}
</style>

<div id="claude-md">

<div id="claude-md-title">Excerpts from my global CLAUDE.md</div>

...

There are a few general guidelines that apply to all programming languages:

...

1. Do not add redundant comments to code, and do not remove existing comments from code 
   - Docstrings can follow the conventions established in the code base.
   - Inline comments should be avoided. Necessity of inline comments implies that the code is not expressive and therefore deficient in the first place. Do not remove existing inline comments.
   - Docstrings and comments should never be redundant with the source code, that is a violation of SSOT. The source code is the SPEC, not the docstring.
   - Usage examples in docstrings should be run as tests for languages that natively support it, python and rust, for example.
   - Docstrings SHALL NEVER restate what the code already clearly states. This is LLM slop, and an unmaintainable violation of SSOT. If docstrings are SPECIFIC, then those specifics must be TESTABLE and under the repository's test system (e.g. python doctest, rust rustdoc, big linters). Otherwise, docstrings must be vague enough that they do not violate SSOT with the source code.
   - See [How to Avoid Code Comments](#how-to-avoid-code-comments) for details on what to do instead.

...


And some concepts that apply to every repository:

...

7. Pass `--include-nits` to every `/code-review`. Every level below `max` otherwise hides violations of this file.

...

<h2 id="how-to-avoid-code-comments">How to Avoid Code Comments</h2>

Excess prose existing within the code base is a critical failure and classified as LLM Doc-Slop. Here are some ways to avoid this dangerous SSOT violation:

IMPORTANT: do not remove existing comments unless explicitly asked to do so.

1. Self-documenting types with verbose names and fields
2. Verbose variable names
3. Helper functions that clarify intent (careful — it is possible to make the code less readable by having too many single-use helpers!)
4. Unit tests that demonstrate why something was done with positive and negative cases — unit tests are allowed to have some (not much) extra prose as long as it is tightly coupled to the code
5. Doctests (testable docstrings, e.g. in python and rust)
6. IMPORTANT: And finally, commit messages — commit messages are where the verbose prose ends up when all else fails. Verbose explanations of what was done and why is tied to a concrete instance of the code base. Drift is impossible -- well, squashes and other git history rewrites need to be careful! The commit message can even contain links and citations to external resources - an opt-in context goldmine for future agents and developers.

<h2>LLM Disclosure Template</h2>

You SHALL USE this mandatory markdown aside template when "posting" using the user's (...) auth (e.g. GH issues, PRs, PR comments, Linear, forums, etc) (line ending comments starting with # are not part of the template, but are guidance; template variables are \< \>):

> [!WARNING]
> **LLM Disclosure**
>
> This post was authored by \<model-id\> on behalf of \<user # tag if possible\>. \<1-4 sentence summary of prompt that lead you to post here\>

<h2>Commit Authorship</h2>

All commits made by an LLM agent SHALL contain LLM disclosure:

```
Co-Authored-By: <active-model-id> <noreply@<provider>>
```

Examples:

```
Co-Authored-By: claude-fable-5 <noreply@anthropic.com>
```

```
Co-Authored-By: deepseek-v4-pro <noreply@deepseek.com>
```

<h2>Writing Prose</h2>

Prose is discouraged as it is untestable and free from the constraints of programming languages. However, it is necessary when writing commits, updating Linear tickets, posting PR descriptions, PR issues, or commenting on threads.

<h3>Commit Messages</h3>

Commit messages are a good place to shift metadata and reasoning that would otherwise pollute the code base. The summary line is a good summation for a human reader, and the details can provide long-lived context for LLM agents or human auditing.

<h3>Posts and Comments</h3>

Posts and comments will be consumed by humans and LLM agents. Prose that is too long will be ignored by human readers or only skimmed. But prose that is too brief may lose important context for LLM agents. This is due to a difference in intuition and context. The human reader has intuition and context already, so the verbosity required for a future LLM reader is in conflict with how a human will understand the content. Fortunately, posts create the opportunity to use rich markup to satisfy both readers.

1. A human reader should be presented with something in an "Executive Summary" style that can be ingested quickly. Target is under a 1 minute read time, but more may be necessary depending on complexity.
2. Rich markup is used to collapse the verbose context that an LLM reader requires. I will give the examples of what is possible with GFM, but try to use the features of the markup format that is available to you. The details can be put within `<details>` blocks. For even more human-reader ergonomics, `<details>` can be nested within markdown or GFM asides. (AFAICT, asides cannot be within `<details>`).
3. Always use verified citations and/or quotes with citations. This is a great way to give the reader the option of more context without presenting a wall of text.

</div>

It's far from perfect, but I have been happy that this has restrained the LLM's proclivity for verbosity this past year, and I'm sure that it will continue to evolve as models change, workflows evolve, and programming languages improve or are supplanted.

<style>
	dinkus {
		display: block;
		text-align: center;
		margin: 1rem 0;
		line-height: 10px;
	}

	dinkus::before {
		content: "*";
	}

	dinkus::after {
		content: " * *";
}
</style>

<dinkus></dinkus>

So, what came of the project that first motivated me to write on this subject? I dropped the existing specifications and code but kept the original deliverables as the canonical requirements. From those, I rewrote the broadest architectural specifications using [grilling](https://www.aihero.dev/skills-grilling). Those design specifications were made durable in Linear (any ticketing system would work), and its host issue became the root of a tree of sub-issues. In turn, each sub-issue was grilled and updated with its own, much more precise, specification. Hosting on Linear allowed humans and LLMs alike to audit decision history and to keep track of overall project status. Durable specifications available to the entire organization made handoffs to other engineers and their agents seamless, and lowered the risk of missing context that an LLM is likely to "guess at". The initial project phase was completed and the software continues to adapt to new requirements. It is now deployed in continuous integration where it orchestrates hardware-in-the-loop (HIL) testing across hardware and firmware version permutations of a group of interconnected consumer products.

> [!WARNING] LLM Disclosure
> 
> An LLM (Claude Code + Opus 5.6 + Sonnet 5.6) was used to gather, write, and verify citations. I have verified the quotes and links myself.