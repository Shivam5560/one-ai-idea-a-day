# Covered so far

Written by tools/check.mjs. Read it before you choose or write a topic: nothing is taught twice.

## Day 1: What encoding means
Made 2026-12-24. Ideas: A model never sees words; Subwords win the middle; Same question, different price; An id is only a seat number; An embedding is a table row; Context moves the word; An encoder reads both ways; The clue came too late; Most LLMs are decoders.
Sources: Measured on 24 Dec 2026 with GPT-2 small, BERT base uncased and T5 small from Hugging Face, and the tokenizers cl100k_base and o200k_base

## Day 2: How a tokenizer is built
Made 2026-12-24. Ideas: The most common pair wins; Build your own; The training text decides; Walls go up first; New words replay the rules; More pieces, less gain; Bytes catch every sign; Nobody taught it grammar; Some pieces never learned.
Sources: Measured on 24 Dec 2026 with the tokenizers of GPT-2, BERT base uncased, T5 small and GPT-4, and the word table of GPT-2 small, all from Hugging Face; Three BPE tokenizers trained the same day with tokenizers 0.23.3 on 30 MB each of Simple English Wikipedia, Hindi Wikipedia (both 2023-11-01) and Python code (CodeXGLUE); BPE for words: Sennrich and others 2016, https://arxiv.org/abs/1508.07909; Pieces across spaces: SuperBPE 2025, https://arxiv.org/abs/2503.13423; Pieces that were hardly trained: Land and Bartolo 2024, https://arxiv.org/abs/2405.05417

## Day 3: The spaCy pipeline
Made 2026-12-24. Ideas: Rules cut the text first; Every word gets a kind; One line, four views; Links show who did what; Names are found by moves; Endings give words away; One reader, two helpers; The parser builds with moves; Small letters hide names.
Sources: Measured on 24 Dec 2026 with spaCy 3.8.21 and en_core_web_sm 3.8.0, on four processor cores; Test of small letters and capitals: 1,000 paragraphs of Simple English Wikipedia (2023-11-01). Speed: 400 paragraphs, 30,889 tokens, middle one of three runs; Scores and settings of the pipeline: the meta and config files inside en_core_web_sm 3.8.0; How the parts are connected: https://spacy.io/models#design; How the tokenizer works: https://spacy.io/usage/linguistic-features#how-tokenizer-works

## Day 4: TF-IDF and BM25
Made 2026-12-25. Ideas: Plain counting rewards “the”; Rare words weigh more; Search it yourself; The tenth time adds little; Long pages pay a toll; The index opens few drawers; Each part earns its place; The word cutter decides; It cannot read meaning.
Sources: Measured on 25 Dec 2026 on 241,787 pages of Simple English Wikipedia (2023-11-01, wikimedia/wikipedia on Hugging Face) with BM25, k1 = 1.2 and b = 0.75; Hits in the first ten: SciFact from the BEIR collection, 5,183 texts and 300 test questions (BeIR/scifact on Hugging Face). Search by meaning: all-MiniLM-L6-v2, texts cut at 256 tokens; Rare words count more: Spärck Jones 1972, https://doi.org/10.1108/eb026526; BM25: Robertson and others, Okapi at TREC-3, 1994, https://www.microsoft.com/en-us/research/wp-content/uploads/2016/02/okapi_trec3.pdf; Default settings: https://www.elastic.co/guide/en/elasticsearch/reference/current/index-modules-similarity.html and https://lucene.apache.org/core/9_0_0/core/org/apache/lucene/search/similarities/BM25Similarity.html

## Day 5: Word2Vec
Made 2026-12-25. Ideas: Alike words share neighbours; A window makes the lessons; Calculate with words; Pull one, push five; Order grows out of chaos; Opposites fly side by side; The window sets the taste; The famous sum needs help; It learns our habits too.
Sources: Trained on 25 Dec 2026 with gensim 4.4.0 on 37.5 million words of Simple English Wikipedia (2023-11-01): skip-gram, 100 numbers, window 5, 5 random words, 3 rounds. For the two window sizes: 4 rounds with window 1, 1 round with window 10; Likeness, word sums and jobs measured the same day with word2vec-google-news-300, from about 100 billion words of news, https://huggingface.co/fse/word2vec-google-news-300; Word2Vec: Mikolov and others 2013, https://arxiv.org/abs/1301.3781 and https://arxiv.org/abs/1310.4546; What it calculates: Levy and Goldberg 2014, https://papers.nips.cc/paper/5477-neural-word-embedding-as-implicit-matrix-factorization; Small and large windows: Levy and Goldberg 2014, Dependency-Based Word Embeddings, https://aclanthology.org/P14-2050/; Habits in the vectors: Bolukbasi and others 2016, https://arxiv.org/abs/1607.06520
