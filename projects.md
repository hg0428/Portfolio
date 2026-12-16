# LLM Engine
**Age:** 18
**Link:** N/A
**Tags:** llm, ai training, pytorch, python, transformer, pretraining, ablation study, model architecture

**Short Description:**
A private PyTorch training framework I've been developing since spring 2026 to compare language model architectures and training methods.

**Long Description:**
I've been developing LLM Engine since spring 2026, refining the same PyTorch training framework across successive language-model experiments. I started it so I could compare variants without rewriting the trainer for each one. A configuration controls which attention and feed-forward blocks each layer uses, so I can change one part of a model while holding the rest of the architecture and training setup fixed.<br><br>Two experiments in this archive show how the framework has been used. <a href="/projects/AOMTS.html">AOMTS</a> varied token superposition and multi-token prediction across nine runs. A paired <a href="/projects/Chinchilla-300M%3A-ConvSwiGLU-vs-SwiGLU.html">300M-parameter experiment</a> compared feed-forward blocks under the same training conditions. The experiment pages link to the checkpoints and describe the results.

---

# LaunchHelm
**Age:** 18
**Link:** https://launchhelm.com/
**Tags:** ai training, experiment tracking, live control, python, pytorch

**Short Description:**
I've spent several months building LaunchHelm so researchers can track model training, request changes during a run, and see when they take effect.

**Long Description:**
LaunchHelm grew out of my own model-training experiments. I've been building it over several months around a problem I kept running into: when a metric tells you something needs to change, it's useful to act without restarting the run.<br><br>The Python SDK connects to an existing training loop and streams metrics such as loss and throughput to a dashboard. Researchers can compare a run against a baseline, request a learning-rate change, or save a checkpoint.<br><br>The training code declares which controls are available and when it can safely act on them. In the public demo below, an operator notices that loss has plateaued and requests a lower learning rate. The training loop handles the request at a point it has declared safe. The dashboard records that the new rate of 0.0005 was applied at step 18,000.<br><br>The <a href="https://pypi.org/project/launchhelm/">Python SDK is published on PyPI</a>. The <a href="https://launchhelm.com/docs/getting-started/">quickstart</a> walks through logging a first run, and the <a href="https://launchhelm.com/docs/control/">live control guide</a> shows how to add a setting the dashboard can change.

---

# UniversalEncoding
**Age:** 18
**Link:** N/A
**Tags:** tokenization, unicode, multilingual, python, text encoding, compression, in progress

**Short Description:**
An unfinished multilingual tokenizer with a 4,096-token budget. The goal is a compact vocabulary for multilingual text where each token has some level of real meaning unlike byte-level vocabularies.

**Long Description:**
I’m exploring how much multilingual text a tokenizer can represent with a small, fixed vocabulary. The current UniversalEncoding prototype combines twelve codecs into one vocabulary. Some scripts use their own composition rules, like representing a Hangul syllable by its component letters. A shared fallback encodes characters outside the codec tables without adding a token for each one.<br><br>The tokenizer can encode and decode text that switches between scripts in the same string. In one documented test, it round-tripped 54,457 characters drawn from English, Arabic, Japanese, and Korean text. It normalizes text to Unicode NFC before encoding, so the round trip preserves the normalized text.<br><br>The project is still in progress. Some writing systems use more tokens per character than others. The open question is which cases are worth spending the remaining 527 vocabulary slots on.

---

# Projxon Explore
**Age:** 18
**Link:** https://papers.projxon.ai/
**Tags:** ai research, papers, datasets, research catalog, search, next.js, postgresql, mcp

**Short Description:**
My personal catalog of papers, datasets, and other good material I find while following AI research.

**Long Description:**
I built Projxon Explore to keep track of papers, datasets, and other good material I find while following AI research. I use it to save things I want to come back to, from model releases and benchmarks to useful tools, posts, and notes.<br><br>The catalog is searchable, and related entries can link a paper to its dataset or code. I also built an API and an MCP server so research tools can look up the same collection.<br><br>The hosted catalog is currently returning a server error.

---

# Terrain Generation
**Age:** 18
**Link:** N/A
**Tags:** rust, procedural generation, ai-generated prototype, planetary simulation, geology, terrain, zarr, python, numpy, discontinued

**Short Description:**
An unfinished, discontinued AI experiment in generating rocky planets from a seed. I asked Claude Opus 5.5 to prototype the simulation in Rust.

**Long Description:**
I asked Claude Opus 5.5 to build a Rust prototype that could generate a rocky planet from a seed, including its elevation and geology. The experiment was discontinued before completion.<br><br>The prototype represents the planet on a geodesic sphere and runs stages for crust formation, tectonics, erosion, impacts, and volcanism. A CLI exports maps and globes from Zarr v3 world data, and Python bindings expose the underlying fields as NumPy arrays.<br><br>The Earth-like preset could produce too much land and overly steep relief. Some elevation queries also changed inconsistently with scale. The repository documents both issues and preserves the Earth-like globe and simulated lunar surface shown below.<br><br><a href="/projects/Terrain-Renderer.html">Terrain Renderer</a>, the companion prototype, turned exported elevation into tiles it could stream as the camera moved.

---

# Terrain Renderer
**Age:** 18
**Link:** N/A
**Tags:** rust, wgpu, ai-generated prototype, terrain, graphics, rendering, level of detail, planetary simulation, metal, discontinued

**Short Description:**
An unfinished, discontinued AI experiment in rendering planetary terrain from orbit to ground level. AI agents implemented the Rust and wgpu prototype.

**Long Description:**
I asked AI agents to build a viewer that could move from an orbital view down to the surface of a planet. Fable 5.2 and Astra 6.3 led the implementation, with other models contributing. The experiment was discontinued before completion.<br><br>The Rust and wgpu prototype included Explorer, a viewer and screenshot tool. It streamed elevation tiles on a cube-sphere, adjusting mesh detail as the camera moved. The renderer also prototyped atmospheric scattering, shadows, and procedural rock and snow materials.<br><br>The prototype could turn a 16-bit elevation export from <a href="/projects/Terrain-Generation.html">Terrain Generation</a> into tiles for Explorer. The orbital preview showed visible banding, and changes in mesh detail could be abrupt in flight. The documented development runs used Metal on an Apple M3 Max.<br><br>The rendered ridge below uses authored relief over <a href="https://doi.org/10.13127/tinitaly/1.1">TINITALY 1.1</a> elevation data by S. Tarquini, I. Isola, M. Favalli, and A. Battistini, published by INGV under <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. The screenshot was converted to WebP for this page.

---

# BuckSort
**Age:** 18
**Link:** N/A
**Tags:** personal finance, swift, swiftui, ios, ledger, sync, ai-generated

**Short Description:**
A personal finance app I specified for managing my own money. Claude Opus 5.5 and Grok 4.7 built it to my specifications.

**Long Description:**
I wanted a way to see what I’d set money aside for, review new transactions, and keep track of what I was spending. I wrote the specifications for BuckSort, and Claude Opus 5.5 and Grok 4.7 implemented the app for my personal use.<br><br>BuckSort organizes money into buckets and has a review queue for transactions that still need attention. It supports splitting a transaction, sorting spending by category, and exporting activity as a CSV. A SwiftUI interface sits on top of a double-entry ledger. The sync design lets a device record changes offline and reconcile them later.

---

# ModelAxes
**Age:** 18
**Link:** https://modelaxes.com/
**Tags:** ai, ai research, benchmark, evaluation, llm, model comparison, knowledge, math, hallucination, python, duckdb, next.js, typescript, d3, data visualization

**Short Description:**
I built a benchmark and dashboard to compare language models on 4,205 knowledge and math questions. Models lose points for wrong answers and can admit uncertainty without penalty.

**Long Description:**
Two models can answer the same number of questions correctly and still behave very differently when they’re unsure. I built <strong>ModelAxes</strong> to make that difference visible. A correct answer earns credit, an incorrect answer costs points, and a model can say “I don’t know” without a penalty.<br><br>For the first release in September 2026, I assembled <strong>4,205 held-out questions</strong> across two benchmarks. <strong>Knowledge Depth</strong> tests factual recall as the subjects get more obscure. I track how often models invent facts about fictional subjects separately from the knowledge score. <strong>Ballpark</strong> tests calculation and estimation without tools. A narrow range that contains the answer earns more credit than a broad one, and larger errors cost more.<br><br>I built the evaluation pipeline in Python, stored results in DuckDB, and developed the interactive charts with Next.js and D3. The <a href="https://modelaxes.com/compare">comparison dashboard</a> shows how changing a model’s reasoning settings affects its scores and cost per task. I published the <a href="https://modelaxes.com/methodology">scoring methodology</a> and a separate set of sample questions so readers can inspect the benchmark without exposing the test set.

---

# HF Search
**Age:** 18
**Link:** N/A
**Tags:** search engine, hugging face, typescript, hybrid search, postgresql, pgvector, opensearch, datasets, ai-assisted development

**Short Description:**
A search tool I built with AI assistance for finding datasets on Hugging Face. It combines keyword matches with semantic similarity across dataset metadata and cards.

**Long Description:**
I built HF Search with AI assistance to make it easier to find datasets on Hugging Face. It indexes dataset metadata and cards, then combines OpenSearch keyword results with vector matches from pgvector. That lets a query match exact terms like a dataset name or surface datasets whose descriptions use different wording.<br><br>PostgreSQL stores versioned snapshots and the ingestion queue. Workers can reclaim jobs interrupted by a restart, and a new snapshot becomes searchable only after the indexing steps finish. When OpenSearch is unavailable, the API can still serve keyword results from PostgreSQL.<br><br>The TypeScript project includes a search interface, dataset detail pages, and an admin view for checking ingestion failures.

---

# AOMTS
**Age:** 18
**Link:** https://huggingface.co/collections/hudsongouge/aomts-aurora-optimized-multi-token-superposition
**Tags:** ai, llm, pytorch, transformer, pretraining, ai training, ai research, projxon ai, token superposition training, multi-token prediction, aurora optimizer, ablation study, from scratch, hugging face

**Short Description:**
I trained nine 100M-parameter language models for 3,000 steps each. Combining token superposition with one extra prediction head produced the lowest validation loss.

**Long Description:**
<strong>AOMTS</strong> (Aurora Optimized Multi-Token Superposition) is a controlled ablation grid I ran to measure whether <a href="https://arxiv.org/abs/2605.06546">Token Superposition Training (TST)</a> and <a href="https://arxiv.org/abs/2412.19437">Multi-Token Prediction (MTP)</a> improve pretraining quality — alone and combined — before scaling winners to larger models.<br><br>All nine checkpoints share the same ~100M-parameter backbone (12 layers, d=512, 8 heads, SwiGLU FFN, 16k BPE, 2,048 context, RMSNorm, RoPE, tied embeddings) and an equal <strong>3,000-step</strong> budget on <code>open-index/open-wikipedia-markdown</code>. Aurora optimizes 2D matrix weights; AdamW handles embeddings and norms. TST runs use bag size s=6 (900 superposition steps compressing 12,288 raw tokens into 2,048 positions, then 2,100 recovery steps with optimizer/LR state carried over). MTP auxiliary heads (weight 0.1) are training-only and excluded from reported val loss.<br><br><strong>Key findings</strong> (validation loss in nats, lower is better; baseline = <a href="https://huggingface.co/hudsongouge/AOMTS-Base-100M-3k-0MTP-v1-run2">Base 0MTP run2</a> at 2.287):<br>• TST alone: ~0.073 nats improvement over baseline<br>• MTP=1 alone: ~0.011 nats improvement<br>• <strong>Best:</strong> TST + MTP=1 → <strong>2.205</strong> (<a href="https://huggingface.co/hudsongouge/AOMTS-TST-s6-100M-3k-1MTP-v1">AOMTS-TST-s6-100M-3k-1MTP-v1</a>)<br>• TST + MTP=2 did not beat MTP=1 at this scale (2.215 vs 2.205)<br>• Resetting optimizer state at TST phase 2 hurt quality (2.303 vs 2.214 for TST-only)<br>• Cosine LR underperformed WSD for MTP=1 baseline (2.355 vs 2.276)<br><br><strong>Full grid</strong> (sorted by val loss): TST+MTP=1 2.205 · TST-only 2.214 · TST+MTP=2 2.215 · Base+MTP=1 2.276 · Base+MTP=2 2.284 · Base 0MTP run2 2.287 · TST reset 2.303 · Base+MTP=1 cosine 2.355 · early Base 0MTP v1 2.376<br><br>Screening at ~100M / 3k steps was chosen because prior 200M–500M sweeps showed the winning configuration was usually ahead by step 2,000 — fast enough to run many conditions in parallel. Top candidates from this series informed my Chinchilla-optimal 300M ConvSwiGLU vs SwiGLU runs. Each repo includes <code>modeling_aomts.py</code> for inference.

---

# Chinchilla 300M: ConvSwiGLU vs SwiGLU
**Age:** 18
**Link:** https://huggingface.co/hudsongouge/Chinchilla-300M-FFN-ConvSwiGLU
**Tags:** ai, llm, pytorch, transformer, pretraining, ai training, ai research, projxon ai, conv-swiglu, swiglu, chinchilla-optimal, token superposition training, multi-token prediction, aurora optimizer, rtx 5090, from scratch, hugging face

**Short Description:**
I compared two feed-forward layers in otherwise identical 300M-parameter language models. ConvSwiGLU reduced validation loss by 5.6% on held-out Wikipedia text.

**Long Description:**
A paired release of two ~300M-parameter language models trained under identical Chinchilla-optimal conditions (~20 tokens/parameter, ~6B tokens each) on <code>open-index/open-wikipedia-markdown</code>, differing only in the feed-forward block: standard dense SwiGLU vs <strong>ConvSwiGLU</strong> — SwiGLU with a depthwise causal 1D convolution (kernel k=2) and extra SiLU between the gated activation and down-projection, following the <a href="https://arxiv.org/abs/2512.14693">Universal Reasoning Model</a> design.<br><br>Shared stack: 18-layer decoder-only transformer, GQA (14 Q / 14 KV heads, d=896, 16k BPE), RMSNorm, RoPE, tied embeddings. Training uses Token Superposition Training (TST, bag size s=6, 30% of steps), Multi-Token Prediction (MTP depth 1, weight 0.1), Aurora on 2D matrix weights + AdamW on embeddings/norms/conv, WSD LR schedule, and NVFP4 precision via Transformer Engine on an NVIDIA RTX 5090 (~36.5k steps, train shards <code>en-00001</code>–<code>en-00004</code>, val shard <code>en-00014</code>).<br><br><strong>Results</strong> (next-token CE val loss on held-out shard <code>en-00014</code>, main head only):<br>• <a href="https://huggingface.co/hudsongouge/Chinchilla-300M-FFN-Swiglu">SwiGLU baseline</a> — 299.3M params, phase-1 (TST end) 4.768, <strong>final 2.664</strong><br>• <a href="https://huggingface.co/hudsongouge/Chinchilla-300M-FFN-ConvSwiGLU">ConvSwiGLU</a> — 299.4M params (+0.05%), phase-1 4.774, <strong>final 2.515</strong> (−0.149 nats vs SwiGLU)<br><br>Phase 1 (TST) was effectively tied. ConvSwiGLU lagged early in recovery (e.g. step 16k: 2.810 vs 2.530) but crossed SwiGLU around step 28k and finished stronger — at step 36k, 2.516 vs 2.668. Training logs on <a href="https://wandb.ai/hg0428/urm-conv-swiglu-300m">W&amp;B</a>. Each repo ships <code>modeling_chinchilla_300m.py</code> for self-contained inference. This experiment scales up the TST + MTP=1 recipe from my AOMTS screening series to Chinchilla-optimal budget while isolating the FFN architecture variable.

---

# The Neural Pioneer
**Age:** 17
**Link:** https://neuralpioneer.org/
**Tags:** writing, newsletter, ai research, model releases, ai policy

**Short Description:**
I contribute writing on AI research and new model releases, with a focus on what engineers and teams can use in practice.

**Long Description:**
I started contributing to The Neural Pioneer in December 2025. It’s a publication about AI research and what it means for people building and using AI systems. My writing covers new research and model releases, with an emphasis on what changed and where it matters in practice.<br><br>The publication also ran my essay on AI regulation, <a href="/projects/The-Trial-of-Freedom%3A-AI-Regulation.html">The Trial of Freedom</a>.

---

# Binah
**Age:** 17
**Link:** N/A
**Tags:** bible study, flutter, dart, ios, testflight, on-device ai, interlinear, mobile app, ai-assisted development

**Short Description:**
A Bible study app I started in fall 2025, now in beta on TestFlight. It brings interlinear reading, commentary, and on-device AI chat into the same workspace.

**Long Description:**
I started Binah in fall 2025 as an experiment in running a language model locally. It grew into a Flutter app for studying Scripture. I built the foundation entirely myself. In later stages I used AI to help me refine the app and iterate faster than I could on my own.<br><br>In the reader, I can compare translations, see how the English text lines up with Hebrew or Greek, and jump from a passage to related commentary. The atlas lets me explore places mentioned in Scripture and compare proposed locations for places like Tarshish. Notes, highlights, and collections keep study material close to the text.<br><br>The app can run compatible language models on-device for chat. The iOS beta is distributed through TestFlight.

---

# Viral Clipper AI
**Age:** 17
**Link:** N/A
**Tags:** cloudwise academy, video editing, react, typescript, fastify, gemini, elevenlabs, ffmpeg, transcription, captions

**Short Description:**
I built this for Cloudwise Academy to turn longer videos into short, captioned clips that an editor can review before exporting.

**Long Description:**
<strong>Built for Cloudwise Academy.</strong> I created Viral Clipper AI in fall 2025 to make it easier to find and cut short clips from longer videos. The app analyzes the source with Gemini and suggests segments with start and end times. An editor can preview each segment, correct the transcript, and adjust how captions look before downloading the clip.<br><br>I built the interface in React with a Fastify backend. ElevenLabs provides word-level transcription timestamps so the preview can highlight each word as it’s spoken. FFmpeg trims the source video and renders the styled captions into the exported clip.

---

# QuickLang
**Age:** 17
**Link:** N/A
**Tags:** programming language, interpreter, python, lexer, parser, language design

**Short Description:**
A programming language interpreter prototype I wrote from scratch in Python as a timed challenge, without AI.

**Long Description:**
I started QuickLang to see how quickly I could write a programming language interpreter from scratch. I did the challenge without AI. My notes record 1 hour and 20 minutes for the lexer and 2 hours and 15 minutes for the parser. I had spent another 30 minutes on the evaluator when I wrote those notes.<br><br>The original Python snapshot includes examples of function calls, collections, and control flow. The demo prints the resulting tokens and syntax trees. The tree-walking evaluator is still a prototype and handles a subset of the syntax.

---

# Expressionizer
**Age:** 17
**Link:** https://pypi.org/project/expressionizer/
**Tags:** python, library, symbolic math, cas, calculus, latex, ai training, procedural generation, localization, pypi, open source

**Short Description:**
I built a Python library that solves symbolic math problems and explains each step in plain text or LaTeX. I use it to generate training examples in seven languages.

**Long Description:**
Expressionizer is a Python library for symbolic math expression building, simplification, and step-by-step evaluation. Unlike a typical CAS, it is designed around explainable algebraic transformation — every evaluation returns both a result and a rendered context tracing the steps, decomposition, and reasoning.<br><br>Core features include symbolic expression-tree primitives (<code>Symbol</code>, <code>Sum</code>, <code>Product</code>, <code>Power</code>, <code>FunctionCall</code>, <code>Equation</code>, <code>InEquality</code>), a rule-based calculus engine covering multivariate differentiation and definite/indefinite integrals, plain-text + LaTeX rendering, structured explanation output for downstream pipelines (<code>render_document()</code>, <code>render_json()</code>), calculator-mode tool-call placeholders for training workflows, and order-of-magnitude estimation to bound runaway traces on large numeric ops.<br><br>Built-in localization packs ship for English, Spanish, French, German, Korean, Hebrew, and Hebrew with niqqud, each validated for placeholder safety and English-leakage. <code>ExplanationProfile</code> allows per-call locale swaps, preset overlays (default, compact, plain, XML), and fine-grained template overrides for downstream rendering.<br><br>I primarily use Expressionizer for procedural generation of math training data — producing large datasets of problems paired with step-by-step solutions across multiple languages and formatting styles — but it is equally applicable to math tutoring tools, educational software, and any system that needs algebraic reasoning with human-readable traces. Published on PyPI, currently at 0.8.3 (pre-stable, tracking toward 1.0).

---

# DAT-Byte-Small
**Age:** 17
**Link:** https://huggingface.co/hudsongouge/DAT-Byte-Small
**Tags:** ai, llm, pytorch, transformer, differential attention, byte-level, pretraining, ai training, rtx 5090, from scratch

**Short Description:**
A 200M-parameter byte-level Differential Attention Transformer I trained from scratch on an RTX 5090. Decoder-only, 28 layers, 768 hidden, RoPE, pre-LN, and a 259-token byte-level vocabulary. Trained on Gutenberg English, OpenDiscord, and public-domain Bible translations for 31,200 steps across an estimated 5–10B tokens.

**Long Description:**
DAT Byte is a family of byte-level Differential Attention Transformers trained from scratch on an RTX 5090. This is the smallest in the family at ~200M parameters. Decoder-only architecture with RoPE, pre-layernorm, 768 hidden, 3072 FFN, 12 attention heads, 28 layers, and a 259-token byte-level vocabulary (256 bytes + 3 specials). Trained on Gutenberg English, OpenDiscord (ChatML-formatted Discord dumps), proprietary Discord data, and a diverse set of public-domain English Bible translations. 31,200 steps, max sequence length 2048, ~5–10B tokens seen during training. Differential Attention from Ye et al. (2024) reduces attention noise, which is especially useful at byte granularity.<br><br>Two larger siblings were also in progress: DAT-Byte Medium (350M) completed training, and DAT-Byte Large (700M) was mid-training. Both were discontinued before publication after I identified an issue in the architecture implementation, compounded by underwhelming benchmark performance relative to similarly sized models. The family may be revisited once the implementation issue is resolved.

---

# MMLU-NGRAM
**Age:** 17
**Link:** https://huggingface.co/datasets/hudsongouge/MMLU-NGRAM
**Tags:** ai, llm, benchmark, evaluation, robustness, mmlu, dataset, hugging face

**Short Description:**
A robustness benchmark I built and published that rewrites MMLU questions into character n-grams (n=1 to n=4) to test how well LLMs read unconventional, hard-to-parse inputs. Benchmarked Grok-3-mini, GPT-4.1, Gemini 2.5 Flash, Qwen3-235B, and others. Grok-3-mini led with 87%+ across all n; most models dropped 20–30 points from the original.

**Long Description:**
MMLU-NGRAM is a robustness benchmark I built and published on Hugging Face. It takes the full 14,042-question MMLU test set and rewrites each question into character n-grams of sizes 1 through 4 — separated by spaces, with words shorter than n left intact. The goal is to evaluate LLM performance on unconventional, hard-to-read inputs. Benchmarks were run on a random 1,500-sample subset across Grok-3-mini, GPT-4.1, GPT-4.1-nano, Gemini 2.5 Flash, Qwen3-4B, Qwen3-235B-A22B, and SmolLM3-3B. Grok-3-mini (thinking) led with 87%+ across every n; most other models dropped 20–30 accuracy points from the original baseline, revealing brittleness in tokenization and reading robustness.

---

# bithandler
**Age:** 17
**Link:** N/A
**Tags:** c++, binary format, bitarray, bitstream, library, cmake, sciff, open source

**Short Description:**
A C++17 library for building, reading, and serializing sequences of bits. It supports both bit orders within a byte, including the packing used by my SCIFF image format.

**Long Description:**
I made <strong>bithandler</strong> for binary formats that store values at widths that don’t line up with byte boundaries. Its <code>bitarray</code> lets callers add or remove fixed-width integers at either end of a sequence, inspect individual bits, and save the result to bytes or a file.<br><br>The library treats the order of bits in an integer and the packing of bits within a byte as separate choices. That lets the same API work with both conventional most-significant-bit-first packing and the least-significant-bit-first packing used by <a href="/projects/SCIFF-v3.html">SCIFF v3</a>. A caller can pass the original bit count when reading the bytes back so padding doesn’t become part of the data.<br><br>The source is available under the MIT license and ships with CMake support, examples, and tests.

---

# SCIFF v3
**Age:** 17
**Link:** N/A
**Tags:** c++, image format, compression, file format, systems, binary format, open source

**Short Description:**
A ground-up C++ rewrite of my Super Compact Image File Format, descended from the same core ideas as v1 and v2. Dramatically faster than the earlier Python versions, with compression that's competitive with PNG and JPEG across nearly all image types — usually matching or exceeding both, though it doesn't reach the levels of modern formats like WebP or AVIF.

**Long Description:**
SCIFF v3 is a ground-up C++ rewrite of my Super Compact Image File Format, descended from the same core ideas as v1 and v2 but substantially redesigned. The encoder and decoder are dramatically faster than the earlier Python implementations, and the format's compression is now competitive with PNG and JPEG on nearly all image types — usually matching or exceeding both. It doesn't yet reach the compression levels of modern formats like WebP or AVIF, but for a hobby format it holds its own against the widely-deployed baselines. Files can still be converted to and from SCIFF, with metadata support carried over from earlier versions.

---

# TinyBookyLLM
**Age:** 17
**Link:** https://huggingface.co/hudsongouge/TinyBookyLLM
**Tags:** ai, llm, pytorch, llama, transformer, pretraining, ai training, from scratch, gqa

**Short Description:**
A 65M-parameter Llama-3-style LLM I trained on my laptop in about 30 minutes on ~32M tokens of Gutenberg English. 9 layers, 640 hidden, 8 Q / 2 KV heads (GQA), RoPE, 16k BPE tokenizer. It writes surprisingly coherent Victorian-sounding prose for a model this small.

**Long Description:**
TinyBookyLLM is a 65M-parameter Llama-3-architecture LLM trained on my laptop in roughly half an hour using only ~5GB of memory. Trained on ~32M tokens of Gutenberg English with a 16k BPE tokenizer. Architecture: 9 layers, 640 hidden size, 2048 intermediate, 8 query heads, 2 KV heads (GQA), RoPE, SiLU, 512 sequence length. 16,000 steps, peak LR 5e-5, cosine decay, no warmup. The output sounds like a convincingly coherent pastiche of 19th-century English prose — a fun demonstration of how much style a very small model can absorb from a focused corpus.

---

# Time Accountability
**Age:** 16
**Link:** https://github.com/hg0428/Accountability
**Tags:** python, PyQt6, app, accountability

**Short Description:**
An application that lets you log your activities hour by hour, along with daily notes, and summaries. It also has an AI analyzation system powered by Ollama. This is unfinished and just a prototype for now. Built on WindSurf in collaboration with Claude and Gemini AI.

**Long Description:**
An application that lets you log your activities hour by hour, along with daily notes, and summaries. It also has an AI analyzation system powered by Ollama. This is unfinished and just a prototype for now.

---

# Copper Scroll Project Website
**Age:** 16
**Link:** https://copper-scroll-project.vercel.app
**Tags:** ts, scss, css, html, nunjucks, design, web design, website

**Short Description:**
The Copper Scroll Project is a group determined to recover the items of the Copper Scroll and return them to the nation of Israel. Among these are many treasure of ancient Israel. I built this website using a modular article system, SCSS, TypeScript, and HTML with nunjucks templating.

**Long Description:**
The Copper Scroll Project is a group determined to recover the items of the Copper Scroll and return them to the nation of Israel. Among these are many treasure of ancient Israel. I built this website using a modular article system, SCSS, TypeScript, and HTML with nunjucks templating. Going live soon.

---

# Chatter 70M
**Age:** 16
**Link:** https://huggingface.co/hudsongouge/Chatter-70M
**Tags:** ai, llm, pytorch, transformer, transformers, pretraining, ai training, training

**Short Description:**
A 70M parameter LLM I pre-trained from scratch on my laptop following a Llama-3 architecture and using a Llama-2 tokenizer. It was trained on 705.8mb of uncompressed text data from Discord and other sources. The model generalized and is able to chat like a random person on Discord. But it is very very dumb.

**Long Description:**
A 70M parameter LLM I pre-trained from scratch on my laptop following a Llama-3 architecture and using a Llama-2 tokenizer. It was trained on 705.8mb of uncompressed text data from Discord and other sources. The model generalized and is able to chat like a random person on Discord. But it is very very dumb.

---

# Procedural Data
**Age:** 16-18
**Link:** N/A
**Tags:** synthetic data, procedural generation, training data, ai training, simulation, reasoning, python

**Short Description:**
A private research project for generating synthetic training examples from explicit rules and simulated events, with automatic checks for consistency.

**Long Description:**
I started Procedural Data to explore how much useful training material could come from programs that know the rules of the task. For a reasoning example, a generator can create a situation, update its state step by step, and derive an answer from that state. The same rules can then check whether the example and answer agree.<br><br>An audit of the generated examples exposed a problem. The underlying situations varied, but the wording and document layouts repeated. That led to a redesign that represents events separately from the text. A relevant part of the same event history can be written as a log, a narrative, or a handoff note while keeping the underlying facts consistent.

---

# OpenDiscord
**Age:** 16
**Link:** https://huggingface.co/datasets/hudsongouge/Open-Discord
**Tags:** ai, dataset, llm, training data, discord, chatml, hugging face

**Short Description:**
A public dataset of content extracted from many Discord servers, ~322MB, formatted in ChatML with usernames as speaker roles. Designed for training LLMs on natural multi-party dialogue. Used as a core training source for my DAT-Byte model family.

**Long Description:**
OpenDiscord is a public Hugging Face dataset I released containing content extracted from many Discord servers — roughly 322MB of conversation data. It is formatted in ChatML with usernames serving as speaker roles, which lets language models learn natural dialogue structure, turn-taking, and the tone of real multi-party chat. It spans many topics, including a substantial amount of code discussion, giving models basic exposure to common programming-language syntax patterns. OpenDiscord serves as one of the primary training sources for my DAT-Byte model family.

---

# HOSS
**Age:** 16
**Link:** https://gethoss.io/
**Tags:** web app, html, css, js, ts, bun.js, bun, falcon jwt, login, cool, security system, security, cyber security

**Short Description:**
Holistic Online Security Scanner Minimum Viable Product. I built this for Fortis Cyber Defense. Enterprise-grade security scanning and automation platform for comprehensive infrastructure protection. It includes...

**Long Description:**
Holistic Online Security Scanner Minimum Viable Product.I built this for Fortis Cyber Defense. Enterprise-grade security scanning and automation platform for comprehensive infrastructure protection. It includes a login system, multi-user support, organizations, email confirmation, in-app notifications, email notifications, projects, domain verification, project dashboard, settings, Post Quantum Cryptographically Secure JWTs (falcon), port scanning, and more. It took me 42 hours to build this MVP! (I did re-use some code from past projects).

---

# The Trial of Freedom: AI Regulation
**Age:** 16
**Link:** https://medium.com/@hudson.gouge/the-trial-of-freedom-ai-regulation-aa98141c76b8
**Tags:** ai, article, politics, regulation, artificial intelligence

**Short Description:**
An article I wrote on the regulation of Artificial Intelligence.

**Long Description:**
An article I wrote on the regulation of Artificial Intelligence.

---

# LLM Probability Visualizer
**Age:** 16
**Link:** https://github.com/hg0428/LLM-probability-visualization
**Tags:** web app, html, css, js, python, flask, ai, local-ai, LLM, math

**Short Description:**
A system allowing you to visualize how LLMs really work on the inside, seeing the probability of each token generated. The system also includes custom implementations of various sampling systems, including DRY, XTC, temperature, and many many more.

**Long Description:**
A system allowing you to visualize how LLMs really work on the inside, seeing the probability of each token generated. The system also includes custom implementations of various sampling systems, including DRY, XTC, temperature, and many many more.

---

# Emerge-Gen-Z
**Age:** 16
**Link:** https://emerge-gen-z.com
**Tags:** website, html, css, js, typescript, nunjucks, scss

**Short Description:**
Website for a Christian retreat for Gen Z. Built with Nunjucks, SCSS, and TypeScript. Bundled with Webpack. Hosted on Vercel.

**Long Description:**
Website for a Christian retreat for Gen Z. Built with Nunjucks, SCSS, and TypeScript. Bundled with Webpack. Hosted on Vercel.

---

# Writing In Color
**Age:** 16
**Link:** https://writingincolor.org
**Tags:** website, html, css, js, typescript, nunjucks, scss, bun.js, fastify, passkeys, authentication, post quantum cryptography, http/2.0

**Short Description:**
Complete with a website builder, a secure authentication system, HTTP/2.0, Post Quantum Cryptography, Passkey Support, and more. I worked on the backend and the website builder system, including animations (which are very nice). I did not work on the main page design.

**Long Description:**
Features:
- Website builder including the creation of elements, styling options, nice animations, and more
- Secure authentication system with JWTs and hashed+salted passwords
- HTTP/2.0
- Post Quantum Cryptography
- Passkey Support
- Hosted on AWS
- Database management system
- Account settings with the ability to add and remove emails, passkeys, or change your password
I worked on the backend and the website builder system, including animations (which are very nice). I did not work on the main page design.

---

# MAR-PS
**Age:** 16
**Link:** https://github.com/hg0428/Mar-PS
**Tags:** ai, python, local-ai, ollama, openai, LLM, LLMs

**Short Description:**
Multi-Agent Reasoning Problem Solver. A Python library where you can make teams of AIs that work together.

**Long Description:**
Multi-Agent Reasoning Problem Solver. A Python library where you can make teams of AIs that work together.

---

# Aardvark 1.0 Compiler
**Age:** 14-16
**Link:** https://github.com/Aardvark-team/Aardvark
**Tags:** aardvark, aardvark programming language, adk, self-hosted, programming language, language

**Short Description:**
This is a programming language I worked on with the rest of the 5-member Aardvark development team. The compiler is unfinished and is still being worked on. This is an active project.

**Long Description:**
This is a programming language I worked on with the rest of the 5-member Aardvark development team. The compiler is unfinished and is still being worked on. This is an active project.

---

# Aardvark 1.0 Documentation, Specifications, and Articles
**Age:** 14-16
**Link:** https://aardvark-docs.replit.app
**Tags:** html, css, javascript, aardvark, docs, documentation, blog, articles

**Short Description:**
N/A

**Long Description:**
This website includes documentation, specifications, many tutorials and articles, style guides, syntax guides, and so much more. I wrote most of it, but the actual syntax was agreed upon and designed by the Aardvark development team.

---

# Aardvark 1.0 Interpretter
**Age:** 14-16
**Link:** https://aardvark-docs.programit.repl.co
**Tags:** python, aardvark, aardvark programming language, adk, interpreter, programming language, language

**Short Description:**
This is a programming language I worked on with the rest of the Aardvark development team. The interpretter is done and fully functional.

**Long Description:**
This is a programming language I worked on with the rest of the Aardvark development team. The interpretter is done and fully functional.

---

# New Profile Page
**Age:** 15-16
**Link:** https://hgouge.vercel.app/
**Tags:** html, css, js, bun.js, profile, portfolio, projects

**Short Description:**
This very website right here.

**Long Description:**
This very website right here.

---

# A.C.T.S. Biblical Training Center Website
**Age:** 15
**Link:** https://actsbtc.com/
**Tags:** html, css, js, acts, learnworlds, website, education, pwa, web app, courses, learn

**Short Description:**
I was on the team that made this. I did the course and lessons cards, and the Install PWA prompt myself, but for the rest I used a combination of HTML/CSS/JS and the website builder.

**Long Description:**
I was on the team that made this. I did the course and lessons cards, and the Install PWA prompt myself, but for the rest I used a combination of HTML/CSS/JS and the website builder. It was built on the Learnworlds platform.

---

# EncryptoChat
**Age:** 15
**Link:** https://encryptochat.replit.app/
**Tags:** html, js, javascript, css, python, django, pgp, encryption, login, chat, messenger, messaging, messaging app, messaging application

**Short Description:**
This messaging application uses PGP encryption on every message. Your keys are not stored on server, but are instead stored locally inside of a password-locked encrypted localstorage... Click to view more information including video tour.

**Long Description:**
This messaging application uses PGP encryption on every message. Your keys are not stored on server, but are instead stored locally inside of a password-locked encrypted localstorage. This was my final capstone project of CS50W. There was a 5 minuite max on the submission video.

---

# Projxon Cyber Security System
**Age:** 14-15
**Link:** https://pypi.org/project/projxon-cyber-security-system/
**Tags:** python, encryption, hash, hashing, xor, encryption, cyber security, cybersecurity, security, cyber, security system

**Short Description:**
This Python library includes functions for xor based encryption as well as a somewhat decent custom hash function...

**Long Description:**
This Python library includes functions for xor based encryption as well as a somewhat decent custom hash function.

---

# Social Network - CS50W Project 4
**Age:** 15
**Link:** N/A
**Tags:** html, js, css, python, django, bootstrap, social network, social media

**Short Description:**
This was a project for CS50W from Harvard. There was a 5 minuite max on the submission video.

**Long Description:**
This was a project for CS50W from Harvard.

---

# Mail - CS50W Project 3
**Age:** 15
**Link:** N/A
**Tags:** html, js, css, python, django, bootstrap, email

**Short Description:**
This was a project for CS50W. Afterwards, I found the reason the purple line wasn't working is because I forgot the semicolon and end quote. Such a silly mistake.

**Long Description:**
This was a project for CS50W. Afterwards, I found the reason the purple line wasn't working is because I forgot the semicolon and end quote. Such a silly mistake.

---

# Commerce - CS50W Project 2
**Age:** 15
**Link:** N/A
**Tags:** html, js, css, python, django, bootstrap, commerce

**Short Description:**
A Django auction site I built for CS50W. Users can list items, bid on auctions, and save listings to a watchlist.

**Long Description:**
N/A

---

# Wiki - CS50W Project 1
**Age:** 15
**Link:** N/A
**Tags:** html, js, css, python, django, wiki

**Short Description:**
This was a project for CS50W. It uses my own custom markdown parser.

**Long Description:**
This was a project for CS50W. It uses my own custom markdown parser.

---

# Search - CS50W Project 0
**Age:** 15
**Link:** N/A
**Tags:** html, js, css, python, django, wiki

**Short Description:**
A front end for Google Search, Image Search, and Advanced Search. I built it as my first CS50W project.

**Long Description:**
N/A

---

# ProAI
**Age:** 15
**Link:** https://github.com/hg0428/ProAI
**Tags:** ai, numpy, python, math, llm, matrix multiplication, custom

**Short Description:**
A completely custom (but slow) LLM text prediction library. Developed and trained locally on an iPad Pro. Built with NumPy.

**Long Description:**
A completely custom (but slow) LLM text prediction library. Developed and trained locally on an iPad Pro. Built with NumPy.

---

# Adkcode
**Age:** 13-15
**Link:** https://adkcode.replit.app
**Tags:** html, css, adk, adkcode, aardvark, aardvark programming language, code editor, javascript, node.js, express.js

**Short Description:**
A project I worked on with the rest of the Aardvark development team. It is a code editor built for the Aardvark Programming language.

**Long Description:**
A project I worked on with the rest of the Aardvark development team. It is a code editor built for the Aardvark Programming language.

---

# Tricky Really 2
**Age:** 13-15
**Link:** https://tricky-really.replit.app/
**Tags:** html, css, javascript, node.js, tricky, game, socket.io, express.js, canvas-game, spelling-game, tricky really 2, tricky really 2 game

**Short Description:**
N/A

**Long Description:**
This game is the second version of the game that won honorable mention in the Replit Kajam competition. You can see the original version below. This version was updated to include new levels, profiles, stats, a better leaderboard system, and more.

---

# Academicool
**Age:** 15
**Link:** https://academicool.hg0428.repl.co/
**Tags:** html, css, javascript, python, flask, json, learning, education, academic

**Short Description:**
Made for the Capstone project of the National Youth Leadership Forum for Engineering. It was a team project. I made the app, someone else made the name and logo, another made the slideshow, and another made a cad model of a van.

**Long Description:**
Made for the Capstone project of the National Youth Leadership Forum for Engineering. It was a team project. I made the app, someone else made the name and logo, another made the slideshow, and another made a cad model of a van.

---

# AI (best version)
**Age:** 14
**Link:** https://replit.com/@hg0428/ai-best-version
**Tags:** python, numpy, ai

**Short Description:**
I built an AI from scratch using numpy. I had no idea how LLMs really worked at the time, so I guessed, creating this single-layered AI that runs on a simple sigmoid function...

**Long Description:**
I built an AI from scratch using numpy. I had no idea how LLMs really worked at the time, so I guessed, creating this single-layered AI that runs on a simple sigmoid function. It does not predict tokens, instead, it takes 5 characters as input and outputs 5 characters. It works surprisingly well for its size and it was able to understand more than I taught it, which proves that it wasn't too overfit. After this, I learned how LLMs really worked and went on to create some smaller text prediction models of my own.

---

# Chat
**Age:** 14
**Link:** https://chat.hg0428.repl.co/
**Tags:** node.js, html, css, javascript, socket.io, express.js, chat, discord, chat app

**Short Description:**
It's like discord, but if there was only one channel per server.

**Long Description:**
It's like discord, but if there was only one channel per server.

---

# New Game Engine
**Age:** 14
**Link:** https://new-game-engine-js.hg0428.repl.co/
**Tags:** javascript, game, game engine, canvas, html, html5

**Short Description:**
This is a game engine built in Javascript using the HTML5 canvas. I made it in collaboration with @JustCoding123/@NeverUsedDC. We designed it to be easy to use and powerful.

**Long Description:**
This is a game engine built in Javascript using the HTML5 canvas. I made it in collaboration with @JustCoding123/@NeverUsedDC. We designed it to be easy to use and powerful.

---

# Search The World 3
**Age:** 14
**Link:** https://search-the-world-3.hg0428.repl.co/
**Tags:** html, css, javascript, python, flask, search, search engine, web crawling, web scraper, web scrape, web scraping, web crawler, search the world, parsing

**Short Description:**
This third iteration of the Search The World series builds upon the idea of the previous versions, but with an engine rebuilt from the ground up to be more powerful and dynamic. It can scrape images and even rich results... Click for more details.

**Long Description:**
This third iteration of the Search The World series builds upon the idea of the previous versions, but with an engine rebuilt from the ground up to be more powerful and dynamic. It can scrape images and even rich results such as information about authors, dates, and people. It includes full safe search capabilities and scans all images and content. It does have a very advanced system for information about and definitions for words, that I still to this day find useful when writing.

---

# Sticky Art
**Age:** 14
**Link:** https://replit.com/@hg0428/StickyArt
**Tags:** javascript, html, css, node.js, website, UI, design, multilingual

**Short Description:**
N/A

**Long Description:**
A website I made for a business class where we made stickers.

---

# Never Too Spicy
**Age:** 14
**Link:** https://never-too-spicy.replit.app/
**Tags:** javascript, html canvas, canvas, 2d game, video game, game, game development, kajam, spicy

**Short Description:**
N/A

**Long Description:**
A game I made for the #MadeWithReplit game competition. My game didn't win, but it did have the most upvotes. It was quite buggy. It was a team competition, yet I was working alone, but still did pretty decently.

---

# Just a Pong
**Age:** 14
**Link:** https://just-a-pong.hg0428.repl.co/
**Tags:** html, javascript, pong, game, game development

**Short Description:**
N/A

**Long Description:**
A classic Pong game, but with a twist! You can stretch!

---

# 3D Rain effect
**Age:** 13
**Link:** https://my-best-attempt-at-3d-rain-effects.hg0428.repl.co/
**Tags:** html, css, javascript, canvas-game, html5-canvas, canvas, 3d

**Short Description:**
It's a 3d rain effect! My best attempt at the time, although I did eventually create something way better.

**Long Description:**
It's a 3d rain effect! My best attempt at the time, although I did eventually create something way better.

---

# SCIFF V2
**Age:** 13
**Link:** https://replit.com/@hg0428/SCIFF-V2
**Tags:** python, image format, compression, file format, bitarray, pillow

**Short Description:**
Super Compact Image File Format. It's ranges from 55x larger than JPEG and PNG to 7x smaller for some images. It supports metadata too. Like other file formats, it stores compacted binary code for an image in a file that can then be read to view the image.

**Long Description:**
Super Compact Image File Format. It's ranges from 55x larger than JPEG and PNG to 7x smaller for some images. It supports metadata too. Like other file formats, it stores compacted binary code for an image in a file that can then be read to view the image. I used Python's bitarray library and pillow to make this happen. Files can be converted to and from SCIFF.

---

# Counter Game
**Age:** 13
**Link:** https://counter-game.hg0428.repl.co/
**Tags:** html, css, javascript, game

**Short Description:**
N/A

**Long Description:**
I honestly don't even know why I made this.

---

# Tricky Really
**Age:** 13
**Link:** https://tricky-really.hg0428.repl.co/
**Tags:** html, css, javascript, node.js, tricky, game, socket.io, express.js, canvas-game, spelling-game, tricky really

**Short Description:**
N/A

**Long Description:**
This game won honorable mention in the #MadeWithReplit competition. It's a game of tricks, riddles, and puzzles.

---

# AdkVM Aardvark docs
**Age:** 12
**Link:** https://docs.programit.repl.co/
**Tags:** aardvark, aardvark programming language, adk, interpretter, programming language, language, website, docs, html, css, javascript, js

**Short Description:**
The docs for AdkVM Aardvark.

**Long Description:**
The docs for AdkVM Aardvark.

---

# AdkVM - Aardvark bytecode compiler
**Age:** 13
**Link:** https://aardvark-docs.programit.repl.co
**Tags:** aardvark, aardvark programming language, adk, c++, programming language, language

**Short Description:**
@Theboys619 actually made most of it. I helped a lot at the end though. This project was abandoned because @Theboys619 became unresponsive and left the team, and the rest of us couldn't navigate the codebase without him. Click for more info.

**Long Description:**
@Theboys619 actually made most of it. I helped a lot at the end though. This project was abandoned because @Theboys619 became unresponsive and left the team, and the rest of us couldn't navigate the codebase without him. @Theboys619 was a dedicated Aardvark developer who worked through two implementations of the language, and we were all sad to see him leave. You can find his AardvarkC project <a href="https://www.youtube.com/playlist?list=PL2K-yVF6vU--TneOL_8RiPbjlRM6DdbND">here</a>

---

# Idea Generator V2
**Age:** 13
**Link:** https://idea-generator-tutorial.hg0428.repl.co/
**Tags:** python, html, css, flask, ideas, nlp

**Short Description:**
N/A

**Long Description:**
An idea generator that I also made a YouTube tutorial for.

---

# 2D DOM JS Game Engine
**Age:** 13
**Link:** https://kajam.hg0428.repl.co
**Tags:** html, css, javascript, canvas-game, canvas, 2d, game, game engine, game development

**Short Description:**
N/A

**Long Description:**
A powerful JS game engine that runs on using DOM elements instead of the canvas. It makes a lot of stuff easier because it supports CSS.

---

# Socket.io Test
**Age:** 13
**Link:** https://socketio-test.hg0428.repl.co
**Tags:** html, css, javascript, canvas-game, canvas, 2d, game, game engine, game development, socket.io, express.js, node.js

**Short Description:**
Uses Express.js and Socket.io to create a basic 2d online multiplayer game. 

**Long Description:**
Uses Express.js and Socket.io to create a basic 2d online multiplayer game. 

---

# Fun Console Animation
**Age:** 13
**Link:** https://replit.com/talk/share/Fun-Console-Animation/146697
**Tags:** python, animation, console, terminal, fib, fibonacci

**Short Description:**
A simple, fun animation with the fibonacci sequence. I made this after discovering that every 5 Fibonacci numbers, the number of digits goes up by 1. Its just a simple 5 minute project.

**Long Description:**
A simple, fun animation with the fibonacci sequence. I made this after discovering that every 5 Fibonacci numbers, the number of digits goes up by 1. Its just a simple 5 minute project.

---

# CSS Library
**Age:** 13
**Link:** https://css-library.hg0428.repl.co/
**Tags:** html, css, javascript, game

**Short Description:**
N/A

**Long Description:**
It's... well... a CSS Library. I can't really describe it much more than the name. It's just whatever CSS I thought I would like to use, so I put it into a library. I did use it for a bunch of my projects.

---

# Projxon Login
**Age:** 12-13
**Link:** https://projxon.repl.co/
**Tags:** python, login, google-auth, google-oauth2, encryption, login, signin, signup, projxon, projxon login, css, html, javascript

**Short Description:**
N/A

**Long Description:**
Even your user name is encrypted here! Once you login, you can connect your google or replit account to it.

---

# Search The World 2
**Age:** 12-13
**Link:** https://search-the-world.hg0428.repl.co/
**Tags:** html, css, javascript, python, flask, search, search engine, web crawling, web scraper, web scrape, web scraping, web crawler, search the world, parsing

**Short Description:**
Search The World 2 was a well-styled and pretty decent search engine that I built. It even has an API.

**Long Description:**
Search The World 2 was a well-styled and pretty decent search engine that I built. It even has an API.

---

# CSISP Website
**Age:** 12
**Link:** https://csisp.projxon.repl.co/
**Tags:** html, css, python, http, http/1, http/1.1, protocol, standard

**Short Description:**
This is a website explaining the syntax and implementation of CSISP, or the Client-Server Information Share Protocol. It is a HTTP replacement I came up with.

**Long Description:**
This is a website explaining the syntax and implementation of CSISP, or the Client-Server Information Share Protocol. It is a HTTP replacement I came up with.

---

# Webr
**Age:** 12
**Link:** https://webr.projxon.repl.co/
**Tags:** html, python, http, http/1, http/1.1, server

**Short Description:**
This is a Python library for servers with no external dependancies! It's very similar to Flask, but slightly more low level. I never finished it, and I never published it, but it taught me how to build HTTP servers from scratch with only sockets.

**Long Description:**
This is a Python library for servers with no external dependancies! It's very similar to Flask, but slightly more low level. I never finished it, and I never published it, but it taught me how to build HTTP servers from scratch with only sockets.

---

# My Original Profile Page
**Age:** 12
**Link:** https://hg0428.repl.co
**Tags:** html, css, javascript, python, flask, profile, portfolio

**Short Description:**
N/A

**Long Description:**
N/A

---

# AmazingActiveProgrammingBot
**Age:** 12
**Link:** https://top.gg/bot/745166643990233118?tab=updates
**Tags:** discord bot, python

**Short Description:**
N/A

**Long Description:**
A Discord Bot that was very popular for a while. When Replit made a bunch of changes, the bot went down, and has not been running consistently since.

---

# Search The World 1
**Age:** 12
**Link:** https://search-engine.hg0428.repl.co/
**Tags:** html, css, javascript, python, flask, search, search engine, web crawling, web scraper, web scrape, web scraping, web crawler, search the world, parsing

**Short Description:**
N/A

**Long Description:**
N/A

---

# Idea Generator V1
**Age:** 12
**Link:** https://idea-generator.hg0428.repl.co/
**Tags:** html, python, flask, ideas, nlp

**Short Description:**
N/A

**Long Description:**
N/A

---

# Smartbot
**Age:** 12
**Link:** https://replit.com/@hg0428/chatter
**Tags:** python, nlp, nltk, chatbot

**Short Description:**
Uses NLP to create a chatbot. Pretty simple. No generative AI, just pre-defined patterns. Used Python's nltk library.

**Long Description:**
Uses NLP to create a chatbot. Pretty simple. No generative AI, just pre-defined patterns. Used Python's nltk library.

---

# Original Aardvark docs
**Age:** 12
**Link:** https://aardvark.readthedocs.io/en/latest/
**Tags:** aardvark, aardvark programming language, adk, interpretter, programming language, language, website, docs, readthedocs

**Short Description:**
The docs for the original Aardvark.

**Long Description:**
The docs for the original Aardvark.

---

# Aardvark website
**Age:** 12
**Link:** https://aardvark-website.programit.repl.co/
**Tags:** aardvark, aardvark programming language, adk, interpretter, programming language, language, package manager, ape, website, html, css, js, javascript

**Short Description:**
This website has barely been updated since it was created. It hosts the original APE (a package manager for Aardvark), which actually still works.

**Long Description:**
This website has barely been updated since it was created. It hosts the original APE (a package manager for Aardvark), which actually still works.

---

# The original Aardvark: 0.7.4 - 0.8.7
**Age:** 12
**Link:** https://replit.com/talk/share/Aardvark-The-language-that-covers-all-of-your-needs/51790
**Tags:** aardvark, aardvark programming language, adk, python, regex, interpretter, programming language, language

**Short Description:**
Aardvark was born out of the Replit LangJam, a programming competition where each team built a full programming language. The winner recieved $10,000 and a spot as an official language on Replit. It was @PlasDev, @ZDev1, and I on a team against some of the most experienced coders around. We didn't win, but we started something that would never die. A project that forever strives to make programming easy and powerful, revolutionizing coding the world around. Aardvark has never died, it has always inspired the minds of programmers around the world to join the cause. Though the team has changed and shifted, our purpose never will.

**Long Description:**
Aardvark was born out of the Replit LangJam, a programming competition where each team built a full programming language. The winner recieved $10,000 and a spot as an official language on Replit. It was @PlasDev, @ZPlus4, and I on a team against some of the most experienced coders around. We didn't win, but we started something that would never die. A project that forever strives to make programming easy and powerful, revolutionizing coding the world around. Aardvark has never died, it has always inspired the minds of programmers around the world to join the cause. Though the team has changed and shifted, our purpose never will.

---

# Self-Reproducing Program
**Age:** 11
**Link:** N/A
**Tags:** python

**Short Description:**
Let it run, and it will eventually take up all your computer's storage space!

**Long Description:**
Let it run, and it will eventually take up all your computer's storage space!

---

# Information-based Password Cracker
**Age:** 11
**Link:** https://replit.com/talk/share/Information-based-Password-Cracker/31781
**Tags:** python, password cracker

**Short Description:**
This program has a brute force system, but also includes an "Information-based Password Cracker", which takes in user information such as name, birthday, significant number, names, or things and applies them procedurally to common password patterns.

**Long Description:**
This program has a brute force system, but also includes an "Information-based Password Cracker", which takes in user information such as name, birthday, significant number, names, or things and applies them procedurally to common password patterns.

---

# Simple Cipher
**Age:** 11
**Link:** N/A
**Tags:** python, cypher

**Short Description:**
N/A

**Long Description:**
N/A

---

# Python Autocorrect
**Age:** 11
**Link:** https://replit.com/@hg0428/autocorrect
**Tags:** python, autocorrect, nlp

**Short Description:**
This program uses a list of english words and nltk's 'edit_distance' function to autocorrect misspelled words in user input.

**Long Description:**
This program uses a list of english words and nltk's 'edit_distance' function to autocorrect misspelled words in user input.

---

# Python Operating System Version 2.1.9
**Age:** 11
**Link:** https://replit.com/talk/share/Python-Operating-System-Version-219/21243
**Tags:** python, programming language, shell

**Short Description:**
This was my very first published project that I still have. It is a very complete shell emulator, including commands and functions.

**Long Description:**
This was my very first published project that I still have. It is a very complete shell emulator, including commands and functions. There were earlier versions, but I don't have them anymore.

---
