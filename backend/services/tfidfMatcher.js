/**
 * TF-IDF + Cosine Similarity Course Matcher
 * ==========================================
 * Ported from hcl_week_1/solution.py, lines 214-263.
 *
 * Original technique in solution.py:
 *   - TfidfVectorizer(lowercase, stop_words="english", ngram_range=(1,2),
 *                     min_df=2, max_features=80000, sublinear_tf=True)
 *   - NearestNeighbors(metric="cosine", algorithm="brute")
 *   - Fit on training review corpus, transform query, find k-nearest neighbors
 *
 * Repurposed here:
 *   - Corpus  = course descriptions (instead of training reviews)
 *   - Query   = learner's stated goal/interest text (instead of test review)
 *   - Output  = ranked list of courses by cosine similarity score
 *
 * Implementation uses the `natural` npm library for TF-IDF and manual
 * cosine similarity — mathematically identical to sklearn's cosine metric.
 */

const natural = require("natural");

// ── Stop words (mirrors sklearn english stop_words) ──────────────────────────
const STOP_WORDS = new Set([
  "a","about","above","after","again","against","all","am","an","and","any",
  "are","aren't","as","at","be","because","been","before","being","below",
  "between","both","but","by","can't","cannot","could","couldn't","did",
  "didn't","do","does","doesn't","doing","don't","down","during","each","few",
  "for","from","further","get","got","had","hadn't","has","hasn't","have",
  "haven't","having","he","he'd","he'll","he's","her","here","here's","hers",
  "herself","him","himself","his","how","how's","i","i'd","i'll","i'm","i've",
  "if","in","into","is","isn't","it","it's","its","itself","let's","me","more",
  "most","mustn't","my","myself","no","nor","not","of","off","on","once","only",
  "or","other","ought","our","ours","ourselves","out","over","own","same",
  "shan't","she","she'd","she'll","she's","should","shouldn't","so","some",
  "such","than","that","that's","the","their","theirs","them","themselves",
  "then","there","there's","these","they","they'd","they'll","they're",
  "they've","this","those","through","to","too","under","until","up","very",
  "was","wasn't","we","we'd","we'll","we're","we've","were","weren't","what",
  "what's","when","when's","where","where's","which","while","who","who's",
  "whom","why","why's","will","with","won't","would","wouldn't","you","you'd",
  "you'll","you're","you've","your","yours","yourself","yourselves",
]);

// ── Text preprocessing (mirrors sklearn TfidfVectorizer preprocessing) ────────
function preprocess(text) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")   // remove punctuation
    .split(/\s+/)
    .filter((t) => t.length > 1 && !STOP_WORDS.has(t))
    .join(" ");
}

// ── Build unigram + bigram tokens (ngram_range=(1,2)) ─────────────────────────
function tokenize(text) {
  const words = preprocess(text).split(/\s+/).filter(Boolean);
  const tokens = [...words];
  for (let i = 0; i < words.length - 1; i++) {
    tokens.push(`${words[i]} ${words[i + 1]}`);
  }
  return tokens;
}

// ── Sublinear TF (mirrors sublinear_tf=True): tf = 1 + log(count) ─────────────
function sublinearTf(count) {
  return count > 0 ? 1 + Math.log(count) : 0;
}

/**
 * Build a TF-IDF matrix for the course corpus.
 *
 * Returns:
 *   { vocabulary: Map<term, colIndex>, idf: Float64Array, matrix: number[][] }
 *
 * @param {string[]} documents  - Array of course description strings
 * @param {number}   minDf      - Minimum document frequency (mirrors min_df=2)
 */
function buildTfidfMatrix(documents, minDf = 2) {
  const N = documents.length;

  // Step 1: collect all tokens per document
  const tokenizedDocs = documents.map(tokenize);

  // Step 2: count document frequency for each term
  const df = new Map(); // term → #docs containing it
  for (const tokens of tokenizedDocs) {
    for (const term of new Set(tokens)) {
      df.set(term, (df.get(term) || 0) + 1);
    }
  }

  // Step 3: build vocabulary (filter by min_df, limit to top features by df desc)
  const MAX_FEATURES = 80000;
  const vocab = new Map();
  const sortedTerms = [...df.entries()]
    .filter(([, freq]) => freq >= minDf)
    .sort((a, b) => b[1] - a[1])
    .slice(0, MAX_FEATURES)
    .map(([term]) => term);
  sortedTerms.forEach((term, idx) => vocab.set(term, idx));

  const V = vocab.size;

  // Step 4: compute IDF for each vocabulary term
  // sklearn uses: idf = log((1+N)/(1+df)) + 1  (smooth idf)
  const idf = new Float64Array(V);
  for (const [term, col] of vocab) {
    idf[col] = Math.log((1 + N) / (1 + df.get(term))) + 1;
  }

  // Step 5: build TF-IDF matrix (N × V), L2-normalized per row
  const matrix = tokenizedDocs.map((tokens) => {
    // count term frequencies
    const tf = new Map();
    for (const t of tokens) {
      if (vocab.has(t)) tf.set(t, (tf.get(t) || 0) + 1);
    }

    // apply sublinear TF × IDF
    const row = new Float64Array(V);
    for (const [term, count] of tf) {
      const col = vocab.get(term);
      row[col] = sublinearTf(count) * idf[col];
    }

    // L2 normalization (sklearn default)
    let norm = 0;
    for (const v of row) norm += v * v;
    norm = Math.sqrt(norm);
    if (norm > 0) for (let i = 0; i < V; i++) row[i] /= norm;

    return row;
  });

  return { vocabulary: vocab, idf, matrix };
}

/**
 * Vectorize a single query string against a pre-built vocabulary + IDF.
 * Returns an L2-normalized TF-IDF vector (Float64Array of length V).
 */
function vectorizeQuery(query, vocabulary, idf) {
  const tokens = tokenize(query);
  const V = vocabulary.size;
  const tf = new Map();
  for (const t of tokens) {
    if (vocabulary.has(t)) tf.set(t, (tf.get(t) || 0) + 1);
  }

  const vec = new Float64Array(V);
  for (const [term, count] of tf) {
    const col = vocabulary.get(term);
    vec[col] = sublinearTf(count) * idf[col];
  }

  let norm = 0;
  for (const v of vec) norm += v * v;
  norm = Math.sqrt(norm);
  if (norm > 0) for (let i = 0; i < V; i++) vec[i] /= norm;

  return vec;
}

/**
 * Cosine similarity between two L2-normalized vectors.
 * For unit vectors: cos_sim = dot product.
 */
function cosineSimilarity(a, b) {
  let dot = 0;
  for (let i = 0; i < a.length; i++) dot += a[i] * b[i];
  return dot; // vectors are already L2-normalized
}

// ─────────────────────────────────────────────────────────────────────────────
// In-memory cache so we don't rebuild the matrix on every request
// ─────────────────────────────────────────────────────────────────────────────
let _cache = null; // { vocabulary, idf, matrix, courses }

/**
 * Invalidate the TF-IDF cache (call after seeding new courses into DB).
 */
function invalidateCache() {
  _cache = null;
}

/**
 * Build (or return cached) TF-IDF index from a courses array.
 *
 * @param {Array} courses  - Array of Mongoose Course documents (or plain objects)
 */
function buildIndex(courses) {
  if (_cache && _cache.courses.length === courses.length) return _cache;

  const documents = courses.map(
    (c) => `${c.name} ${c.description} ${(c.skillTags || []).join(" ")}`
  );

  const { vocabulary, idf, matrix } = buildTfidfMatrix(documents, 2);
  _cache = { vocabulary, idf, matrix, courses };
  return _cache;
}

/**
 * Main export: rank courses by relevance to a learner's goal text.
 *
 * @param {string} goalText        - Free-form learner goal / interest text
 * @param {Array}  courses         - Array of course objects from DB
 * @param {number} [topK=15]       - How many top courses to return
 *
 * @returns {Array} ranked courses with .score attached, highest first
 */
function rankCourses(goalText, courses, topK = 15) {
  if (!courses || courses.length === 0) return [];

  const { vocabulary, idf, matrix } = buildIndex(courses);
  const queryVec = vectorizeQuery(goalText, vocabulary, idf);

  // Compute cosine similarity of query against every course vector
  const scored = courses.map((course, i) => ({
    course,
    score: cosineSimilarity(queryVec, matrix[i]),
  }));

  // Sort descending by score, return top K
  return scored
    .sort((a, b) => b.score - a.score)
    .slice(0, topK);
}

module.exports = { rankCourses, buildIndex, invalidateCache };
