---
title: "AI & Programmers: Three Philosophies"
author: JP Hutchins
date: 2026-12-13
tags: [rant, ai, llm]
preview: "This post explores three distinct philosophies about the present and future role of agentic AI in software: those that think it will never be useful, those that use it as a tool, and those that believe it represents a paradigm shift for the construction of programs."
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

I've noticed lately that programmers' philosophies about the role of agentic AI in software are splitting into three camps: those that think it is not useful for writing programs, those that believe it represents a paradigm shift capable of replacing programming languages entirely, and those that use it as a tool. Let's call them the __Skeptics__, the __Believers__, and the __Users__.

Of course, these are broad categories containing diverse opinions about a rapidly changing technology, and as such there will be many overlapping ideas between the camps. For example, a Skeptic may concede that certain aspects of LLMs are helpful -- perhaps research, code review, rubber-ducky, unit tests, refactoring, code completions, etc. -- while maintaining the stance that LLM-generated programs do not improve program correctness nor their own workflow efficiency. Likewise, a Believer may acknowledge that agentic AI and its harnesses have not _yet_ replaced programming languages, while believing that this will be possible in the future, as evidenced by the proliferation of spec-driven development and vibe-coding. The Users, ideologically in the middle, and arguably passive, will inevitably overlap with both schools of thought, and indeed that's where I am myself.

## Skeptics

> <span class="quote-mark" aria-hidden="true">&ldquo;</span> If productivity has gone up, where is the output?
> 
> ...
> 
> These AI systems are legitimate, fundamental, technological advancements. But, as applied to actual software production and creation, I don't see -- really, as an external observer -- I don't see any increase in anything.
> <cite>Jonathan Blow ([YouTube, 2026-11-13](https://youtu.be/IRK8h67ol7Q?t=3637))</cite>

Jonathan Blow -- [game developer and creator of the Jai programming language](https://en.wikipedia.org/wiki/Jonathan_Blow) -- has maintained consistent criticism of AI-assisted programming, from when it was still called vibe-coding up to present day "Agentic Engineering". While acknowledging that LLM-based tools are improving in usefulness, Blow remains pessimistic that LLMs are able to reason about program architecture in a helpful manner. I do agree that the latest frontier models I've used (Opus 5.5 and Fable 5.2 at the time of writing) are not capable of designing good program architecture without a programmer's guidance.

Blow gives some great theories about why this happens during the first part of the YouTube video linked above. I'd like to provide my own analogy (or parable), and as so-often is the case with LLMs, it's about context.

TODO: actually this quote is not bad, back it up with Terence Tao or a real mathematician. It is exactly right; it gets to the output but the work is nonsense. https://x.com/Jonathan_Blow/status/2124636968466448833

Believers are going to argue that doesn't matter!

Humans, for all of our limits, contain an ocean of context compared to an LLM's puddle. Information -- filtered by our experiences and judgement -- runs downstream our entire lives flowing into a vast sea of knowledge, memories, and intuitions that make up our working context for solving complicated problems. The LLM is only given that bucket of context that we were able to gather for it; a mere rain-shower, ideally precise, but certainly not complete. In either case, the human or the LLM will direct this context at a problem, and perhaps that work will benefit our community, or even the next generation! Indeed, today we need to update the color of the "Add To Cart" button on our employer's website.

<style>
	.button {
		background-color: salmon;
		border: 0.2em solid;
		border-color: grey;
		color: white;
		padding: 1em 2em;
		text-align: center;
		text-decoration: none;
		display: inline-block;
		font-size: 16px;
		cursor: pointer;
		border-radius: 1em;
		font-family: cursive;
	}

	.button-container {
		display: flex;
		justify-content: center;
		align-items: center;
	};
</style>

<div class="button-container">
	<div class="button">
	Add to Cart
	</div>
</div>

<br>

And so, imagine yourself gazing upon the stale salmon-orange hue of the button, rotting on the screen like the fallen leaves of the preceding season, assessing the provided design with its merry-rudolph-red background, and just _knowing_ that Meredith would NOT have signed off on this contrast ratio, let alone that it's RED AND GREEN as-in red-green-colorblind, and Jamal must not have seen it, because his team would have wanted to compare it to the late-winter color ways, and really, thank god that the design team sent this today, because I need to send a message to get everyone synced. Wait... what is this note in the design that says "jingle bells 🧑‍🎄 - festive quivering!!!"? What is "festive quivering"!?!?!?

Meanwhile, your LLM gazes into its puddle, sees the specification, dredges up nothing to contradict it, and ships the design.

<style>
	.bad-button {
		background-color: red;
		border: 0.2em solid;
		border-color: green;
		color: green;
		padding: 1em 2em;
		text-align: center;
		text-decoration: none;
		display: inline-block;
		font-size: 16px;
		cursor: pointer;
		border-radius: 1em;
		font-family: cursive;
		scale: 1;
  		transition: scale 2.5s cubic-bezier(0.25, 1, 0.5, 1);
	}

	.bad-button:hover {
		scale: 1.5;
		animation: quiver 0.25s infinite;
	}

	.is-animating {
		animation: quiver 0.25s ease-in-out;
	}

	@keyframes quiver {
		0%, 100% {
			transform: rotate(0deg) translateX(0);
		}
		15% {
			transform: rotate(-4deg) translateX(-2px);
		}
		30% {
			transform: rotate(4deg) translateX(2px);
		}
		45% {
			transform: rotate(-3deg) translateX(-1px);
		}
		60% {
			transform: rotate(3deg) translateX(1px);
		}
		75% {
			transform: rotate(-1.5deg) translateX(0);
		}
		90% {
			transform: rotate(1.5deg) translateX(0);
		}
	}
</style>

<div class="button-container">
	<div class="bad-button">
	Add to Cart
	</div>
</div>

<br>

<script>
	const btn = document.querySelector('.bad-button');

	btn.addEventListener('pointerdown', () => {
	// Reset if clicked mid-animation so it restarts from 0%
	btn.classList.remove('is-animating');
	void btn.offsetWidth; // Forces browser reflow to restart keyframes
	btn.classList.add('is-animating');
	});

	btn.addEventListener('animationend', () => {
	btn.classList.remove('is-animating');
	});
</script>

This is tongue-in-cheek, inspired by [this satirical take on what it can feel like working with coding agents](https://opusfived.dev/), but consider what you know to be true: sure, architecture is so complicated that it's easy for LLMs to make bad choices, as Blow argues, but LLMs don't even stand a chance at coping with the context of your business, its products, your company's software requirements, and its interlocking teams, when all that they are given is a _simple specification_.

Naturally, _your_ agent shipping the garish-quivering-inaccessible button is _your_ fault. In [The Reverse Centaur's Guide to Life After AI](https://shop.craphound.com/), Cory Doctorow theorizes that businesses will choose to place accountability for an LLM's mistakes on human workers, while any ([yet to be realized](https://mitsloan.mit.edu/ideas-made-to-matter/ai-boosts-worker-productivity-does-translate-to-final-outputs)) increases in profit flow to owners rather than the responsible workers.

> <span class="quote-mark" aria-hidden="true">&ldquo;</span>In the space of just a few months, Google declared its first dividend, fired twelve thousand workers (including many of its most senior—and thus most mouthy—technical staff), and declared a $70 billion stock buyback, which would have paid those workers’ wages for the next twenty-seven years.
> <cite>Cory Doctorow (The Reverse Centaur's Guide to Life After AI)</cite>

In Doctorow's framing, engineers and scientists are mostly Centaurs -- users of AI that retain control and agency, deploying AI with discretion to aid their work -- as opposed to Reverse Centaurs who instead _assist the AI_ with its task. Despite their freedom and professional experience, engineers' opinions on LLMs is not relevant to the massive economic stakes that have been created by the AI bubble. The bubble is not about whether or not Agentic AI is good for its most apt use-case: computer programming (I will be arguing that it is good). It is about whether AI can profitably replace a large portion of the global labor force -- a broader problem than Large _Language_ Models working with programming _languages_ -- [within a few years](https://www.wheresyoured.at/ai-is-too-expensive/).

> <span class="quote-mark" aria-hidden="true">&ldquo;</span>What we do know is that OpenAI, [per The Information](https://www.theinformation.com/articles/openai-boost-revenue-forecasts-predicts-112-billion-cash-burn-2030?rc=kz8jh3&ref=wheresyoured.at), plans to burn \$852 billion through the end of 2030, and [that as of March 6, 2026](https://www.wheresyoured.at/the-beginning-of-history/#anthropic%E2%80%99s-cfo-said-it-made-5-billion-in-lifetime-revenues-%E2%80%94-but-when-you-add-up-the-annualized-revenues-reported-they%E2%80%99re-in-excess-of-6-billion-suggesting-reporters-are-being-misled) (per CFO Krishna Rao’s sworn affidavit), Anthropic made “exceeding” (sigh) \$5 billion in revenue and spent \$10 billion on inference and training. 
> <cite>Ed Zitron ([AI Is Too Expensive](https://www.wheresyoured.at/ai-is-too-expensive/), wheresyoured.at)</cite>

The broader public is skeptical of AI...citations

Give the examples of outages, grounded flights, generally buggy apps, etc etc.

Pushback from academic labor...citations

Researchers; Terence Tao

Perhaps engineers are the most qualified to comment...quotes an examples of pushback from engineers, cite that MIT sloan article.

## Believers

Tame intro to not lose the reader. Let's actually lay it out with what they are saying and what the evidence is before showing that most of the talk is hype.

Include the truly zany TESCREAL

Citations from the Nerd Reich

Quotes of people saying prose will replace programming languages

Counter-arguments

Discuss: determinism and non-determinism. "If it's right 99% of the time it needs to be check 100% of the time."

Slowing pace of development.

No evidence for recursive self improvement.

Inference and training costs are not declining.

## Users

*Assuming more-or-less unlimited inference.*

not more productive, not faster, but "better", in a hard to quantify way.

compare it with other tooling: IDE, static analysis, formatters, type checkers, CI/CD, environment managers, faster CPUs, more RAM, more storage, better VMs, new programming languages, evolving programming languages, new design patterns

I suppose it would have some economic impact.

callback to Blow - explain how to get good architecture

explain how to keep good architecture and correctness conformance

LLMs cannot "prove anything" (Blow's "semblance of reasoning" - cite it - agree, and even cite AI researchers that agree) - but static analysis, type systems, unit tests can, and proof systems can. Proofs and fuzzing even further! Lauren Tan AI Engineer talk citations. Agree with Tan's "this is easier now" - show Kani proofs for cbor-static.

Maybe find a way to point out that basically NONE of these things that make LLMs useful are available to other disciplines

Consumers don't see it because businesses don't incentivize good software, only profit, cite enshitification quotes.

Thesis: qualified engineer with AI produces better quality (not necessarily more quickly) than without (ALL THINGS BEING EQUAL - e.g. not given greater workload, not forced to use tools, etc.)

## An Incompatible Economic Model

Capital, particularly venture capital, is not compatible with technological and scientific advancement. (doesn't care about software quality (cite doctorow))

Empower the people that need technology and research to do it rather than capitalists. Cite python localization lady; cite the stupid fingernail date rape tech.

Creativity over profit.

Possibly some of this is for a wrap-up section.