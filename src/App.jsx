import React, { useState, useRef, useCallback, useMemo } from 'react';

// ─────────────────────────────────────────────
// SYNONYM MAP (100+ pairs)
// ─────────────────────────────────────────────
const SYNONYM_GROUPS = [
  // Programming Languages
  ['javascript', 'js', 'ecmascript', 'es6', 'es2015'],
  ['typescript', 'ts'],
  ['python', 'py', 'python3'],
  ['c#', 'csharp', 'c sharp', 'dotnet', '.net'],
  ['c++', 'cpp', 'cplusplus'],
  ['ruby', 'rb'],
  ['golang', 'go'],
  ['rust', 'rs'],
  ['java', 'jvm'],
  ['php', 'laravel php'],
  ['swift', 'ios swift'],
  ['kotlin', 'kt'],
  ['scala', 'sc'],
  ['r', 'rlang', 'r language'],
  ['sql', 'structured query language', 'mysql', 'postgresql', 'postgres', 'mssql', 'sql server', 'sqlite', 'mariadb'],
  ['nosql', 'mongodb', 'mongo', 'dynamodb', 'cassandra', 'couchdb', 'firebase', 'firestore'],
  ['html', 'html5', 'hypertext markup language'],
  ['css', 'css3', 'cascading style sheets', 'scss', 'sass', 'less', 'stylesheets'],

  // Frontend Frameworks
  ['react', 'reactjs', 'react.js', 'react js'],
  ['next', 'nextjs', 'next.js', 'next js'],
  ['vue', 'vuejs', 'vue.js', 'vue js'],
  ['nuxt', 'nuxtjs', 'nuxt.js'],
  ['angular', 'angularjs', 'angular.js'],
  ['svelte', 'sveltejs', 'sveltekit'],
  ['tailwind', 'tailwindcss', 'tailwind css'],
  ['bootstrap', 'bootstrap css', 'bootstrap5'],
  ['material ui', 'mui', 'material design'],

  // Backend / Runtime
  ['node', 'nodejs', 'node.js', 'node js'],
  ['express', 'expressjs', 'express.js'],
  ['fastapi', 'fast api'],
  ['django', 'django rest framework', 'drf'],
  ['flask', 'flask python'],
  ['spring', 'spring boot', 'springboot'],
  ['nest', 'nestjs', 'nest.js'],
  ['deno', 'denojs'],
  ['bun', 'bunjs'],

  // AI / ML
  ['artificial intelligence', 'ai', 'ia', 'inteligencia artificial'],
  ['machine learning', 'ml', 'aprendizaje automatico', 'aprendizaje automático'],
  ['deep learning', 'dl', 'aprendizaje profundo'],
  ['natural language processing', 'nlp', 'procesamiento de lenguaje natural', 'pln'],
  ['computer vision', 'cv', 'vision por computadora', 'visión por computadora', 'vision artificial'],
  ['large language model', 'llm', 'llms', 'modelo de lenguaje', 'modelos de lenguaje'],
  ['generative ai', 'genai', 'gen ai', 'ia generativa'],
  ['neural network', 'neural networks', 'redes neuronales', 'red neuronal'],
  ['tensorflow', 'tf', 'keras'],
  ['pytorch', 'torch'],
  ['scikit-learn', 'sklearn', 'scikit learn'],
  ['hugging face', 'huggingface', 'hf', 'transformers'],
  ['openai', 'gpt', 'chatgpt', 'gpt-4', 'gpt-3', 'gpt4', 'gpt3'],
  ['claude', 'anthropic', 'claude api'],
  ['langchain', 'lang chain'],
  ['vector database', 'vector db', 'vectordb', 'pinecone', 'weaviate', 'chroma', 'chromadb', 'qdrant'],
  ['rag', 'retrieval augmented generation', 'generación aumentada por recuperación'],
  ['prompt engineering', 'ingeniería de prompts', 'prompting'],

  // Cloud / DevOps
  ['amazon web services', 'aws'],
  ['google cloud', 'gcp', 'google cloud platform'],
  ['microsoft azure', 'azure'],
  ['docker', 'containers', 'contenedores', 'containerization'],
  ['kubernetes', 'k8s'],
  ['ci/cd', 'ci cd', 'cicd', 'continuous integration', 'continuous deployment', 'integración continua', 'despliegue continuo'],
  ['github actions', 'gh actions'],
  ['terraform', 'iac', 'infrastructure as code', 'infraestructura como código'],
  ['linux', 'unix', 'bash', 'shell'],
  ['serverless', 'lambda', 'cloud functions', 'sin servidor'],

  // Tools / Platforms
  ['git', 'github', 'gitlab', 'bitbucket', 'version control', 'control de versiones'],
  ['jira', 'atlassian', 'confluence'],
  ['figma', 'sketch', 'adobe xd', 'diseño ui'],
  ['postman', 'insomnia', 'api testing'],
  ['make.com', 'make', 'integromat'],
  ['zapier', 'automatizacion', 'automatización'],
  ['n8n', 'n8n.io', 'workflow automation'],
  ['airtable', 'air table'],
  ['notion', 'notion.so'],
  ['bubble', 'bubble.io'],
  ['wordpress', 'wp'],
  ['shopify', 'ecommerce', 'e-commerce', 'comercio electrónico'],
  ['power bi', 'powerbi', 'tableau', 'data visualization', 'visualización de datos'],

  // Data
  ['data analysis', 'análisis de datos', 'analisis de datos', 'data analytics'],
  ['data science', 'ciencia de datos'],
  ['data engineering', 'ingeniería de datos', 'ingenieria de datos'],
  ['etl', 'extract transform load', 'extracción transformación carga'],
  ['big data', 'hadoop', 'spark', 'apache spark'],
  ['pandas', 'numpy', 'scipy', 'matplotlib'],

  // Soft Skills
  ['leadership', 'liderazgo', 'team lead', 'líder de equipo', 'lider de equipo', 'team leadership'],
  ['communication', 'comunicación', 'comunicacion', 'communication skills'],
  ['teamwork', 'trabajo en equipo', 'collaboration', 'colaboración', 'team player'],
  ['problem solving', 'resolución de problemas', 'resolucion de problemas', 'analytical thinking', 'pensamiento analítico'],
  ['project management', 'gestión de proyectos', 'gestion de proyectos', 'pm'],
  ['agile', 'scrum', 'kanban', 'metodologías ágiles', 'metodologias agiles', 'agile methodology'],
  ['time management', 'gestión del tiempo', 'gestion del tiempo'],
  ['critical thinking', 'pensamiento crítico', 'pensamiento critico'],
  ['creativity', 'creatividad', 'creative thinking'],
  ['adaptability', 'adaptabilidad', 'flexibility', 'flexibilidad'],
  ['attention to detail', 'atención al detalle', 'atencion al detalle'],
  ['self-motivated', 'automotivado', 'proactivo', 'proactive', 'self motivated'],
  ['customer service', 'atención al cliente', 'atencion al cliente', 'servicio al cliente'],
  ['negotiation', 'negociación', 'negociacion'],
  ['presentation', 'presentación', 'public speaking', 'oratoria'],
  ['mentoring', 'mentoría', 'coaching'],

  // Education
  ['bachelor', 'licenciatura', 'grado', "bachelor's degree", 'titulo universitario', 'título universitario', 'bsc', 'ba'],
  ['master', 'maestría', 'maestria', "master's degree", 'msc', 'mba', 'postgrado', 'posgrado'],
  ['phd', 'doctorado', 'doctorate', 'doctor', 'ph.d.'],
  ['certification', 'certificación', 'certificacion', 'certified', 'certificado'],
  ['bootcamp', 'intensive course', 'curso intensivo'],
  ['computer science', 'ciencias de la computación', 'ingeniería en sistemas', 'ingenieria en sistemas', 'cs', 'informática', 'informatica'],
  ['engineering', 'ingeniería', 'ingenieria'],

  // Languages
  ['english', 'inglés', 'ingles'],
  ['spanish', 'español', 'espanol', 'castellano'],
  ['french', 'francés', 'frances', 'français'],
  ['german', 'alemán', 'aleman', 'deutsch'],
  ['portuguese', 'portugués', 'portugues'],
  ['mandarin', 'chinese', 'chino', 'mandarín'],
  ['bilingual', 'bilingüe', 'bilingue'],

  // Experience levels
  ['senior', 'sr', 'sr.', 'lead', 'principal'],
  ['junior', 'jr', 'jr.', 'entry level', 'nivel inicial'],
  ['mid-level', 'mid level', 'semi-senior', 'semi senior', 'ssr'],
  ['intern', 'internship', 'practicante', 'prácticas', 'pasante', 'pasantía'],

  // API / Architecture
  ['rest', 'restful', 'rest api', 'restful api', 'api rest'],
  ['graphql', 'graph ql'],
  ['microservices', 'microservicios', 'micro services'],
  ['monolith', 'monolítico', 'monolithic'],
  ['websocket', 'websockets', 'ws', 'socket.io', 'real-time', 'tiempo real'],
  ['oauth', 'oauth2', 'authentication', 'autenticación', 'auth'],

  // Testing
  ['testing', 'tests', 'pruebas', 'qa', 'quality assurance'],
  ['unit testing', 'pruebas unitarias', 'jest', 'mocha', 'pytest'],
  ['e2e', 'end to end', 'cypress', 'playwright', 'selenium'],
  ['tdd', 'test driven development', 'desarrollo guiado por pruebas'],

  // Mobile
  ['react native', 'rn', 'react-native'],
  ['flutter', 'dart'],
  ['mobile development', 'desarrollo móvil', 'desarrollo movil', 'mobile app'],
  ['ios', 'apple', 'iphone'],
  ['android', 'google play'],

  // Security
  ['cybersecurity', 'ciberseguridad', 'security', 'seguridad', 'infosec'],
  ['penetration testing', 'pentesting', 'ethical hacking', 'hacking ético'],

  // Design
  ['ui/ux', 'ui ux', 'ux/ui', 'ux ui', 'user experience', 'experiencia de usuario', 'user interface', 'interfaz de usuario'],
  ['responsive design', 'diseño responsivo', 'responsive', 'mobile first', 'mobile-first'],
];

// Build lookup: word -> group index
const synonymLookup = new Map();
SYNONYM_GROUPS.forEach((group, idx) => {
  group.forEach((term) => {
    synonymLookup.set(term.toLowerCase(), idx);
  });
});

function areSynonyms(a, b) {
  const la = a.toLowerCase();
  const lb = b.toLowerCase();
  if (la === lb) return true;
  const ga = synonymLookup.get(la);
  const gb = synonymLookup.get(lb);
  if (ga !== undefined && ga === gb) return true;
  // partial match for multi-word
  if (la.includes(lb) || lb.includes(la)) return true;
  return false;
}

function findSynonymGroup(term) {
  const idx = synonymLookup.get(term.toLowerCase());
  if (idx !== undefined) return SYNONYM_GROUPS[idx];
  return null;
}

// ─────────────────────────────────────────────
// KEYWORD EXTRACTION
// ─────────────────────────────────────────────
const STOP_WORDS_EN = new Set([
  'the','a','an','and','or','but','is','are','was','were','be','been','being',
  'have','has','had','do','does','did','will','would','shall','should','may',
  'might','can','could','must','need','to','of','in','for','on','with','at',
  'by','from','as','into','through','during','before','after','above','below',
  'between','out','off','over','under','again','further','then','once','here',
  'there','when','where','why','how','all','each','every','both','few','more',
  'most','other','some','such','no','nor','not','only','own','same','so',
  'than','too','very','just','about','also','if','it','its','we','our','you',
  'your','they','their','this','that','these','those','what','which','who',
  'whom','up','down','i','me','my','he','him','his','she','her',
]);
const STOP_WORDS_ES = new Set([
  'el','la','los','las','un','una','unos','unas','y','o','pero','es','son',
  'fue','era','ser','estar','haber','ha','han','hacer','como','para','por',
  'con','en','de','del','al','a','su','sus','se','que','si','no','más',
  'muy','ya','lo','le','les','nos','te','me','mi','tu','yo','él','ella',
  'ellos','ellas','este','esta','estos','estas','ese','esa','esos','esas',
  'un','uno','todo','toda','todos','todas','otro','otra','otros','otras',
  'sobre','entre','desde','hasta','sin','hacia','según','durante','contra',
  'también','puede','donde','cuando','porque','cada','e','u',
]);

const WEIGHT_MARKERS_HIGH = [
  'required','indispensable','must have','must-have','obligatorio','imprescindible',
  'necesario','essential','mandatory','excluyente',
];
const WEIGHT_MARKERS_LOW = [
  'desirable','nice to have','nice-to-have','preferred','preferible','deseable',
  'valorable','plus','bonus','idealmente','ideally',
];

function extractKeywords(text) {
  // Normalize
  const normalized = text
    .toLowerCase()
    .replace(/[•\-–—]/g, ' ')
    .replace(/[()[\]{}<>]/g, ' ')
    .replace(/[,;:]/g, ' ')
    .replace(/\s+/g, ' ');

  const lines = text.toLowerCase().split(/\n/);
  const keywords = [];
  const seen = new Set();

  // Check each synonym group against the full text
  SYNONYM_GROUPS.forEach((group) => {
    for (const term of group) {
      const regex = new RegExp(`\\b${term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i');
      if (regex.test(normalized)) {
        const canonical = group[0];
        if (!seen.has(canonical)) {
          seen.add(canonical);
          // Determine weight by checking surrounding context
          let weight = 1.5; // default
          const termIdx = normalized.indexOf(term);
          const context = normalized.substring(Math.max(0, termIdx - 80), termIdx + term.length + 80);
          if (WEIGHT_MARKERS_HIGH.some((m) => context.includes(m))) weight = 2;
          else if (WEIGHT_MARKERS_LOW.some((m) => context.includes(m))) weight = 1;
          keywords.push({ term: canonical, weight, matchedAs: term });
        }
        break;
      }
    }
  });

  // Also extract standalone tokens not in synonym groups (2+ chars, not stop words)
  const tokens = normalized.split(/\s+/);
  const multiWordCandidates = [];
  for (let i = 0; i < tokens.length - 1; i++) {
    multiWordCandidates.push(tokens[i] + ' ' + tokens[i + 1]);
    if (i < tokens.length - 2) {
      multiWordCandidates.push(tokens[i] + ' ' + tokens[i + 1] + ' ' + tokens[i + 2]);
    }
  }

  tokens.forEach((t) => {
    if (t.length < 3) return;
    if (STOP_WORDS_EN.has(t) || STOP_WORDS_ES.has(t)) return;
    if (seen.has(t)) return;
    if (synonymLookup.has(t)) return; // already captured via group
    // skip purely numeric
    if (/^\d+$/.test(t)) return;
  });

  return keywords;
}

// ─────────────────────────────────────────────
// YEARS OF EXPERIENCE EXTRACTION
// ─────────────────────────────────────────────
function extractYearsRequired(text) {
  const patterns = [
    /(\d+)\+?\s*(?:years?|años?)\s*(?:of\s*)?(?:experience|experiencia)/i,
    /(?:experience|experiencia)\s*(?:of\s*)?(\d+)\+?\s*(?:years?|años?)/i,
    /(\d+)\+?\s*(?:years?|años?)\s*(?:de\s*)?(?:experience|experiencia)/i,
    /mínimo\s*(\d+)\s*(?:years?|años?)/i,
    /minimum\s*(\d+)\s*(?:years?|años?)/i,
    /at\s*least\s*(\d+)\s*(?:years?|años?)/i,
  ];
  for (const p of patterns) {
    const m = text.match(p);
    if (m) return parseInt(m[1], 10);
  }
  return null;
}

function extractYearsFromCV(text) {
  const patterns = [
    /(\d+)\+?\s*(?:years?|años?)\s*(?:of\s*)?(?:experience|experiencia)/i,
    /(\d{4})\s*[-–]\s*(?:present|actual|actualidad|current)/i,
  ];
  for (const p of patterns) {
    const m = text.match(p);
    if (m) {
      if (m[1].length === 4) {
        return new Date().getFullYear() - parseInt(m[1], 10);
      }
      return parseInt(m[1], 10);
    }
  }
  // Try to find date ranges and sum
  const rangePattern = /(\d{4})\s*[-–]\s*(\d{4})/g;
  let totalYears = 0;
  let match;
  while ((match = rangePattern.exec(text)) !== null) {
    totalYears += parseInt(match[2], 10) - parseInt(match[1], 10);
  }
  return totalYears > 0 ? totalYears : null;
}

// ─────────────────────────────────────────────
// EDUCATION EXTRACTION
// ─────────────────────────────────────────────
const EDUCATION_LEVELS = {
  phd: 4, doctorado: 4, doctorate: 4,
  master: 3, maestría: 3, maestria: 3, msc: 3, mba: 3, postgrado: 3, posgrado: 3,
  bachelor: 2, licenciatura: 2, grado: 2, bsc: 2, ba: 2, título: 2, titulo: 2, ingeniero: 2, ingeniería: 2, ingenieria: 2,
  bootcamp: 1, diploma: 1, certificado: 1, certification: 1, certificación: 1, associate: 1, técnico: 1, tecnico: 1,
};

function extractEducationLevel(text) {
  const lower = text.toLowerCase();
  let maxLevel = 0;
  let label = null;
  for (const [key, level] of Object.entries(EDUCATION_LEVELS)) {
    if (lower.includes(key) && level > maxLevel) {
      maxLevel = level;
      label = key;
    }
  }
  return { level: maxLevel, label };
}

// ─────────────────────────────────────────────
// MAIN ANALYSIS ENGINE
// ─────────────────────────────────────────────
function analyzeCVvsJob(cvText, jobText, language) {
  const isES = language === 'es';
  const jobKeywords = extractKeywords(jobText);
  const cvLower = cvText.toLowerCase();
  const jobLower = jobText.toLowerCase();

  // Match keywords
  const strengths = [];
  const weaknesses = [];
  let weightedMatches = 0;
  let totalWeight = 0;

  jobKeywords.forEach((kw) => {
    totalWeight += kw.weight;
    const group = findSynonymGroup(kw.term);
    const termsToCheck = group || [kw.term];
    let found = false;
    let matchedTerm = '';
    for (const t of termsToCheck) {
      const regex = new RegExp(`\\b${t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i');
      if (regex.test(cvLower)) {
        found = true;
        matchedTerm = t;
        break;
      }
    }
    if (found) {
      weightedMatches += kw.weight;
      strengths.push({
        type: 'skill',
        keyword: kw.term,
        detail: isES
          ? `Se encontr\u00f3 "${matchedTerm}" en tu CV, requerido como "${kw.matchedAs}" en la vacante`
          : `Found "${matchedTerm}" in your CV, required as "${kw.matchedAs}" in the job posting`,
        weight: kw.weight,
      });
    } else {
      weaknesses.push({
        type: 'skill',
        keyword: kw.term,
        detail: isES
          ? `No se encontr\u00f3 "${kw.term}" en tu CV (mencionado como "${kw.matchedAs}" en la vacante)`
          : `"${kw.term}" not found in your CV (mentioned as "${kw.matchedAs}" in the posting)`,
        weight: kw.weight,
      });
    }
  });

  // Years of experience
  const yearsRequired = extractYearsRequired(jobText);
  const yearsInCV = extractYearsFromCV(cvText);
  if (yearsRequired) {
    totalWeight += 2;
    if (yearsInCV && yearsInCV >= yearsRequired) {
      weightedMatches += 2;
      strengths.push({
        type: 'experience',
        keyword: isES ? 'experiencia' : 'experience',
        detail: isES
          ? `Tu experiencia (${yearsInCV} a\u00f1os) cumple o supera lo requerido (${yearsRequired} a\u00f1os)`
          : `Your experience (${yearsInCV} years) meets or exceeds the requirement (${yearsRequired} years)`,
        weight: 2,
      });
    } else {
      const cvYrs = yearsInCV || '?';
      weaknesses.push({
        type: 'experience',
        keyword: isES ? 'experiencia' : 'experience',
        detail: isES
          ? `La vacante pide ${yearsRequired} a\u00f1os de experiencia. Tu CV muestra ~${cvYrs} a\u00f1os`
          : `The job requires ${yearsRequired} years of experience. Your CV shows ~${cvYrs} years`,
        weight: 2,
      });
      if (yearsInCV) {
        weightedMatches += Math.min(1.5, (yearsInCV / yearsRequired) * 2);
      }
    }
  }

  // Education
  const jobEdu = extractEducationLevel(jobText);
  const cvEdu = extractEducationLevel(cvText);
  if (jobEdu.level > 0) {
    totalWeight += 1.5;
    if (cvEdu.level >= jobEdu.level) {
      weightedMatches += 1.5;
      strengths.push({
        type: 'education',
        keyword: isES ? 'educaci\u00f3n' : 'education',
        detail: isES
          ? `Tu nivel educativo (${cvEdu.label}) cumple con lo solicitado (${jobEdu.label})`
          : `Your education level (${cvEdu.label}) meets the requirement (${jobEdu.label})`,
        weight: 1.5,
      });
    } else if (cvEdu.level > 0) {
      weightedMatches += 0.75;
      weaknesses.push({
        type: 'education',
        keyword: isES ? 'educaci\u00f3n' : 'education',
        detail: isES
          ? `La vacante solicita nivel "${jobEdu.label}" pero tu CV muestra "${cvEdu.label}"`
          : `The job requires "${jobEdu.label}" level but your CV shows "${cvEdu.label}"`,
        weight: 1.5,
      });
    } else {
      weaknesses.push({
        type: 'education',
        keyword: isES ? 'educaci\u00f3n' : 'education',
        detail: isES
          ? `La vacante solicita nivel "${jobEdu.label}" pero no se detect\u00f3 nivel educativo en tu CV`
          : `The job requires "${jobEdu.label}" level but no education level detected in your CV`,
        weight: 1.5,
      });
    }
  }

  // Calculate score
  const rawScore = totalWeight > 0 ? (weightedMatches / totalWeight) * 100 : 50;
  const matchScore = Math.min(100, Math.max(0, Math.round(rawScore)));

  // Generate recommendations
  const recommendations = [];
  // Missing high-weight skills
  const highWeightMissing = weaknesses.filter((w) => w.weight >= 1.5 && w.type === 'skill');
  if (highWeightMissing.length > 0) {
    recommendations.push({
      title: isES ? 'Agrega habilidades clave faltantes' : 'Add missing key skills',
      detail: isES
        ? `Considera incluir experiencia o conocimiento en: ${highWeightMissing.map((w) => w.keyword).join(', ')}`
        : `Consider including experience or knowledge in: ${highWeightMissing.map((w) => w.keyword).join(', ')}`,
    });
  }

  // Adjacent skills suggestion
  const matchedSkills = strengths.filter((s) => s.type === 'skill').map((s) => s.keyword);
  const adjacentSuggestions = [];
  weaknesses.filter((w) => w.type === 'skill').forEach((w) => {
    const group = findSynonymGroup(w.keyword);
    if (group) {
      // Check if any matched skill is in a "related" domain
      matchedSkills.forEach((ms) => {
        const msGroup = findSynonymGroup(ms);
        if (msGroup && msGroup !== group) {
          // Simple adjacency: same broad domain
        }
      });
    }
    // If the missing skill is "adjacent" to something they have
    const missingLower = w.keyword.toLowerCase();
    const adjacencies = {
      react: ['javascript', 'typescript', 'vue', 'angular', 'next'],
      vue: ['javascript', 'typescript', 'react', 'angular', 'nuxt'],
      angular: ['javascript', 'typescript', 'react', 'vue'],
      node: ['javascript', 'typescript', 'express', 'nest'],
      python: ['django', 'flask', 'fastapi', 'machine learning'],
      'machine learning': ['python', 'data science', 'deep learning', 'artificial intelligence'],
      docker: ['kubernetes', 'ci/cd', 'linux'],
      kubernetes: ['docker', 'ci/cd', 'linux'],
      aws: ['google cloud', 'microsoft azure', 'docker'],
      typescript: ['javascript'],
      javascript: ['typescript'],
    };
    if (adjacencies[missingLower]) {
      const hasAdjacent = adjacencies[missingLower].some((adj) =>
        matchedSkills.some((ms) => areSynonyms(ms, adj))
      );
      if (hasAdjacent) {
        adjacentSuggestions.push(w.keyword);
      }
    }
  });

  if (adjacentSuggestions.length > 0) {
    recommendations.push({
      title: isES ? 'Habilidades adyacentes detectadas' : 'Adjacent skills detected',
      detail: isES
        ? `Tienes habilidades relacionadas. Podr\u00edas agregar: ${adjacentSuggestions.join(', ')} si tienes algo de experiencia`
        : `You have related skills. Consider adding: ${adjacentSuggestions.join(', ')} if you have any experience with them`,
    });
  }

  // Keyword optimization recommendation
  recommendations.push({
    title: isES ? 'Optimiza con palabras clave' : 'Optimize with keywords',
    detail: isES
      ? 'Usa exactamente las mismas palabras que aparecen en la vacante. Los sistemas ATS buscan coincidencias exactas'
      : 'Use the exact same words that appear in the job posting. ATS systems look for exact matches',
  });

  if (matchScore < 70) {
    recommendations.push({
      title: isES ? 'Reescribe tu resumen profesional' : 'Rewrite your professional summary',
      detail: isES
        ? 'Tu resumen/perfil debe incluir las principales palabras clave de la vacante en las primeras 3 l\u00edneas'
        : 'Your summary/profile should include the main keywords from the job posting in the first 3 lines',
    });
  }

  recommendations.push({
    title: isES ? 'Cuantifica tus logros' : 'Quantify your achievements',
    detail: isES
      ? 'Usa n\u00fameros y m\u00e9tricas: "Increment\u00e9 ventas 30%" es mejor que "Increment\u00e9 ventas"'
      : 'Use numbers and metrics: "Increased sales by 30%" is better than "Increased sales"',
  });

  // ── Generate Optimized CV ──
  const optimizedCV = generateOptimizedCV(cvText, jobText, jobKeywords, strengths, weaknesses, language);

  return {
    matchScore,
    strengths,
    weaknesses,
    recommendations,
    optimizedCV,
    totalKeywords: jobKeywords.length,
    matchedKeywords: strengths.filter((s) => s.type === 'skill').length,
  };
}

// ─────────────────────────────────────────────
// CV OPTIMIZER
// ─────────────────────────────────────────────
function generateOptimizedCV(cvText, jobText, jobKeywords, strengths, weaknesses, language) {
  const isES = language === 'es';
  const lines = cvText.split('\n');
  const optimizedLines = [];
  const missingSkills = weaknesses.filter((w) => w.type === 'skill').map((w) => w.keyword);
  const matchedSkills = strengths.filter((s) => s.type === 'skill').map((s) => s.keyword);
  const allRelevantSkills = [...matchedSkills, ...missingSkills.slice(0, 5)];

  // Try to detect sections
  const sectionHeaders = {
    profile: /^(profile|perfil|resumen|summary|about|acerca|objetivo|objective)/i,
    experience: /^(experience|experiencia|work|empleo|historial|employment)/i,
    education: /^(education|educaci[oó]n|formaci[oó]n|studies|estudios|academic)/i,
    skills: /^(skills|habilidades|competencias|technologies|tecnolog[ií]as|tools|herramientas)/i,
    languages: /^(languages|idiomas)/i,
    certifications: /^(certifications|certificaciones|courses|cursos)/i,
  };

  let currentSection = 'header';
  let profileFound = false;
  let skillsFound = false;
  let addedOptimizedProfile = false;
  let addedOptimizedSkills = false;
  const changes = []; // track changes for highlighting

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const trimmed = line.trim();

    // Detect section changes
    for (const [section, pattern] of Object.entries(sectionHeaders)) {
      if (pattern.test(trimmed)) {
        currentSection = section;
        if (section === 'profile') profileFound = true;
        if (section === 'skills') skillsFound = true;
        break;
      }
    }

    if (currentSection === 'profile' && !addedOptimizedProfile && trimmed.length > 0 && !sectionHeaders.profile.test(trimmed)) {
      // Replace the profile/summary content with an optimized version
      // Collect all profile lines
      const profileLines = [line];
      let j = i + 1;
      while (j < lines.length) {
        const nextTrimmed = lines[j].trim();
        let isNextSection = false;
        for (const pattern of Object.values(sectionHeaders)) {
          if (pattern.test(nextTrimmed)) { isNextSection = true; break; }
        }
        if (isNextSection || (nextTrimmed === '' && j > i + 1)) break;
        profileLines.push(lines[j]);
        j++;
      }

      // Generate optimized profile
      const topSkills = allRelevantSkills.slice(0, 8);
      const originalProfile = profileLines.join(' ').trim();
      let optimizedProfile;
      if (isES) {
        optimizedProfile = `Profesional con experiencia en ${topSkills.slice(0, 4).join(', ')}. ${originalProfile} Competencias clave: ${topSkills.join(', ')}.`;
      } else {
        optimizedProfile = `Professional with experience in ${topSkills.slice(0, 4).join(', ')}. ${originalProfile} Key competencies: ${topSkills.join(', ')}.`;
      }

      optimizedLines.push(optimizedProfile);
      changes.push({ line: optimizedLines.length, type: 'modified' });
      addedOptimizedProfile = true;
      i = j - 1; // skip consumed lines
      continue;
    }

    if (currentSection === 'skills' && !addedOptimizedSkills && trimmed.length > 0 && !sectionHeaders.skills.test(trimmed)) {
      // Collect existing skills lines
      const skillLines = [line];
      let j = i + 1;
      while (j < lines.length) {
        const nextTrimmed = lines[j].trim();
        let isNextSection = false;
        for (const pattern of Object.values(sectionHeaders)) {
          if (pattern.test(nextTrimmed)) { isNextSection = true; break; }
        }
        if (isNextSection) break;
        if (nextTrimmed.length > 0) skillLines.push(lines[j]);
        j++;
      }

      // Reorder: matched skills first, then existing, then add missing
      const existingSkillText = skillLines.join(' ');
      const orderedSkills = [];
      // First: matched skills from job
      matchedSkills.forEach((s) => {
        orderedSkills.push(s.charAt(0).toUpperCase() + s.slice(1));
      });
      // Then add any from original not yet included
      const originalTokens = existingSkillText.split(/[,•\-|\/]+/).map((t) => t.trim()).filter((t) => t.length > 1);
      originalTokens.forEach((t) => {
        if (!orderedSkills.some((os) => areSynonyms(os, t))) {
          orderedSkills.push(t);
        }
      });
      // Add missing skills (marked)
      const addedNew = [];
      missingSkills.slice(0, 5).forEach((ms) => {
        const cap = ms.charAt(0).toUpperCase() + ms.slice(1);
        if (!orderedSkills.some((os) => areSynonyms(os, ms))) {
          orderedSkills.push(cap);
          addedNew.push(cap);
        }
      });

      optimizedLines.push(orderedSkills.join(' | '));
      changes.push({ line: optimizedLines.length, type: 'modified' });
      if (addedNew.length > 0) {
        const note = isES
          ? `[+ Agregadas: ${addedNew.join(', ')}]`
          : `[+ Added: ${addedNew.join(', ')}]`;
        optimizedLines.push(note);
        changes.push({ line: optimizedLines.length, type: 'added' });
      }
      addedOptimizedSkills = true;
      i = j - 1;
      continue;
    }

    optimizedLines.push(line);
  }

  // If no profile section was found, add one at the top after the first line (name)
  if (!profileFound) {
    const topSkills = allRelevantSkills.slice(0, 8);
    const profileText = isES
      ? `\nPerfil Profesional\n${`Profesional con experiencia en ${topSkills.slice(0, 4).join(', ')}. Competencias clave incluyen ${topSkills.join(', ')}.`}`
      : `\nProfessional Profile\n${`Professional with experience in ${topSkills.slice(0, 4).join(', ')}. Key competencies include ${topSkills.join(', ')}.`}`;
    optimizedLines.splice(1, 0, profileText);
    changes.push({ line: 2, type: 'added' });
    changes.push({ line: 3, type: 'added' });
  }

  // If no skills section, add one
  if (!skillsFound) {
    const header = isES ? '\nHabilidades T\u00e9cnicas' : '\nTechnical Skills';
    const allSkills = [...matchedSkills.map((s) => s.charAt(0).toUpperCase() + s.slice(1))];
    missingSkills.slice(0, 5).forEach((ms) => {
      const cap = ms.charAt(0).toUpperCase() + ms.slice(1);
      if (!allSkills.some((s) => areSynonyms(s, ms))) allSkills.push(cap);
    });
    optimizedLines.push(header);
    optimizedLines.push(allSkills.join(' | '));
    changes.push({ line: optimizedLines.length - 1, type: 'added' });
    changes.push({ line: optimizedLines.length, type: 'added' });
  }

  return {
    text: optimizedLines.join('\n'),
    changes,
    addedSkills: missingSkills.slice(0, 5),
    reorderedSkills: matchedSkills,
  };
}

// ─────────────────────────────────────────────
// SAMPLE DATA
// ─────────────────────────────────────────────
const SAMPLE_CV_ES = `Juan P\u00e9rez Garc\u00eda
Desarrollador Full Stack | Ciudad de M\u00e9xico

Perfil
Desarrollador de software con 4 a\u00f1os de experiencia en desarrollo web. Apasionado por la tecnolog\u00eda y la resoluci\u00f3n de problemas.

Experiencia
Desarrollador Full Stack - TechCorp (2021 - Actual)
- Desarrollo de aplicaciones web con React y Node.js
- Implementaci\u00f3n de APIs REST con Express
- Base de datos MongoDB y PostgreSQL
- Trabajo en equipo usando metodolog\u00eda Scrum

Desarrollador Junior - StartupMX (2019 - 2021)
- Desarrollo frontend con HTML, CSS y JavaScript
- Mantenimiento de aplicaciones en PHP
- Soporte t\u00e9cnico y documentaci\u00f3n

Educaci\u00f3n
Licenciatura en Ingenier\u00eda en Sistemas - UNAM (2015 - 2019)

Habilidades
JavaScript, React, Node.js, Express, MongoDB, PostgreSQL, HTML, CSS, Git, Scrum

Idiomas
Espa\u00f1ol (Nativo), Ingl\u00e9s (Intermedio B1)`;

const SAMPLE_JOB_ES = `Senior Full Stack Developer - FinTech Innovadora

Estamos buscando un Desarrollador Full Stack Senior para unirse a nuestro equipo de tecnolog\u00eda.

Requisitos indispensables:
- 5+ a\u00f1os de experiencia en desarrollo de software
- Dominio de React y TypeScript
- Experiencia con Node.js y APIs RESTful
- Experiencia con bases de datos SQL y NoSQL
- Conocimiento de Docker y CI/CD
- Experiencia con servicios cloud (AWS o GCP)
- Ingl\u00e9s avanzado (B2+)

Requisitos deseables:
- Experiencia con Kubernetes
- Conocimiento de Machine Learning o IA
- Experiencia en el sector fintech
- Certificaciones cloud

Lo que ofrecemos:
- Salario competitivo
- Trabajo remoto
- Seguro de gastos m\u00e9dicos`;

const SAMPLE_CV_EN = `Sarah Johnson
Full Stack Developer | San Francisco, CA

Profile
Software developer with 3 years of experience building web applications. Strong problem-solving skills and passion for clean code.

Experience
Full Stack Developer - WebTech Inc. (2021 - Present)
- Built and maintained React applications with TypeScript
- Developed REST APIs using Node.js and Express
- Managed PostgreSQL and Redis databases
- Participated in Agile/Scrum ceremonies

Junior Developer - CodeStart (2020 - 2021)
- Frontend development with HTML, CSS, JavaScript
- Basic Python scripting for data processing
- Bug fixing and code reviews

Education
B.S. Computer Science - UC Berkeley (2016 - 2020)

Skills
JavaScript, TypeScript, React, Node.js, Express, PostgreSQL, Redis, HTML, CSS, Git, Agile

Languages
English (Native), Spanish (Basic A2)`;

const SAMPLE_JOB_EN = `Senior Software Engineer - AI Platform

We are looking for a Senior Software Engineer to join our AI Platform team.

Required:
- 5+ years of software development experience
- Strong proficiency in Python and TypeScript
- Experience with React and modern frontend frameworks
- Experience with cloud services (AWS or GCP)
- Knowledge of Docker and Kubernetes
- Understanding of Machine Learning concepts
- Experience with CI/CD pipelines

Nice to have:
- Experience with LLMs and prompt engineering
- Knowledge of vector databases
- Experience with data pipelines and ETL
- GraphQL experience

Benefits:
- Competitive salary
- Remote-first culture
- Health insurance`;

// ─────────────────────────────────────────────
// STYLES
// ─────────────────────────────────────────────
const COLORS = {
  bg: '#0A0B0F',
  bgCard: '#12131A',
  bgInput: '#1A1B25',
  border: '#2A2B35',
  accent: '#8B5CF6',
  accentHover: '#A78BFA',
  accentDim: 'rgba(139, 92, 246, 0.15)',
  text: '#E2E8F0',
  textDim: '#94A3B8',
  textMuted: '#64748B',
  green: '#22C55E',
  greenBg: 'rgba(34, 197, 94, 0.1)',
  greenBorder: 'rgba(34, 197, 94, 0.3)',
  yellow: '#EAB308',
  yellowBg: 'rgba(234, 179, 8, 0.1)',
  yellowBorder: 'rgba(234, 179, 8, 0.3)',
  red: '#EF4444',
  redBg: 'rgba(239, 68, 68, 0.1)',
  redBorder: 'rgba(239, 68, 68, 0.3)',
};

// ─────────────────────────────────────────────
// COMPONENTS
// ─────────────────────────────────────────────

function CircularGauge({ score, size = 160 }) {
  const radius = (size - 20) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;
  const color = score >= 80 ? COLORS.green : score >= 60 ? COLORS.yellow : COLORS.red;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <circle
          cx={size / 2} cy={size / 2} r={radius}
          fill="none" stroke={COLORS.border} strokeWidth="8"
        />
        <circle
          cx={size / 2} cy={size / 2} r={radius}
          fill="none" stroke={color} strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
          style={{ transition: 'stroke-dashoffset 1.5s ease-out' }}
        />
        <text
          x={size / 2} y={size / 2 - 8}
          textAnchor="middle" dominantBaseline="middle"
          fill={color} fontSize="36" fontWeight="700" fontFamily="DM Sans"
        >
          {score}%
        </text>
        <text
          x={size / 2} y={size / 2 + 20}
          textAnchor="middle" dominantBaseline="middle"
          fill={COLORS.textDim} fontSize="12" fontFamily="DM Sans"
        >
          Match Score
        </text>
      </svg>
    </div>
  );
}

function Card({ color, borderColor, bgColor, title, children, style }) {
  return (
    <div style={{
      background: bgColor,
      border: `1px solid ${borderColor}`,
      borderRadius: 10,
      padding: '14px 16px',
      ...style,
    }}>
      {title && (
        <div style={{ color, fontWeight: 600, fontSize: 14, marginBottom: 8, fontFamily: 'DM Sans' }}>
          {title}
        </div>
      )}
      <div style={{ color: COLORS.text, fontSize: 13, lineHeight: 1.5, fontFamily: 'DM Sans' }}>
        {children}
      </div>
    </div>
  );
}

function TabButton({ active, onClick, children }) {
  return (
    <button
      onClick={onClick}
      style={{
        background: active ? COLORS.accentDim : 'transparent',
        color: active ? COLORS.accent : COLORS.textDim,
        border: `1px solid ${active ? COLORS.accent : COLORS.border}`,
        borderRadius: 8,
        padding: '8px 20px',
        cursor: 'pointer',
        fontFamily: 'DM Sans',
        fontWeight: 600,
        fontSize: 14,
        transition: 'all 0.2s',
      }}
    >
      {children}
    </button>
  );
}

function LoadingStep({ text, done }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 12,
      color: done ? COLORS.green : COLORS.textDim,
      fontSize: 14, fontFamily: 'DM Mono',
      padding: '6px 0',
      transition: 'color 0.3s',
    }}>
      <span style={{ fontSize: 16 }}>{done ? '\u2713' : '\u25CB'}</span>
      {text}
    </div>
  );
}

// ─────────────────────────────────────────────
// MAIN APP
// ─────────────────────────────────────────────
export default function App() {
  const [cvText, setCvText] = useState('');
  const [jobText, setJobText] = useState('');
  const [language, setLanguage] = useState('es');
  const [results, setResults] = useState(null);
  const [activeTab, setActiveTab] = useState('analysis');
  const [loading, setLoading] = useState(false);
  const [loadingSteps, setLoadingSteps] = useState([false, false, false, false]);
  const [copied, setCopied] = useState(false);
  const fileInputRef = useRef(null);

  const isES = language === 'es';

  const canAnalyze = cvText.trim().length >= 50 && jobText.trim().length >= 50;

  const handleFileUpload = useCallback((e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      setCvText(ev.target.result);
    };
    reader.readAsText(file);
    e.target.value = '';
  }, []);

  const loadExample = useCallback(() => {
    if (isES) {
      setCvText(SAMPLE_CV_ES);
      setJobText(SAMPLE_JOB_ES);
    } else {
      setCvText(SAMPLE_CV_EN);
      setJobText(SAMPLE_JOB_EN);
    }
    setResults(null);
  }, [isES]);

  const handleAnalyze = useCallback(() => {
    setLoading(true);
    setResults(null);
    setLoadingSteps([false, false, false, false]);
    setActiveTab('analysis');

    const steps = [400, 900, 1400, 2000];
    steps.forEach((delay, idx) => {
      setTimeout(() => {
        setLoadingSteps((prev) => {
          const next = [...prev];
          next[idx] = true;
          return next;
        });
      }, delay);
    });

    setTimeout(() => {
      const result = analyzeCVvsJob(cvText, jobText, language);
      setResults(result);
      setLoading(false);
    }, 2400);
  }, [cvText, jobText, language]);

  const handleCopy = useCallback(() => {
    if (!results) return;
    navigator.clipboard.writeText(results.optimizedCV.text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }, [results]);

  const handleDownload = useCallback(() => {
    if (!results) return;
    const blob = new Blob([results.optimizedCV.text], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'cv-optimizado.txt';
    a.click();
    URL.revokeObjectURL(url);
  }, [results]);

  const loadingLabels = isES
    ? ['Extrayendo keywords...', 'Analizando experiencia...', 'Calculando match...', 'Generando CV optimizado...']
    : ['Extracting keywords...', 'Analyzing experience...', 'Calculating match...', 'Generating optimized CV...'];

  // Diff view for comparison tab
  const diffView = useMemo(() => {
    if (!results) return { original: [], optimized: [] };
    const origLines = cvText.split('\n');
    const optLines = results.optimizedCV.text.split('\n');
    return { original: origLines, optimized: optLines };
  }, [results, cvText]);

  return (
    <div style={{
      minHeight: '100vh',
      background: COLORS.bg,
      color: COLORS.text,
      fontFamily: "'DM Sans', sans-serif",
    }}>
      {/* Global styles */}
      <style>{`
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { background: ${COLORS.bg}; margin: 0; }
        ::selection { background: ${COLORS.accentDim}; color: ${COLORS.accent}; }
        textarea:focus, button:focus-visible { outline: 2px solid ${COLORS.accent}; outline-offset: 2px; }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: ${COLORS.bgCard}; }
        ::-webkit-scrollbar-thumb { background: ${COLORS.border}; border-radius: 3px; }
        ::-webkit-scrollbar-thumb:hover { background: ${COLORS.textMuted}; }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.5; } }
      `}</style>

      {/* HEADER */}
      <header style={{
        borderBottom: `1px solid ${COLORS.border}`,
        padding: '16px 32px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        background: COLORS.bgCard,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{
            width: 36, height: 36, borderRadius: 10,
            background: `linear-gradient(135deg, ${COLORS.accent}, #6D28D9)`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 18, fontWeight: 700, color: '#fff',
          }}>
            CV
          </div>
          <div>
            <div style={{ fontWeight: 700, fontSize: 18, color: COLORS.text }}>
              CV Optimizer <span style={{ color: COLORS.accent }}>AI</span>
            </div>
            <div style={{ fontSize: 12, color: COLORS.textMuted }}>
              {isES ? 'Analiza y optimiza tu CV con inteligencia artificial' : 'Analyze and optimize your CV with artificial intelligence'}
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          {/* Language toggle */}
          <div style={{
            display: 'flex', borderRadius: 8,
            border: `1px solid ${COLORS.border}`,
            overflow: 'hidden',
          }}>
            {['es', 'en'].map((lang) => (
              <button
                key={lang}
                onClick={() => setLanguage(lang)}
                style={{
                  padding: '6px 14px',
                  background: language === lang ? COLORS.accent : 'transparent',
                  color: language === lang ? '#fff' : COLORS.textDim,
                  border: 'none', cursor: 'pointer',
                  fontFamily: 'DM Sans', fontWeight: 600, fontSize: 13,
                  transition: 'all 0.2s',
                }}
              >
                {lang === 'es' ? 'ES' : 'EN'}
              </button>
            ))}
          </div>

          {/* Load example button */}
          <button
            onClick={loadExample}
            style={{
              padding: '6px 16px',
              background: 'transparent',
              color: COLORS.accent,
              border: `1px solid ${COLORS.accent}`,
              borderRadius: 8,
              cursor: 'pointer',
              fontFamily: 'DM Sans',
              fontWeight: 600,
              fontSize: 13,
              transition: 'all 0.2s',
            }}
          >
            {isES ? 'Cargar ejemplo' : 'Load example'}
          </button>
        </div>
      </header>

      {/* MAIN CONTENT */}
      <div style={{
        display: 'flex',
        minHeight: 'calc(100vh - 69px)',
      }}>
        {/* LEFT PANEL - INPUTS */}
        <div style={{
          width: '42%',
          minWidth: 380,
          borderRight: `1px solid ${COLORS.border}`,
          padding: 24,
          display: 'flex',
          flexDirection: 'column',
          gap: 20,
          overflowY: 'auto',
        }}>
          {/* CV Input */}
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minHeight: 200 }}>
            <div style={{
              display: 'flex', justifyContent: 'space-between', alignItems: 'center',
              marginBottom: 8,
            }}>
              <label style={{ fontWeight: 600, fontSize: 14, color: COLORS.text }}>
                {isES ? 'Tu CV' : 'Your CV'}
              </label>
              <div style={{ display: 'flex', gap: 8 }}>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".txt,.text"
                  onChange={handleFileUpload}
                  style={{ display: 'none' }}
                />
                <button
                  onClick={() => fileInputRef.current?.click()}
                  style={{
                    padding: '4px 12px',
                    background: COLORS.bgInput,
                    color: COLORS.textDim,
                    border: `1px solid ${COLORS.border}`,
                    borderRadius: 6,
                    cursor: 'pointer',
                    fontFamily: 'DM Sans',
                    fontSize: 12,
                  }}
                >
                  {isES ? 'Subir archivo' : 'Upload file'} (.txt)
                </button>
                {cvText.length > 0 && (
                  <span style={{ fontSize: 12, color: COLORS.textMuted, alignSelf: 'center' }}>
                    {cvText.length} chars
                  </span>
                )}
              </div>
            </div>
            <textarea
              value={cvText}
              onChange={(e) => setCvText(e.target.value)}
              placeholder={isES ? 'Pega tu CV aqu\u00ed...' : 'Paste your CV here...'}
              style={{
                flex: 1,
                minHeight: 200,
                background: COLORS.bgInput,
                color: COLORS.text,
                border: `1px solid ${COLORS.border}`,
                borderRadius: 10,
                padding: 16,
                fontFamily: "'DM Mono', monospace",
                fontSize: 13,
                lineHeight: 1.6,
                resize: 'vertical',
                transition: 'border-color 0.2s',
              }}
            />
          </div>

          {/* Job Description Input */}
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minHeight: 200 }}>
            <div style={{
              display: 'flex', justifyContent: 'space-between', alignItems: 'center',
              marginBottom: 8,
            }}>
              <label style={{ fontWeight: 600, fontSize: 14, color: COLORS.text }}>
                {isES ? 'Descripci\u00f3n de la Vacante' : 'Job Description'}
              </label>
              {jobText.length > 0 && (
                <span style={{ fontSize: 12, color: COLORS.textMuted }}>
                  {jobText.length} chars
                </span>
              )}
            </div>
            <textarea
              value={jobText}
              onChange={(e) => setJobText(e.target.value)}
              placeholder={isES ? 'Pega la descripci\u00f3n de la vacante...' : 'Paste the job description...'}
              style={{
                flex: 1,
                minHeight: 200,
                background: COLORS.bgInput,
                color: COLORS.text,
                border: `1px solid ${COLORS.border}`,
                borderRadius: 10,
                padding: 16,
                fontFamily: "'DM Mono', monospace",
                fontSize: 13,
                lineHeight: 1.6,
                resize: 'vertical',
                transition: 'border-color 0.2s',
              }}
            />
          </div>

          {/* Analyze Button */}
          <button
            onClick={handleAnalyze}
            disabled={!canAnalyze || loading}
            style={{
              width: '100%',
              padding: '14px 24px',
              background: canAnalyze && !loading
                ? `linear-gradient(135deg, ${COLORS.accent}, #6D28D9)`
                : COLORS.bgInput,
              color: canAnalyze && !loading ? '#fff' : COLORS.textMuted,
              border: 'none',
              borderRadius: 10,
              cursor: canAnalyze && !loading ? 'pointer' : 'not-allowed',
              fontFamily: 'DM Sans',
              fontWeight: 700,
              fontSize: 16,
              transition: 'all 0.3s',
              opacity: canAnalyze && !loading ? 1 : 0.5,
            }}
          >
            {loading
              ? (isES ? 'Analizando...' : 'Analyzing...')
              : (isES ? 'Analizar CV' : 'Analyze CV')}
          </button>

          {!canAnalyze && (cvText.length > 0 || jobText.length > 0) && (
            <div style={{ fontSize: 12, color: COLORS.textMuted, textAlign: 'center' }}>
              {isES
                ? 'Ambos campos necesitan al menos 50 caracteres'
                : 'Both fields need at least 50 characters'}
            </div>
          )}
        </div>

        {/* RIGHT PANEL - RESULTS */}
        <div style={{
          flex: 1,
          padding: 24,
          overflowY: 'auto',
          maxHeight: 'calc(100vh - 69px)',
        }}>
          {/* Empty state */}
          {!results && !loading && (
            <div style={{
              display: 'flex', flexDirection: 'column', alignItems: 'center',
              justifyContent: 'center', height: '100%', gap: 16,
              color: COLORS.textMuted,
            }}>
              <div style={{
                width: 80, height: 80, borderRadius: 20,
                background: COLORS.accentDim,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 32,
              }}>
                <span style={{ color: COLORS.accent }}>CV</span>
              </div>
              <div style={{ fontSize: 18, fontWeight: 600, color: COLORS.textDim }}>
                {isES ? 'Los resultados aparecer\u00e1n aqu\u00ed' : 'Results will appear here'}
              </div>
              <div style={{ fontSize: 14, maxWidth: 350, textAlign: 'center', lineHeight: 1.5 }}>
                {isES
                  ? 'Pega tu CV y la descripci\u00f3n de la vacante, luego haz clic en "Analizar CV"'
                  : 'Paste your CV and job description, then click "Analyze CV"'}
              </div>
            </div>
          )}

          {/* Loading state */}
          {loading && (
            <div style={{
              display: 'flex', flexDirection: 'column', alignItems: 'center',
              justifyContent: 'center', height: '100%', gap: 24,
            }}>
              <div style={{
                width: 60, height: 60, borderRadius: '50%',
                border: `3px solid ${COLORS.border}`,
                borderTopColor: COLORS.accent,
                animation: 'spin 1s linear infinite',
              }} />
              <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                {loadingLabels.map((label, idx) => (
                  <LoadingStep key={idx} text={label} done={loadingSteps[idx]} />
                ))}
              </div>
            </div>
          )}

          {/* Results */}
          {results && !loading && (
            <div style={{ animation: 'fadeIn 0.5s ease-out' }}>
              {/* Tabs */}
              <div style={{ display: 'flex', gap: 8, marginBottom: 24 }}>
                <TabButton active={activeTab === 'analysis'} onClick={() => setActiveTab('analysis')}>
                  {isES ? 'An\u00e1lisis' : 'Analysis'}
                </TabButton>
                <TabButton active={activeTab === 'optimized'} onClick={() => setActiveTab('optimized')}>
                  {isES ? 'CV Optimizado' : 'Optimized CV'}
                </TabButton>
                <TabButton active={activeTab === 'comparison'} onClick={() => setActiveTab('comparison')}>
                  {isES ? 'Comparaci\u00f3n' : 'Comparison'}
                </TabButton>
              </div>

              {/* TAB: Analysis */}
              {activeTab === 'analysis' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                  {/* Score + Stats row */}
                  <div style={{ display: 'flex', gap: 20, alignItems: 'flex-start', flexWrap: 'wrap' }}>
                    <div style={{
                      background: COLORS.bgCard,
                      border: `1px solid ${COLORS.border}`,
                      borderRadius: 14,
                      padding: 24,
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      minWidth: 200,
                    }}>
                      <CircularGauge score={results.matchScore} />
                      <div style={{ marginTop: 12, fontSize: 13, color: COLORS.textDim, textAlign: 'center' }}>
                        {results.matchedKeywords}/{results.totalKeywords} {isES ? 'keywords encontradas' : 'keywords matched'}
                      </div>
                    </div>

                    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 12, minWidth: 250 }}>
                      <div style={{
                        display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 12,
                      }}>
                        <div style={{
                          background: COLORS.greenBg, border: `1px solid ${COLORS.greenBorder}`,
                          borderRadius: 10, padding: '12px 16px', textAlign: 'center',
                        }}>
                          <div style={{ fontSize: 24, fontWeight: 700, color: COLORS.green }}>
                            {results.strengths.length}
                          </div>
                          <div style={{ fontSize: 12, color: COLORS.green }}>
                            {isES ? 'Fortalezas' : 'Strengths'}
                          </div>
                        </div>
                        <div style={{
                          background: COLORS.redBg, border: `1px solid ${COLORS.redBorder}`,
                          borderRadius: 10, padding: '12px 16px', textAlign: 'center',
                        }}>
                          <div style={{ fontSize: 24, fontWeight: 700, color: COLORS.red }}>
                            {results.weaknesses.length}
                          </div>
                          <div style={{ fontSize: 12, color: COLORS.red }}>
                            {isES ? 'Debilidades' : 'Weaknesses'}
                          </div>
                        </div>
                        <div style={{
                          background: COLORS.yellowBg, border: `1px solid ${COLORS.yellowBorder}`,
                          borderRadius: 10, padding: '12px 16px', textAlign: 'center',
                        }}>
                          <div style={{ fontSize: 24, fontWeight: 700, color: COLORS.yellow }}>
                            {results.recommendations.length}
                          </div>
                          <div style={{ fontSize: 12, color: COLORS.yellow }}>
                            {isES ? 'Tips' : 'Tips'}
                          </div>
                        </div>
                      </div>
                      {/* Quick summary */}
                      <div style={{
                        background: COLORS.bgCard, border: `1px solid ${COLORS.border}`,
                        borderRadius: 10, padding: 16,
                      }}>
                        <div style={{ fontSize: 13, color: COLORS.textDim, lineHeight: 1.6 }}>
                          {results.matchScore >= 80
                            ? (isES ? 'Excelente coincidencia. Tu CV se alinea muy bien con esta vacante.' : 'Excellent match. Your CV aligns very well with this job posting.')
                            : results.matchScore >= 60
                              ? (isES ? 'Buena coincidencia con \u00e1reas de mejora. Revisa las recomendaciones para optimizar tu CV.' : 'Good match with areas for improvement. Check the recommendations to optimize your CV.')
                              : (isES ? 'Coincidencia baja. Te recomendamos revisar las debilidades y usar el CV optimizado.' : 'Low match. We recommend reviewing the weaknesses and using the optimized CV.')}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Strengths */}
                  {results.strengths.length > 0 && (
                    <div>
                      <h3 style={{ fontSize: 16, fontWeight: 700, color: COLORS.green, marginBottom: 12 }}>
                        {isES ? 'Fortalezas' : 'Strengths'}
                      </h3>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                        {results.strengths.map((s, i) => (
                          <Card key={i} color={COLORS.green} borderColor={COLORS.greenBorder} bgColor={COLORS.greenBg}
                            title={s.keyword.charAt(0).toUpperCase() + s.keyword.slice(1)}
                          >
                            {s.detail}
                          </Card>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Weaknesses */}
                  {results.weaknesses.length > 0 && (
                    <div>
                      <h3 style={{ fontSize: 16, fontWeight: 700, color: COLORS.red, marginBottom: 12 }}>
                        {isES ? 'Debilidades' : 'Weaknesses'}
                      </h3>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                        {results.weaknesses.map((w, i) => (
                          <Card key={i} color={COLORS.red} borderColor={COLORS.redBorder} bgColor={COLORS.redBg}
                            title={w.keyword.charAt(0).toUpperCase() + w.keyword.slice(1)}
                          >
                            {w.detail}
                          </Card>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Recommendations */}
                  {results.recommendations.length > 0 && (
                    <div>
                      <h3 style={{ fontSize: 16, fontWeight: 700, color: COLORS.yellow, marginBottom: 12 }}>
                        {isES ? 'Recomendaciones' : 'Recommendations'}
                      </h3>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                        {results.recommendations.map((r, i) => (
                          <Card key={i} color={COLORS.yellow} borderColor={COLORS.yellowBorder} bgColor={COLORS.yellowBg}
                            title={r.title}
                          >
                            {r.detail}
                          </Card>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* TAB: Optimized CV */}
              {activeTab === 'optimized' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                  <div style={{ display: 'flex', gap: 8 }}>
                    <button
                      onClick={handleCopy}
                      style={{
                        padding: '8px 20px',
                        background: copied ? COLORS.green : COLORS.accent,
                        color: '#fff',
                        border: 'none',
                        borderRadius: 8,
                        cursor: 'pointer',
                        fontFamily: 'DM Sans',
                        fontWeight: 600,
                        fontSize: 13,
                        transition: 'all 0.2s',
                      }}
                    >
                      {copied
                        ? (isES ? 'Copiado!' : 'Copied!')
                        : (isES ? 'Copiar CV' : 'Copy CV')}
                    </button>
                    <button
                      onClick={handleDownload}
                      style={{
                        padding: '8px 20px',
                        background: 'transparent',
                        color: COLORS.accent,
                        border: `1px solid ${COLORS.accent}`,
                        borderRadius: 8,
                        cursor: 'pointer',
                        fontFamily: 'DM Sans',
                        fontWeight: 600,
                        fontSize: 13,
                      }}
                    >
                      {isES ? 'Descargar .txt' : 'Download .txt'}
                    </button>
                  </div>

                  {/* Legend */}
                  <div style={{ display: 'flex', gap: 16, fontSize: 12, color: COLORS.textDim }}>
                    <span><span style={{ display: 'inline-block', width: 12, height: 12, background: COLORS.greenBg, border: `1px solid ${COLORS.greenBorder}`, borderRadius: 3, marginRight: 4, verticalAlign: 'middle' }} /> {isES ? 'Agregado' : 'Added'}</span>
                    <span><span style={{ display: 'inline-block', width: 12, height: 12, background: COLORS.yellowBg, border: `1px solid ${COLORS.yellowBorder}`, borderRadius: 3, marginRight: 4, verticalAlign: 'middle' }} /> {isES ? 'Modificado' : 'Modified'}</span>
                  </div>

                  {/* Optimized CV text */}
                  <div style={{
                    background: COLORS.bgCard,
                    border: `1px solid ${COLORS.border}`,
                    borderRadius: 10,
                    padding: 20,
                    fontFamily: "'DM Mono', monospace",
                    fontSize: 13,
                    lineHeight: 1.7,
                    whiteSpace: 'pre-wrap',
                    wordBreak: 'break-word',
                  }}>
                    {results.optimizedCV.text.split('\n').map((line, idx) => {
                      const change = results.optimizedCV.changes.find((c) => c.line === idx + 1);
                      let bg = 'transparent';
                      let borderLeft = 'none';
                      if (change) {
                        if (change.type === 'added') {
                          bg = COLORS.greenBg;
                          borderLeft = `3px solid ${COLORS.green}`;
                        } else if (change.type === 'modified') {
                          bg = COLORS.yellowBg;
                          borderLeft = `3px solid ${COLORS.yellow}`;
                        }
                      }
                      return (
                        <div key={idx} style={{
                          background: bg,
                          borderLeft,
                          padding: change ? '2px 8px' : '0 8px',
                          marginLeft: change ? -8 : 0,
                          borderRadius: change ? 4 : 0,
                        }}>
                          {line || '\u00A0'}
                        </div>
                      );
                    })}
                  </div>

                  {/* Added skills note */}
                  {results.optimizedCV.addedSkills.length > 0 && (
                    <Card color={COLORS.accent} borderColor={COLORS.accent} bgColor={COLORS.accentDim}
                      title={isES ? 'Habilidades sugeridas' : 'Suggested skills'}
                    >
                      {isES
                        ? `Se agregaron estas habilidades de la vacante que podr\u00edas tener: ${results.optimizedCV.addedSkills.join(', ')}. Revisa y elimina las que no apliquen.`
                        : `These skills from the job posting were added as suggestions: ${results.optimizedCV.addedSkills.join(', ')}. Review and remove any that don't apply.`}
                    </Card>
                  )}
                </div>
              )}

              {/* TAB: Comparison */}
              {activeTab === 'comparison' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                  <div style={{ fontSize: 14, color: COLORS.textDim }}>
                    {isES ? 'Comparaci\u00f3n lado a lado de tu CV original vs. el optimizado' : 'Side-by-side comparison of your original CV vs. optimized'}
                  </div>
                  <div style={{ display: 'flex', gap: 16 }}>
                    {/* Original */}
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{
                        fontSize: 13, fontWeight: 600, color: COLORS.textDim,
                        marginBottom: 8, padding: '8px 12px',
                        background: COLORS.bgCard, borderRadius: '8px 8px 0 0',
                        border: `1px solid ${COLORS.border}`, borderBottom: 'none',
                      }}>
                        {isES ? 'CV Original' : 'Original CV'}
                      </div>
                      <div style={{
                        background: COLORS.bgInput,
                        border: `1px solid ${COLORS.border}`,
                        borderRadius: '0 0 8px 8px',
                        padding: 16,
                        fontFamily: "'DM Mono', monospace",
                        fontSize: 12,
                        lineHeight: 1.6,
                        whiteSpace: 'pre-wrap',
                        wordBreak: 'break-word',
                        maxHeight: 600,
                        overflowY: 'auto',
                        color: COLORS.textDim,
                      }}>
                        {cvText}
                      </div>
                    </div>
                    {/* Optimized */}
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{
                        fontSize: 13, fontWeight: 600, color: COLORS.accent,
                        marginBottom: 8, padding: '8px 12px',
                        background: COLORS.accentDim, borderRadius: '8px 8px 0 0',
                        border: `1px solid ${COLORS.accent}`, borderBottom: 'none',
                      }}>
                        {isES ? 'CV Optimizado' : 'Optimized CV'}
                      </div>
                      <div style={{
                        background: COLORS.bgInput,
                        border: `1px solid ${COLORS.accent}`,
                        borderRadius: '0 0 8px 8px',
                        padding: 16,
                        fontFamily: "'DM Mono', monospace",
                        fontSize: 12,
                        lineHeight: 1.6,
                        whiteSpace: 'pre-wrap',
                        wordBreak: 'break-word',
                        maxHeight: 600,
                        overflowY: 'auto',
                      }}>
                        {results.optimizedCV.text.split('\n').map((line, idx) => {
                          const change = results.optimizedCV.changes.find((c) => c.line === idx + 1);
                          let bg = 'transparent';
                          let color = COLORS.text;
                          if (change) {
                            bg = change.type === 'added' ? COLORS.greenBg : COLORS.yellowBg;
                            color = change.type === 'added' ? COLORS.green : COLORS.yellow;
                          }
                          return (
                            <div key={idx} style={{ background: bg, color, padding: '1px 4px', borderRadius: 2 }}>
                              {line || '\u00A0'}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
