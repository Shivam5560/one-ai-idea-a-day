// The path: one line for each day, "title|question". A new year is added at the end; days are never renumbered.
// tools/check.mjs sets READY when a day has passed its checks. START is the date of day 1; while it is empty, every ready day is open.
const READY=12,START='2026-12-25';
const PARTS=[
{to:12,tone:'ask',title:'Words into numbers',line:'How text becomes something a machine can add and compare.',days:`
What encoding means|Is an LLM an encoder?
How a tokenizer is built|Who decided where the words are cut?
The spaCy pipeline|How does spaCy find names and verbs?
TF-IDF and BM25|Why do rare words count for more?
Word2Vec|How can neighbours teach a word its meaning?
Cosine and dot product|When are two vectors alike?
Loss and gradient descent|What does a model do when it is wrong?
Softmax and cross-entropy|How do raw scores become chances?
Kernels: the SVM trick|How do you split what no line can split?
Kernels: the sliding filter|What does a small window find in text?
RNNs and why they forget|Why did the first sentence fade away?
Attention, the first idea|How does a word choose where to look?`},
{to:24,tone:'make',title:'Inside the transformer',line:'The parts of an LLM, one at a time.',days:`
Query, key and value|Why three vectors and not one?
Many heads|What does each head look at?
Position and RoPE|How does a model know the word order?
One transformer block|What do the norm and the skip line do?
Encoder, decoder or both|What did the first transformer look like?
BERT|What do you learn by filling gaps?
GPT|Why is guessing the next word enough?
Temperature, top-k, top-p|Why is the same question answered twice?
The KV cache|Why is the first token the slow one?
Pretraining and scaling laws|More data or a larger model?
Embedding models|How do you train one vector for a page?
Rerankers|Why read the question and the page together?`},
{to:36,tone:'cc',title:'Making it good and fast',line:'What happens after the first training run.',days:`
Fine-tuning with LoRA|How do you teach 7 billion weights cheaply?
RLHF and DPO|How does a model learn what people prefer?
Quantization|What is lost at 4 bits?
Kernels: code on the GPU|What does FlashAttention really save?
Mixture of experts|Why use only a few experts for each token?
Speculative decoding|How can a small model speed up a large one?
Long context|Why is the middle of a long text missed?
Reasoning models|What does more thinking time buy?
Tools and agents|How does a text model press a button?
Graphs with vectors|When does a graph beat a vector search?
Testing an LLM|How do you know that it got better?
One prompt, end to end|Can you name every step now?`},
{to:60,tone:'safe',title:'The basics, refreshed',line:'Only the ML, DL and NLP ideas that LLMs build on.',days:`
Overfitting|Why should a perfect score worry you?
Train, validation and test|Why do you need three piles of data?
Precision and recall|Which mistake costs you more?
Logistic regression|How does a line say yes or no?
Trees and boosting|Why do many weak trees win?
Clustering|How do groups appear without labels?
PCA|How do 768 numbers fit on a page?
A single neuron|What can one neuron decide?
Activation functions|Why does a network need a bend?
Backpropagation|Who gets the blame for an error?
The learning rate|What if each step is too long?
Momentum and Adam|Why remember the last steps?
Batches and epochs|How much do you read before a correction?
Dropout and weight decay|Why make learning harder on purpose?
Batch norm and layer norm|Why keep the numbers calm?
Skip connections|How does a signal survive 100 layers?
Vanishing gradients|Why do the first layers stop learning?
Autoencoders|What stays when you squeeze data?
Contrastive learning|How do pairs teach likeness?
Transfer learning|Why not start from zero?
N-gram language models|How far did counting words get?
Perplexity|How surprised is a model by a text?
BLEU and ROUGE|Can you count how good a text is?
Information and entropy|How much news is in a message?`},
{to:100,tone:'make',title:'Deeper into the LLM',line:'Attention types, context, sampling and reasoning.',days:`
Byte pair encoding by hand|Which two pieces do you glue first?
Tokens and numbers|Why is 9.11 hard for a model to read?
Chat templates|How does a model know who is speaking?
The residual stream|Where do the layers leave their notes?
Attention scores by hand|What do the numbers in the grid mean?
Scaled dot products|What if the scores get too large?
Causal masks|How is the future hidden?
Multi-query attention|Why let all heads share their keys?
Grouped-query attention|Where is the middle way?
Latent attention|Can the cache itself be squeezed?
Sliding window attention|Must each word see all the others?
Sparse and linear attention|What do you lose when you skip pairs?
Attention sinks|Why does the first token get so much attention?
Stretching RoPE|How does 8K of context become 128K?
RMSNorm and pre-norm|Why did the norm move?
SwiGLU and the wide layers|What do the feed-forward layers do?
Where facts live|Can you find Paris inside the weights?
Induction heads|How does a model copy a pattern?
In-context learning|How do examples teach without training?
Superposition|How do many ideas share one neuron?
Sparse autoencoders|Can we read what a model is thinking?
The logit lens|At which layer does the answer appear?
Greedy and beam search|Why is the best next word not enough?
Min-p and typical sampling|Which words may join the draw?
Repetition penalties|Why do models get stuck in a loop?
Constrained decoding|How can a grammar steer each token?
Logprobs|How sure is the model really?
Repeatable answers|Why is temperature 0 not always the same?
Medusa and lookahead|Can one model draft for itself?
Multi-token prediction|Why guess more than one word?
Balancing the experts|What if every token picks the same expert?
The price of context|What does a longer prompt really cost?
Context rot|Why do answers fade as the prompt grows?
Chain of thought|Why does writing the steps help?
Self-consistency|Can a vote beat one answer?
Thinking budgets|When should a model stop thinking?
Hallucinations|Why does a wrong answer sound so sure?
State space models|Can you do without attention?
Diffusion language models|Can a text appear all at once?
Reading a model card|What do the numbers on the box mean?`},
{to:140,tone:'ask',title:'Training and fine-tuning',line:'From raw text to a helper that people like.',days:`
Where training text comes from|What is in a trillion words?
Cleaning the data|What gets thrown away, and why?
Removing duplicates|Why does reading twice do harm?
Data mixtures|How much code, and how much poetry?
Synthetic data|Can a model teach a model?
Model collapse|What if models only read models?
One training step|What happens between two corrections?
Warmup and cosine schedules|Why start slowly?
Mixed precision|Why train with smaller numbers?
Gradient accumulation|How do you fake a large batch?
Gradient checkpointing|How do you trade time for memory?
Data parallel|What do eight GPUs share?
Model and pipeline parallel|How do you split one model?
ZeRO and FSDP|Who holds the notes of the optimizer?
Checkpoints and crashes|What if a GPU dies at night?
Loss curves|What does a healthy run look like?
Continued pretraining|How do you teach a whole new field?
Instruction tuning|How does a text machine become a helper?
Building a fine-tuning set|Are 1,000 good examples enough?
Prompt, RAG or fine-tune|Which one solves your problem?
LoRA rank and alpha|How thin can the extra part be?
QLoRA|How does a big model fit on one GPU?
Many adapters, one model|Can one model wear many hats?
DoRA and friends|What came after LoRA?
Merging models|Can you average two models?
Catastrophic forgetting|What does new knowledge push out?
Distillation|What can a small model learn from a big one?
Pruning|Which weights are never missed?
Reward models|How do you score a helpful answer?
PPO|Why take small, safe steps?
DPO step by step|Why drop the reward model?
KTO and ORPO|What if you only have thumbs up?
GRPO|How does a group of answers teach?
Learning from AI feedback|Can a written rule replace a rater?
Reward hacking|What if the model games the score?
Verifiable rewards|Why are maths and code good teachers?
Process rewards|Should each step get a mark?
Fine-tuning embeddings|How do you teach your own likeness?
Fine-tuning rerankers|Where do hard negatives come from?
Did the tuning help?|What do you compare before and after?`},
{to:185,tone:'chg',title:'RAG in depth',line:'Why it fails, and what to do about each fault.',days:`
RAG in one picture|What happens between question and answer?
Parsing documents|What gets lost when a PDF becomes text?
Tables and layout|How do you keep a table a table?
Fixed-size chunks|Where do you cut a page?
Semantic chunks|Can meaning decide the cut?
Overlap and parents|Why find small and read large?
Contextual chunks|What does a lonely chunk forget?
Late chunking|Why embed first and cut later?
Metadata|What does a text not say about itself?
Choosing an embedding model|Does the leaderboard fit your data?
Matryoshka vectors|How short can a vector be?
Distance and normalizing|When do cosine and dot agree?
HNSW|How do you find a neighbour in a million?
IVF|Why search only a few drawers?
Product quantization|How does a vector shrink 30 times?
Filters with vectors|Why can a filter ruin the search?
Vector databases|What do they add to an index?
Tuning BM25|What do k1 and b really turn?
Learned sparse vectors|Can keywords learn synonyms?
Hybrid search|Why do two searches beat one?
Rank fusion|How do you merge two lists fairly?
Cross-encoders at work|What does a second look cost?
ColBERT|What if every word keeps its vector?
Query rewriting|What did the user really mean?
HyDE|Why search with a made-up answer?
Splitting hard questions|One question or three?
Query routing|Which source should answer?
How many chunks|Why can more context hurt?
Order in the prompt|Where does the best chunk go?
Compressing context|What can you leave out?
Citations|How does an answer show its source?
Saying "I do not know"|When should RAG stay silent?
Fresh data|What happens when a page changes?
Access rights|Who may see which chunk?
RAG in many languages|Can a Hindi question find an English page?
GraphRAG|When do links beat likeness?
Building a knowledge graph|How does a text become facts?
Multi-hop questions|How do you follow two clues?
Text to SQL|What if the answer is in a table?
Images in RAG|Can you search a screenshot?
Agentic RAG|What if search becomes a tool?
Long context or RAG|Why not paste it all?
Recall, MRR and nDCG|How do you score a search?
Faithfulness|Does the answer stick to the page?
Finding the fault|Was it the search or the answer?`},
{to:235,tone:'cc',title:'Agents and tools',line:'Models that plan, act, remember and ask.',days:`
What an agent is|When does a chat become an agent?
The agent loop|What happens between two tool calls?
ReAct|Why think, act and look in turns?
Workflow or agent|When is a fixed path better?
Function calling|How does a model fill in a form?
Describing a tool|Why does a model pick the wrong tool?
Tool parameters|How strict should the form be?
Tool results|What should a tool send back?
Errors an agent can use|What does a good error say?
Too many tools|When does choice slow a model down?
Finding tools on demand|Must all tools be in the prompt?
MCP in one picture|Why one plug for all tools?
MCP servers|What can a server offer?
MCP hosts and clients|Who talks to whom?
MCP transports|How do the messages travel?
MCP sign-in|How does a tool know who you are?
Skills|How do you hand over know-how?
Context engineering|What belongs in the window right now?
The system prompt|What goes first, and why?
Short-term memory|What does an agent keep during a task?
Long-term memory|What is worth keeping for next week?
Compaction|How do you shorten and keep the thread?
Notes and files|Why should an agent write things down?
Planning|Should the plan come first?
Todo lists|How does a list keep an agent on track?
Reflection|Can a model find its own mistake?
Sub-agents|Why give a helper a clean desk?
Orchestrator and workers|Who splits the work?
Handing over|What must the next agent know?
Agents in debate|When do two models beat one?
Agent to agent|How do agents of two firms meet?
Agents as graphs|How do you draw the path of an agent?
Checkpoints and resume|What if step 40 of 50 fails?
Human in the loop|When should an agent ask?
Permissions|What may an agent do alone?
Sandboxes|Where can an agent break things safely?
Coding agents|How does an agent fix a bug?
Acting through code|Why call ten tools with one script?
Browser agents|How does a model use a web page?
Computer use|Can a model work with a mouse?
Deep research|How does a search agent dig?
Data agents|Can you ask a database in plain words?
Voice agents|How do you keep a call natural?
Agents on a schedule|Who starts the work at 3 AM?
The cost of an agent|Where do the tokens go?
Loops and limits|How do you stop an agent that circles?
Testing an agent|How do you grade a path?
Reading a trace|At which step did it go wrong?
Agent benchmarks|What do the scores really test?
When not to use an agent|Is one prompt enough?`},
{to:280,tone:'make',title:'LLMs in production',line:'What it takes to run one for real users.',days:`
Anatomy of an API call|What do you send, and what comes back?
Choosing a model|Big, small or both?
Writing a clear prompt|What does a model need to know?
Examples in a prompt|How many examples are enough?
Prompt structure|Why do sections and tags help?
Prompt versions|Who changed the prompt last week?
Structured output|How do you get JSON every time?
Schemas and validation|What if one field is missing?
Streaming|Why does the first word matter most?
Time to first token|What are you waiting for?
Prompt caching|Why pay twice for the same text?
Cache-friendly prompts|Why put the stable part first?
Semantic caching|When are two questions the same?
Counting cost|What does one answer cost?
Batch jobs|What if the answer can wait?
Rate limits|What happens at request 1,001?
Retries and backoff|Why wait longer each time?
Timeouts and fallbacks|What if the model does not answer?
Model routing|Can a small model take the easy ones?
Cascades|When do you call the big one?
Very long documents|How do you read 500 pages?
Summaries you can trust|What may a summary leave out?
Extraction|How do you pull facts from a letter?
Classification|When is a small model better?
Chat history|How much of the past do you send?
Personal answers|What should an app remember about you?
Model gateways|Why one door for all models?
Logging|What do you keep from each call?
Tracing|How do you follow one request?
Dashboards|Which five numbers do you watch?
User feedback|What does a thumbs down tell you?
A/B tests|Is the new prompt really better?
Shadow and canary releases|How do you change a model safely?
When a model retires|How do you move to the next one?
Quality drift|Why does quality slip without a change?
Queues and workers|What if 1,000 users come at once?
Idempotency|What if a request runs twice?
Event-driven apps|What should start a model?
LLMs in a backend|Where does the model call belong?
Showing a slow answer|What does the user see meanwhile?
Secrets and keys|Where must a key never be?
Personal data|What should never reach the model?
Growing 10 times|Which part breaks first?
Incidents|What do you do when answers go bad?
The launch checklist|Is it ready?`},
{to:310,tone:'safe',title:'Testing and safety',line:'How to know that it works, and that it does no harm.',days:`
Why evals|How do you know without guessing?
Your first test set|Which 50 questions do you pick?
Golden answers|Who decides what is right?
Checks in plain code|What can you test without a model?
LLM as a judge|Can a model grade a model?
Judge bias|Why does the longer answer win?
Rubrics|What does 4 out of 5 mean?
Pairwise comparison|Is A or B easier to judge?
Human review|Where do people still beat judges?
Agreement between raters|Do two people see the same fault?
Small samples|Is 3% better really better?
Regression tests|How do you keep old bugs away?
Evals in CI|Can a bad prompt block a merge?
Benchmarks|What does a leaderboard hide?
Contamination|Did the model see the exam before?
Error analysis|What do 100 failures have in common?
Prompt injection|What if a web page gives the orders?
Indirect injection|Can a mail take over an agent?
Jailbreaks|How do people talk a model round?
Guardrails|What do you check before and after?
The lethal trifecta|Which three powers must never meet?
Least privilege|What should a tool not be able to do?
Data leaks|How can a secret leave in an answer?
Poisoned data|What if the source itself lies?
Red teaming|How do you test your app like an attacker?
Bias and fairness|Does it treat two names the same?
Content filters|When does a filter block too much?
Watermarks|Can you tell that a model wrote it?
Rules and laws|What does the EU AI Act ask of you?
Alignment|Does it want what we want?`},
{to:335,tone:'ask',title:'Serving and hardware',line:'GPUs, memory, batches and smaller numbers.',days:`
What a GPU does|Why not use a normal processor?
GPU memory|What fills 24 GB?
Will it fit?|How do you estimate memory by hand?
Compute or bandwidth|What is the GPU waiting for?
Prefill and decode|Why does an answer have two phases?
Static batching|Why do short answers wait for long ones?
Continuous batching|How does a new request jump in?
Paged attention|What did vLLM learn from an operating system?
Prefix caching|How do users share one prompt?
Chunked prefill|How do you keep a long prompt from blocking?
Splitting prefill and decode|Why use two groups of machines?
Throughput and latency|Fast for one or fast for all?
Number formats|What is inside FP16, BF16 and FP8?
GPTQ and AWQ|Which weights deserve more care?
GGUF and llama.cpp|How does an LLM run on a laptop?
A smaller KV cache|Can the notes use fewer bits too?
Speculation in practice|When does a draft slow you down?
Tensor parallel serving|How do two GPUs answer together?
Interconnects|Why do the cables matter so much?
TPUs and other chips|What do they do differently?
Models on a phone|What fits in your pocket?
Serving engines|vLLM, SGLang or TensorRT-LLM?
Autoscaling GPUs|Why is a cold start so slow?
Load tests|How many users can it take?
Own server or API|When does your own GPU pay off?`},
{to:355,tone:'chg',title:'Beyond text',line:'Pictures, voices, video and movement.',days:`
Images as tokens|How does a picture become a sentence?
Vision transformers|What does one patch see?
CLIP|How do a photo and a sentence meet?
Vision language models|How does a chat read a photo?
Reading pages by eye|Do you still need OCR?
Charts and screenshots|Where do vision models slip?
Diffusion|How does noise become a picture?
Latent diffusion|Why paint in a small space?
Guidance|How closely should it follow the prompt?
Editing with control|How do you keep the pose?
Text inside images|Why was spelling so hard?
Speech to text|How does Whisper listen?
Text to speech|Where does a voice get its tone?
Speech to speech|Why skip the text in between?
Music and sound|What does a model hear?
Video models|How do the frames stay one story?
World models|Can a model dream up a game?
Robots and language|How do words become movement?
Any-to-any models|One model for all senses?
Judging pictures|How do you grade an image?`},
{to:365,tone:'cc',title:'One full system',line:'Everything from this year in one build.',days:`
Pick the problem|What should it do, and for whom?
Draw the system|Which boxes do you really need?
Prepare the data|What goes in first?
Build the search|Does it find the right page?
Write the prompt|What does the model see?
Add the tools|What may it do for you?
Find the faults|Where does it fail?
Make it safe|What would an attacker try?
Ship it|What do you watch on day one?
Look back, look ahead|What would you build now?`}];
const COURSE=PARTS.flatMap((p,i)=>p.days.trim().split('\n').map(s=>{const[t,q]=s.split('|');return{t,q,lv:i}})).map((d,i)=>({...d,n:i+1,ready:i<READY}));
