# Covered so far

Written by tools/check.mjs. Read it before you choose or write a topic: nothing is taught twice.

## Day 1: What encoding means
Made 2026-12-24. Ideas: A model never sees words; Subwords win the middle; Same question, different price; An id is only a seat number; An embedding is a table row; Context moves the word; An encoder reads both ways; The clue came too late; Most LLMs are decoders.
Sources: Measured on 24 Dec 2026 with GPT-2 small, BERT base uncased and T5 small from Hugging Face, and the tokenizers cl100k_base and o200k_base

## Day 2: How a tokenizer is built
Made 2026-12-24. Ideas: The most common pair wins; Build your own; The training text decides; Walls go up first; New words replay the rules; More pieces, less gain; Bytes catch every sign; Nobody taught it grammar; Some pieces never learned.
Sources: Measured on 24 Dec 2026 with the tokenizers of GPT-2, BERT base uncased, T5 small and GPT-4, and the word table of GPT-2 small, all from Hugging Face; Three BPE tokenizers trained the same day with tokenizers 0.23.3 on 30 MB each of Simple English Wikipedia, Hindi Wikipedia (both 2023-11-01) and Python code (CodeXGLUE); BPE for words: Sennrich and others 2016, https://arxiv.org/abs/1508.07909; Pieces across spaces: SuperBPE 2025, https://arxiv.org/abs/2503.13423; Pieces that were hardly trained: Land and Bartolo 2024, https://arxiv.org/abs/2405.05417
