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

I've noticed lately that programmers' philosophies about the role of agentic AI in software are splitting into three camps: those that think it is not useful for writing programs, those that believe it represents a paradigm shift capable of replacing programming languages -- or even engineering labor -- entirely, and those that use it as a tool. Let's call them the __Skeptics__, the __Believers__, and the __Users__.

Of course, these are broad categories containing diverse opinions about a rapidly changing technology, and as such there will be many overlapping ideas between the camps. For example, a Skeptic may concede that certain aspects of LLMs are helpful -- perhaps research, code review, rubber-ducky, unit tests, refactoring, code completions, etc. -- while maintaining the stance that LLM-generated programs do not improve program correctness nor their own workflow efficiency. Likewise, a Believer may acknowledge that agentic AI and its harnesses have not _yet_ replaced programming languages, while believing that this will be possible in the future, as evidenced by the proliferation of spec-driven development and vibe-coding. The Users, ideologically in the middle, and arguably passive, will inevitably overlap with both schools of thought, and indeed that's where I am myself.

## Skeptics

> <span class="quote-mark" aria-hidden="true">&ldquo;</span> If productivity has gone up, where is the output?
> 
> ...
> 
> These AI systems are legitimate, fundamental, technological advancements. But, as applied to actual software production and creation, I don't see -- really, as an external observer -- I don't see any increase in anything.
> <cite>Jonathan Blow ([YouTube, 2026-11-13](https://youtu.be/IRK8h67ol7Q?t=3637))</cite>

Jonathan Blow -- [game developer and creator of the Jai programming language](https://en.wikipedia.org/wiki/Jonathan_Blow) -- has maintained consistent criticism of AI-assisted programming, from when it was still called vibe-coding up to present day "Agentic Engineering". While acknowledging that LLM-based tools are improving in usefulness, Blow remains pessimistic that LLMs are able to reason about program architecture in a helpful manner. I do agree that the latest frontier models I've used (Opus 5.5 and Fable 5.2 at the time of writing) are not capable of maintainable program architecture without a programmer's guidance.

In the first part of the the YouTube video linked above, Blow discusses his theories about why agentic AI falls short when it comes to architecture. He argues that programmers are better able to choose the level of abstraction at which they are thinking about their program architecture: its entirety, its components, and the connections between those components. In contrast, he says, LLMs incrementally bring small portions of the code into context at a time -- a module, file, or even a few lines -- and may fail to contemplate broader design questions that the addition of a new requirement raises.

Skeptics like Blow and Users like myself may only differ in how absolute our skepticism is. Where Blow sees no use for AI -- he remarked in early 2026 that he [_"would fire anyone at [his] company who uses LLM-generated code in a game, because it is so obviously terrible"_]((https://x.com/Jonathan_Blow/status/2009314098002174457)). Users, on the other hand, hold that agentic AI enhances their productivity and that of other experienced engineers. My own common ground with Blow is on architecture. I do not _let the agent design the system_ (popularly: [vibe code](https://en.wikipedia.org/wiki/Vibe_coding)). This rejection reveals the important distinction between Users and Believers: Users enhance their own capabilities with LLMs, maintaining control and responsibility; Believers seek to replace engineering labor itself.

Jonathan Blow extends his criticism to the use of AI to research and author mathematical proofs. Responding to a tweet by X-user Sharif Elfouly in which Elfouly stated, [_"claude solved riemann today and you think it can not do software architecture"_](https://x.com/shafu0x/status/2123862214037659838), Blow attacked the _architecture_ of the proof, not the discovery itself.

> <span class="quote-mark" aria-hidden="true">&ldquo;</span> I mean, just look at the architecture of the proof... it's complete nonsense structurally, it just manages to get to the endpoint, eventually.
> <cite>Jonathan Blow ([X (formerly Twitter), 2026-11-22](https://x.com/Jonathan_Blow/status/2124636968466448833)), on [Alpöge's proof of the Riemann hypothesis](https://en.wikipedia.org/wiki/Alp%C3%B6ge%27s_proof_of_the_Riemann_hypothesis)</cite>

Despite his differing vocation, Blow does find company among professional mathematicians here. Just barely preceding the high-profile LLM-assisted math papers of fall 2026, [Bryna Kra (Northwestern)](https://en.wikipedia.org/wiki/Bryna_Kra) warned of AI "breaking the system" by which the field of mathematics measures progress.

> <span class="quote-mark" aria-hidden="true">&ldquo;</span>For generations, mathematicians have treated the production of theorems as a clear measure of success. The stronger the theorem, the deeper the proof, the more surprising the connections, the greater the achievement. Positions and prizes are based on these theorems and the mathematicians making the breakthroughs set the directions for future research.
>
> But theorem production was only part of what we cared about. It was a proxy for something harder to measure: understanding. A major breakthrough meant that years were invested in learning a subject and uncovering hidden aspects, accompanied by work to make the answer apparent to the community. Deep theorems were scarce and difficult and so became an effective mechanism to identify deep thought.
>
> AI has broken this system.
>
> Artificial intelligence has lowered the cost of producing sophisticated proofs. As the models improve, the list of deep conjectures that fall will grow. Someone with little knowledge in a field can now generate a manuscript that reads like a polished article, cites the literature, and combines techniques that would have taken years to master. The machines are producing solutions faster than the mathematical community can read them, much less digest them.
>
> <cite>Bryna Kra ("Deep theorems were scarce and difficult and so became an effective mechanism to identify deep thought. AI has broken this system.", 2026-09-13, [terrytao.wordpress.com](https://terrytao.wordpress.com/2026/09/13/deep-theorems-were-scarce-and-difficult-and-so-became-an-effective-mechanism-to-identify-deep-thought-ai-has-broken-this-system/))</cite>

Next, she sounds the same theme that we heard in Blow's reaction to Alpöge's Riemann hypothesis proof; that human understanding is the essential product, the necessary output of the process, not some antiquated input. In mathematics, that understanding is what allows for application and relation to other fields and research; in software architecture, understanding is required for trust and safety.

> <span class="quote-mark" aria-hidden="true">&ldquo;</span>A proof is more than a certificate that something is true. Instead, it is a story, a picture, an insight, an explanation. A proof highlights novel ideas and opens new directions for what we should ask next. It becomes part of the toolkit of the community. A deep theorem changes how we think, not because of its statement, but because of what it teaches us. As Bill Thurston wrote on [MathOverflow](https://mathoverflow.net/a/44213) in a 2010 response to a question about what mathematicians do: “The product of mathematics is clarity and understanding. Not theorems, by themselves.”
>
> <cite>Bryna Kra ("Deep theorems were scarce and difficult and so became an effective mechanism to identify deep thought. AI has broken this system.", 2026-09-13, [terrytao.wordpress.com](https://terrytao.wordpress.com/2026/09/13/deep-theorems-were-scarce-and-difficult-and-so-became-an-effective-mechanism-to-identify-deep-thought-ai-has-broken-this-system/))</cite>

LLM's inability to organize concepts, even if they are _proven_, results in a product that humans cannot understand; not for lack of correctness, but for lack of clarity.

[Terence Tao, UCLA](https://en.wikipedia.org/wiki/Terence_Tao), reacted to the recent LLM-assisted proofs by acknowledging that much work has been left undone in these LLM-assisted proofs, continuing with sober optimism that completing the work will require the labor of mathematicians.  

>  <span class="quote-mark" aria-hidden="true">&ldquo;</span>Now we have these machines that can give us all these answers[. It] used to be that we understand the problem first and then solve it. This was how we did things for thousands of years. And now we have this upside down situation where answers are coming in and our job will be to understand this whole new sort of landscape of mathematics that we've found, but we don't understand.
>
> Maybe it's like in comedy, if you had a machine that gave us all these punchlines -- these punchlines would cover like hundreds of pages of setup and you don't understand the joke yet, so it's not funny yet. But we have to make it funny.
>
> <cite>Terence Tao, [YouTube](https://www.youtube.com/watch?v=-txeHOqo4_Y&t=610s), appearing on The Daily Show™, 2026-12-09

These don't sound like the words of an AI skeptic! Indeed, neither Tao nor Kra are Skeptics, but rather Users who are critical of some aspects of LLM-assisted output. They, like myself and many of my colleagues, seem cautiously optimistic about this new tool.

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

Later in this paper I will be spending time explaining _how and why_ I trust (some) LLM-generated code, and it has to do with "proof", though the term is used much more more loosely than in math where proof systems like [Lean](https://en.wikipedia.org/wiki/Lean_(proof_assistant)) have provided a lattice on which mathematician's LLM-assisted proofs can grow. Without that, my seemingly trite acceptance that "Lean proofs good, 250,000 page papers bad", and its analogues, "LLM-assisted code good, vibe coding bad", "LLM using type systems good, LLM using specifications and code comments bad", may sound dissonant. So, I'd like to provide my own parable about the limitations of LLMs, informed by this last year of fulltime generative AI use (Claude Code runs 9-to-5 at work, and often through evenings and weekends). As is so-often the case with LLMs, it's about context.

<hr>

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

<hr>

This is tongue-in-cheek, inspired by [this satirical take on what it can feel like working with coding agents](https://opusfived.dev/), but consider what you know to be true: sure, like Blow says, architecture is so complicated that it's easy for LLMs to make bad choices, but if you think that's bad, imagine an LLM trying to understand the context of your business, its products, your company's software requirements, and its interlocking teams. All that they are given is a _simple specification_.

Naturally, _your_ agent shipping the garish-quivering-inaccessible button is _your_ fault. In [The Reverse Centaur's Guide to Life After AI](https://shop.craphound.com/), Cory Doctorow theorizes that businesses will choose to place accountability for an LLM's mistakes on human workers, while any ([yet to be realized](https://mitsloan.mit.edu/ideas-made-to-matter/ai-boosts-worker-productivity-does-translate-to-final-outputs)) increases in profit flow to owners rather than the responsible workers.

> <span class="quote-mark" aria-hidden="true">&ldquo;</span>In the space of just a few months, Google declared its first dividend, fired twelve thousand workers (including many of its most senior—and thus most mouthy—technical staff), and declared a $70 billion stock buyback, which would have paid those workers’ wages for the next twenty-seven years.
> <cite>Cory Doctorow (The Reverse Centaur's Guide to Life After AI)</cite>

In Doctorow's framing, engineers and scientists are mostly Centaurs -- users of AI that retain control and agency, deploying AI with discretion to aid their work -- as opposed to Reverse Centaurs who instead _assist the AI_ with its task. Despite their freedom and professional experience, engineers' opinions on LLMs is not relevant to the massive economic stakes that have been created by the AI bubble. The bubble is not about whether or not Agentic AI is good for its most apt use-case: computer programming (I will be arguing that it is good). It is about whether AI can profitably replace a large portion of the global labor force -- a broader problem than Large _Language_ Models working with programming _languages_ -- [within a few years](https://www.wheresyoured.at/ai-is-too-expensive/).

> <span class="quote-mark" aria-hidden="true">&ldquo;</span>What we do know is that OpenAI, [per The Information](https://www.theinformation.com/articles/openai-boost-revenue-forecasts-predicts-112-billion-cash-burn-2030?rc=kz8jh3&ref=wheresyoured.at), plans to burn \$852 billion through the end of 2030, and [that as of March 6, 2026](https://www.wheresyoured.at/the-beginning-of-history/#anthropic%E2%80%99s-cfo-said-it-made-5-billion-in-lifetime-revenues-%E2%80%94-but-when-you-add-up-the-annualized-revenues-reported-they%E2%80%99re-in-excess-of-6-billion-suggesting-reporters-are-being-misled) (per CFO Krishna Rao’s sworn affidavit), Anthropic made “exceeding” (sigh) \$5 billion in revenue and spent \$10 billion on inference and training. 
> <cite>Ed Zitron ([AI Is Too Expensive](https://www.wheresyoured.at/ai-is-too-expensive/), wheresyoured.at)</cite>

Think back to Blow's question: "If productivity has gone up, where is the output?" What about your own recent experiences with technology? Have you noticed that the software you use day-in and and day-out is better? Are websites less buggy? Phone apps? The phones themselves? Your wireless gadgets? Are operating systems and the internet more secure? Do you feel safer from online scams and crime?

Personally, I think that the state of software -- regardless of its industry application or how it was made -- is a festering quagmire, and that its stench has not gone unnoticed by the general public who wades through it each day. They cannot help but notice defects in our technological infrastructure, while at the same time they are being told that AI is "transformative" and "powerful", but also "scary" and "dangerous".

<style>
	@import url('https://fonts.googleapis.com/css2?family=Love+Light&display=swap');
	#a-week {
		text-align: center;
		font-family: "Love Light", cursive;
		font-weight: 400;
		font-size: 2.5em;
		margin-top: 0.25em;
	}

	.week-dates {
		font-family: "Love Light", cursive;
		font-weight: 400;
		font-size: 1.5em;
		line-height: 0.5em;
	}

	#week-frame {
		border: 8px outset;
		border-color: var(--turquoise);
		padding: 0.5em;
	}
</style>

<div id="week-frame">

<h3 id="a-week">A Week in November 2026</h3>

- <span class="week-dates">Nov. 12:</span> A software defect in Microsoft's servers causes a global outage that cripples Outlook, Exchange, and other ubiquitous office software for days.[^1]
- <span class="week-dates">Nov. 13:</span> Network instability caused by data traffic forces the FAA to call a nationwide ground stop, canceling 12,462 flights[^2], with [one analysis](https://www.andersoneconomicgroup.com/analysis-nationwide-ground-stop-cost-travelers-nearly-2-billion/) estimating that it cost travelers $1.9 billion in lost time and related expenses.
- <span class="week-dates">Nov. 16:</span> A software bug causes transaction processing delays for JPMorgan Chase customers.[^3]
- <span class="week-dates">Nov. 16:</span> United delays 150 flights due to a problem with internal software.[^4]
- <span class="week-dates">Nov. 17:</span> The NSA's internal messaging system, NSANet, crashes while trying to fix existing security vulnerabilities in its PHP stack.[^5]
- <span class="week-dates">Nov. 17:</span> Apple customers are having trouble accessing iCloud, Apple Pay, the App Store, Apple Music, and AppleCare, due to an internal update.[^6]


List from ["November 2026 technology outages", Wikipedia](https://en.wikipedia.org/wiki/November_2026_technology_outages)

</div>

[^1]: ["Microsoft identifies months-old bug as a root cause of global outage", The Guardian](https://www.theguardian.com/technology/2026/nov/16/microsoft-global-outage-cause)
[^2]: ["Nationwide Ground Stop: Questions and Answers", faa.gov](https://www.faa.gov/newsroom/nationwide-ground-stop-questions-and-answers)
[^3]: ["JPMorgan Resolves ‘Technical Issue’ Affecting Customers", insurancejournal.com](https://www.insurancejournal.com/news/national/2026/11/16/892775.htm)
[^4]: ["United Airlines says it resolved system outage that delayed flights", CNN.com](https://www.cnn.com/2026/11/16/us/united-airlines-outage)
[^5]: ["Outage at NSA’s highly classified communications network has been resolved, sources say", CNN.com](https://edition.cnn.com/2026/11/20/politics/nsa-highly-classified-network-outage-resolved)
[^6]: ["Apple outages appear to be resolved after internal update takes popular services offline", NBCNews.com](https://www.nbcnews.com/business/corporations/apple-outages-working-get-systems-back-online-rcna609861)

https://www.sfgate.com/tech/article/tech-outages-2026-22582910.php

Give the examples of outages, grounded flights, generally buggy apps, etc etc.

Pushback from academic labor...citations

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