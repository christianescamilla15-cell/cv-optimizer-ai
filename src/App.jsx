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
// CV PARSER — Extracts structured data from CV text
// ─────────────────────────────────────────────
const SECTION_PATTERNS = {
  profile: /^(perfil\s*profesional|perfil|resumen\s*profesional|resumen|summary|professional\s*summary|professional\s*profile|profile|about\s*me|about|acerca|objetivo|objective)\s*:?\s*$/i,
  experience: /^(experiencia\s*laboral|experiencia\s*profesional|experiencia|experience|work\s*experience|professional\s*experience|employment|empleo|historial\s*laboral|historial)\s*:?\s*$/i,
  projects: /^(proyectos|projects|personal\s*projects|proyectos\s*personales|proyectos\s*destacados|key\s*projects)\s*:?\s*$/i,
  education: /^(educaci[oó]n|formaci[oó]n\s*acad[eé]mica|formaci[oó]n|education|academic\s*background|studies|estudios)\s*:?\s*$/i,
  skills: /^(habilidades\s*t[eé]cnicas|habilidades|skills|technical\s*skills|competencias\s*t[eé]cnicas|competencias|technologies|tecnolog[ií]as|tools|herramientas|tech\s*stack)\s*:?\s*$/i,
  languages: /^(idiomas|languages)\s*:?\s*$/i,
  certifications: /^(certificaciones|certifications|courses|cursos|certificates)\s*:?\s*$/i,
  competencies: /^(competencias\s*clave|key\s*competencies|soft\s*skills|habilidades\s*blandas)\s*:?\s*$/i,
};

function parseCV(text) {
  // Pre-process: insert line breaks before known section headers in unstructured text
  const sectionNames = [
    'perfil profesional', 'professional profile', 'profile', 'perfil',
    'resumen profesional', 'professional summary', 'summary', 'about me',
    'experiencia laboral', 'experiencia profesional', 'experiencia',
    'work experience', 'professional experience', 'experience', 'employment',
    'proyectos relevantes', 'proyectos destacados', 'proyectos personales',
    'proyectos', 'projects', 'personal projects', 'key projects',
    'habilidades técnicas', 'habilidades', 'technical skills', 'skills',
    'competencias técnicas', 'competencias', 'technologies', 'tech stack',
    'herramientas', 'tools',
    'educación', 'formación académica', 'formación', 'education',
    'academic background', 'studies', 'estudios',
    'idiomas', 'languages',
    'certificaciones', 'certifications', 'courses', 'cursos',
    'competencias clave', 'key competencies', 'soft skills', 'habilidades blandas',
  ];

  let processed = text;
  for (const name of sectionNames) {
    // Insert line breaks before section headers that are stuck to preceding text
    const regex = new RegExp(`([.!?\\s])\\s*(${name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})\\b`, 'gi');
    processed = processed.replace(regex, '$1\n\n$2');
  }

  const lines = processed.split('\n');
  const result = {
    name: '',
    title: '',
    contact: { phone: '', email: '', location: '', portfolio: '', github: '', linkedin: '' },
    profile: '',
    experience: [],
    projects: [],
    skills: {},
    education: [],
    languages: '',
    competencies: [],
    rawSections: {},
  };

  // Pass 1: Extract name, title, contact from the header (before first section)
  let firstSectionIdx = lines.length;
  for (let i = 0; i < lines.length; i++) {
    const trimmed = lines[i].trim();
    for (const pattern of Object.values(SECTION_PATTERNS)) {
      if (pattern.test(trimmed)) {
        firstSectionIdx = i;
        break;
      }
    }
    if (firstSectionIdx < lines.length) break;
  }

  const headerLines = lines.slice(0, firstSectionIdx).map(l => l.trim()).filter(l => l.length > 0);

  // Extract contact info from header lines
  const emailRegex = /[\w.+-]+@[\w.-]+\.\w+/;
  const phoneRegex = /(\+?\d[\d\s\-().]{7,15}\d)/;
  const urlRegex = /(https?:\/\/[^\s,|]+|(?:www\.)[^\s,|]+)/gi;
  const githubRegex = /github\.com\/[\w\-]+/i;
  const linkedinRegex = /linkedin\.com\/in\/[\w\-]+/i;
  const portfolioRegex = /(portfolio|portafolio|[\w\-]+\.(com|io|dev|me|net|org))/i;

  const contactLines = [];
  const nonContactHeaderLines = [];

  for (const hl of headerLines) {
    const hasEmail = emailRegex.test(hl);
    const hasPhone = phoneRegex.test(hl);
    const hasUrl = urlRegex.test(hl);
    const hasPipe = hl.includes('|') && (hasEmail || hasPhone || hasUrl || hl.split('|').length >= 3);

    if (hasEmail || hasPhone || (hasPipe && hl.length < 200)) {
      contactLines.push(hl);
    } else {
      nonContactHeaderLines.push(hl);
    }
  }

  // Name = first non-contact header line
  if (nonContactHeaderLines.length > 0) {
    result.name = nonContactHeaderLines[0];
  }
  // Title = second non-contact header line (if it looks like a title)
  if (nonContactHeaderLines.length > 1) {
    const candidate = nonContactHeaderLines[1];
    if (candidate.length < 120) {
      result.title = candidate;
    }
  }

  // Parse contact info
  const allContactText = contactLines.join(' | ');
  const emailMatch = allContactText.match(emailRegex);
  if (emailMatch) result.contact.email = emailMatch[0];

  const phoneMatch = allContactText.match(phoneRegex);
  if (phoneMatch) result.contact.phone = phoneMatch[1].trim();

  // URLs
  const urls = allContactText.match(/(?:https?:\/\/)?(?:www\.)?[^\s,|]+\.[^\s,|]+/gi) || [];
  for (const u of urls) {
    if (githubRegex.test(u)) result.contact.github = u;
    else if (linkedinRegex.test(u)) result.contact.linkedin = u;
    else if (!emailRegex.test(u) && portfolioRegex.test(u) && !result.contact.portfolio) result.contact.portfolio = u;
  }

  // Location: anything in contactLines that's not email/phone/url, often a city name
  const contactParts = allContactText.split(/[|·•,]/).map(p => p.trim());
  for (const part of contactParts) {
    if (!part) continue;
    if (emailRegex.test(part) || phoneRegex.test(part) || /https?:\/\//.test(part) || githubRegex.test(part) || linkedinRegex.test(part)) continue;
    if (/(ciudad|cdmx|mexico|m[eé]xico|remote|remoto|san\s|new\s|los\s|bogot|lima|buenos|madrid|barcelona|london|berlin|[A-Z][a-z]+,\s*[A-Z]{2})/i.test(part)) {
      result.contact.location = part;
      break;
    }
  }
  // Fallback: check non-contact header lines for location patterns
  if (!result.contact.location) {
    for (const hl of nonContactHeaderLines.slice(1)) {
      if (/(ciudad|cdmx|mexico|m[eé]xico|remote|remoto|[A-Z][a-z]+,\s*[A-Z]{2})/i.test(hl) && hl.length < 60) {
        result.contact.location = hl;
        break;
      }
    }
  }

  // Pass 2: Split into sections
  let currentSection = null;
  let currentContent = [];
  const sections = [];

  for (let i = firstSectionIdx; i < lines.length; i++) {
    const trimmed = lines[i].trim();
    let foundSection = null;
    for (const [sectionName, pattern] of Object.entries(SECTION_PATTERNS)) {
      if (pattern.test(trimmed)) {
        foundSection = sectionName;
        break;
      }
    }
    if (foundSection) {
      if (currentSection) {
        sections.push({ name: currentSection, lines: currentContent });
      }
      currentSection = foundSection;
      currentContent = [];
    } else if (currentSection) {
      currentContent.push(lines[i]);
    }
  }
  if (currentSection) {
    sections.push({ name: currentSection, lines: currentContent });
  }

  // Pass 3: Parse each section
  for (const section of sections) {
    const contentLines = section.lines.map(l => l.trim()).filter(l => l.length > 0);
    result.rawSections[section.name] = contentLines.join('\n');

    switch (section.name) {
      case 'profile': {
        result.profile = contentLines.join(' ');
        break;
      }
      case 'experience': {
        // Detect entries: lines that look like "Role - Company (Date)" or "Role — Company | Date"
        const entries = [];
        let currentEntry = null;

        for (const cl of contentLines) {
          const isBullet = /^[-•*]\s/.test(cl);
          if (!isBullet) {
            // Check if it looks like a role/company line
            const dateMatch = cl.match(/\(?\s*(\d{4})\s*[-–—]\s*(present|actual|actualidad|\d{4})\s*\)?/i) ||
                              cl.match(/\|?\s*([A-Z][a-z]{2,8}\s+\d{4})\s*[-–—]\s*(Present|Actual|Actualidad|[A-Z][a-z]{2,8}\s+\d{4})/i);
            if (dateMatch || (/[-–—|]/.test(cl) && cl.length < 120 && !cl.startsWith('[')) ) {
              // This is a new entry header
              if (currentEntry) entries.push(currentEntry);
              // Try to split role and company
              let role = '', company = '', period = '';
              if (dateMatch) {
                period = dateMatch[0].replace(/^\|?\s*/, '').replace(/[()]/g, '').trim();
                const beforeDate = cl.substring(0, cl.indexOf(dateMatch[0])).trim().replace(/\|?\s*$/, '').trim();
                const parts = beforeDate.split(/\s*[-–—]\s*|\s*\|\s*/);
                if (parts.length >= 2) {
                  role = parts[0].trim();
                  company = parts.slice(1).join(' — ').trim();
                } else {
                  role = beforeDate;
                }
              } else {
                const parts = cl.split(/\s*[-–—]\s*|\s*\|\s*/);
                if (parts.length >= 2) {
                  role = parts[0].trim();
                  company = parts.slice(1).join(' — ').trim();
                } else {
                  role = cl;
                }
              }
              currentEntry = { role, company, period, bullets: [] };
            } else if (currentEntry) {
              // Non-bullet, non-header line under an entry — might be a description line
              if (cl.length > 20) {
                currentEntry.bullets.push(cl);
              }
            } else {
              // First content line might be a role without clear formatting
              currentEntry = { role: cl, company: '', period: '', bullets: [] };
            }
          } else if (currentEntry) {
            currentEntry.bullets.push(cl.replace(/^[-•*]\s*/, ''));
          } else {
            // Bullet before any entry — create a generic entry
            currentEntry = { role: '', company: '', period: '', bullets: [cl.replace(/^[-•*]\s*/, '')] };
          }
        }
        if (currentEntry) entries.push(currentEntry);
        result.experience = entries;
        break;
      }
      case 'projects': {
        const entries = [];
        let currentEntry = null;
        for (const cl of contentLines) {
          const isBullet = /^[-•*]\s/.test(cl);
          if (!isBullet && cl.length < 120) {
            if (currentEntry) entries.push(currentEntry);
            // Try to extract project name and stack
            const parts = cl.split(/\s*[-–—|]\s*/);
            currentEntry = {
              name: parts[0]?.trim() || cl,
              stack: parts.length > 1 ? parts.slice(1).join(' | ').trim() : '',
              bullets: [],
              demo: '',
            };
            // Check for URL in the line
            const urlMatch = cl.match(/(https?:\/\/[^\s,|]+)/);
            if (urlMatch) currentEntry.demo = urlMatch[1];
          } else if (currentEntry) {
            const bulletText = cl.replace(/^[-•*]\s*/, '');
            const urlMatch = bulletText.match(/(https?:\/\/[^\s,|]+)/);
            if (urlMatch && !currentEntry.demo) currentEntry.demo = urlMatch[1];
            currentEntry.bullets.push(bulletText);
          }
        }
        if (currentEntry) entries.push(currentEntry);
        result.projects = entries;
        break;
      }
      case 'skills': {
        // Try to detect categorized skills (Category: skill1, skill2) or flat list
        const flatSkills = [];
        for (const cl of contentLines) {
          const categoryMatch = cl.match(/^(.+?):\s*(.+)$/);
          if (categoryMatch) {
            const cat = categoryMatch[1].trim();
            const skills = categoryMatch[2].split(/[,|•·]/).map(s => s.trim()).filter(s => s);
            result.skills[cat] = skills;
          } else {
            // Flat list of skills
            const skills = cl.split(/[,|•·\/]/).map(s => s.trim()).filter(s => s.length > 0);
            flatSkills.push(...skills);
          }
        }
        if (flatSkills.length > 0 && Object.keys(result.skills).length === 0) {
          result.skills['General'] = flatSkills;
        } else if (flatSkills.length > 0) {
          result.skills['Otros'] = flatSkills;
        }
        break;
      }
      case 'education': {
        const entries = [];
        for (const cl of contentLines) {
          const dateMatch = cl.match(/\(?\s*(\d{4})\s*[-–—]\s*(\d{4}|present|actual|actualidad)\s*\)?/i);
          let period = '', institution = '', program = '';
          if (dateMatch) {
            period = dateMatch[0].replace(/[()]/g, '').trim();
            const beforeDate = cl.substring(0, cl.indexOf(dateMatch[0])).trim().replace(/[-–—|,]\s*$/, '').trim();
            const parts = beforeDate.split(/\s*[-–—]\s*|\s*[,]\s*/);
            if (parts.length >= 2) {
              program = parts[0].trim();
              institution = parts.slice(1).join(', ').trim();
            } else {
              program = beforeDate;
            }
          } else {
            const parts = cl.split(/\s*[-–—]\s*|\s*[|]\s*/);
            program = parts[0]?.trim() || cl;
            institution = parts.length > 1 ? parts.slice(1).join(' - ').trim() : '';
          }
          if (program || institution) {
            entries.push({ period, institution, program });
          }
        }
        result.education = entries;
        break;
      }
      case 'languages': {
        result.languages = contentLines.join(', ');
        break;
      }
      case 'competencies': {
        result.competencies = [];
        for (const cl of contentLines) {
          const items = cl.split(/[,|•·]/).map(s => s.trim()).filter(s => s);
          result.competencies.push(...items);
        }
        break;
      }
      case 'certifications': {
        // Store as-is
        result.rawSections.certifications = contentLines.join('\n');
        break;
      }
      default:
        break;
    }
  }

  return result;
}

// ─────────────────────────────────────────────
// CV OPTIMIZER — Returns structured data
// ─────────────────────────────────────────────
function extractSkillsFromRawText(text) {
  const found = [];
  const seen = new Set();
  SYNONYM_GROUPS.forEach((group) => {
    for (const term of group) {
      const regex = new RegExp(`\\b${term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i');
      if (regex.test(text)) {
        const canonical = group[0];
        if (!seen.has(canonical)) {
          seen.add(canonical);
          found.push(canonical.charAt(0).toUpperCase() + canonical.slice(1));
        }
        break;
      }
    }
  });
  return found;
}

function extractExperienceFromRawText(text) {
  const entries = [];
  // Match patterns like "Role - Company (2020-2024)" or "Role | Company | Ene 2025 - Present"
  const datePatterns = [
    /(.{5,60}?)\s*[-–—|]\s*(.{3,60}?)\s*\(?\s*(\d{4})\s*[-–—]\s*(present|actual|actualidad|\d{4})\s*\)?/gi,
    /(.{5,60}?)\s*[-–—|]\s*(.{3,60}?)\s*\|?\s*([A-Z][a-z]{2,8}\s+\d{4})\s*[-–—]\s*(Present|Actual|Actualidad|[A-Z][a-z]{2,8}\s+\d{4})/gi,
  ];
  for (const pattern of datePatterns) {
    let match;
    while ((match = pattern.exec(text)) !== null) {
      const role = match[1].trim();
      const company = match[2].trim();
      const period = match[3] + ' - ' + match[4];
      // Skip if role looks like noise (too short or just numbers)
      if (role.length > 3 && !/^\d+$/.test(role)) {
        entries.push({ role, company, period, bullets: [] });
      }
    }
  }
  return entries;
}

function extractEducationFromRawText(text) {
  const entries = [];
  const patterns = [
    /(?:licenciatura|bachelor|ingeniería|master|maestría|mba|phd|doctorado|bootcamp|diplomado|técnico|b\.?s\.?|m\.?s\.?)\s+(?:en\s+|in\s+)?(.{3,60}?)\s*[-–—,]\s*(.{3,60}?)\s*\(?\s*(\d{4})\s*[-–—]\s*(\d{4}|present|actual|actualidad)\s*\)?/gi,
  ];
  for (const pattern of patterns) {
    let match;
    while ((match = pattern.exec(text)) !== null) {
      entries.push({
        program: match[0].substring(0, match[0].indexOf(match[3])).replace(/[-–—,]\s*$/, '').trim(),
        institution: '',
        period: match[3] + ' - ' + match[4],
      });
    }
  }
  return entries;
}

function generateOptimizedCV(cvText, jobText, jobKeywords, strengths, weaknesses, language) {
  const isES = language === 'es';
  const parsed = parseCV(cvText);
  const missingSkills = weaknesses.filter((w) => w.type === 'skill').map((w) => w.keyword);
  const matchedSkills = strengths.filter((s) => s.type === 'skill').map((s) => s.keyword);
  const topSkills = [...matchedSkills, ...missingSkills.slice(0, 5)].slice(0, 10);
  const changes = [];

  // If parser returned sparse data, supplement from raw text
  let experienceData = parsed.experience.length > 0
    ? parsed.experience
    : extractExperienceFromRawText(cvText);
  let educationData = parsed.education.length > 0
    ? parsed.education
    : extractEducationFromRawText(cvText);
  let skillsFromRaw = Object.keys(parsed.skills).length > 0
    ? []
    : extractSkillsFromRawText(cvText);

  // Extract name from raw text if parser missed it
  let nameFromText = parsed.name;
  if (!nameFromText) {
    // Try first non-empty line that looks like a name (2-4 capitalized words)
    const firstLines = cvText.split('\n').map(l => l.trim()).filter(l => l.length > 0);
    for (const line of firstLines.slice(0, 5)) {
      if (/^[A-ZÁÉÍÓÚÑ][a-záéíóúñ]+(\s+[A-ZÁÉÍÓÚÑ][a-záéíóúñ]+){1,4}$/.test(line) && line.length < 60) {
        nameFromText = line;
        break;
      }
    }
  }

  // Build structured output
  const structured = {
    name: nameFromText || (isES ? 'Tu Nombre' : 'Your Name'),
    title: parsed.title || '',
    contact: { ...parsed.contact },
    profile: '',
    experience: experienceData.map(e => ({ ...e, bullets: [...(e.bullets || [])] })),
    projects: parsed.projects.map(p => ({ ...p, bullets: [...p.bullets] })),
    skills: {},
    education: educationData.map(e => ({ ...e })),
    languages: parsed.languages,
    competencies: [...parsed.competencies],
  };

  // Optimize profile: inject top keywords
  if (parsed.profile) {
    const keywordsPhrase = topSkills.slice(0, 5).map(s => s.charAt(0).toUpperCase() + s.slice(1)).join(', ');
    if (isES) {
      structured.profile = `${parsed.profile} Competencias clave: ${keywordsPhrase}.`;
    } else {
      structured.profile = `${parsed.profile} Key competencies: ${keywordsPhrase}.`;
    }
    changes.push({ section: 'profile', type: 'modified' });
  } else {
    // Generate a new profile
    const keywordsPhrase = topSkills.slice(0, 5).map(s => s.charAt(0).toUpperCase() + s.slice(1)).join(', ');
    if (isES) {
      structured.profile = `Profesional con experiencia en ${keywordsPhrase}. Orientado a resultados con capacidad de adaptación a nuevas tecnologías y metodologías.`;
    } else {
      structured.profile = `Professional with experience in ${keywordsPhrase}. Results-oriented with ability to adapt to new technologies and methodologies.`;
    }
    changes.push({ section: 'profile', type: 'added' });
  }

  // Optimize skills: reorder with matched first, add missing
  const allSkillValues = [...Object.values(parsed.skills).flat(), ...skillsFromRaw];
  const orderedSkills = [];
  // First: matched skills from job
  matchedSkills.forEach((s) => {
    const cap = s.charAt(0).toUpperCase() + s.slice(1);
    if (!orderedSkills.some((os) => areSynonyms(os, s))) {
      orderedSkills.push(cap);
    }
  });
  // Then existing skills not yet added
  allSkillValues.forEach((s) => {
    if (!orderedSkills.some((os) => areSynonyms(os, s))) {
      orderedSkills.push(s);
    }
  });
  // Add missing skills
  const addedSkillsList = [];
  missingSkills.slice(0, 5).forEach((ms) => {
    const cap = ms.charAt(0).toUpperCase() + ms.slice(1);
    if (!orderedSkills.some((os) => areSynonyms(os, ms))) {
      orderedSkills.push(cap);
      addedSkillsList.push(cap);
    }
  });

  // Group skills into categories
  if (Object.keys(parsed.skills).length > 1 && !parsed.skills['General'] && skillsFromRaw.length === 0) {
    // Keep original categories but reorder within them
    structured.skills = { ...parsed.skills };
    // Add missing skills to first category or new category
    if (addedSkillsList.length > 0) {
      const suggestedKey = isES ? 'Adicionales (de la vacante)' : 'Additional (from job posting)';
      structured.skills[suggestedKey] = addedSkillsList;
    }
  } else {
    // Single flat list — create sensible categories
    structured.skills[isES ? 'Tecnologías' : 'Technologies'] = orderedSkills;
  }
  if (addedSkillsList.length > 0) {
    changes.push({ section: 'skills', type: 'modified' });
  }

  // Add competencies if missing
  if (structured.competencies.length === 0) {
    const softSkillKeywords = missingSkills.filter(ms => {
      const group = findSynonymGroup(ms);
      if (!group) return false;
      return group.some(t => /(leadership|teamwork|communication|problem solving|agile|project management|liderazgo|trabajo en equipo|comunicación)/i.test(t));
    });
    if (softSkillKeywords.length > 0) {
      structured.competencies = softSkillKeywords.map(s => s.charAt(0).toUpperCase() + s.slice(1));
      changes.push({ section: 'competencies', type: 'added' });
    }
  }

  // Build plain text version
  const textLines = [];
  textLines.push(structured.name.toUpperCase());
  if (structured.title) textLines.push(structured.title);

  const contactParts = [];
  if (structured.contact.phone) contactParts.push(structured.contact.phone);
  if (structured.contact.email) contactParts.push(structured.contact.email);
  if (structured.contact.location) contactParts.push(structured.contact.location);
  if (structured.contact.portfolio) contactParts.push(structured.contact.portfolio);
  if (structured.contact.github) contactParts.push(structured.contact.github);
  if (structured.contact.linkedin) contactParts.push(structured.contact.linkedin);
  if (contactParts.length > 0) textLines.push(contactParts.join(' | '));

  textLines.push('');
  textLines.push('---');
  textLines.push('');

  textLines.push(isES ? 'PERFIL PROFESIONAL' : 'PROFESSIONAL PROFILE');
  textLines.push('');
  textLines.push(structured.profile);
  textLines.push('');
  textLines.push('---');
  textLines.push('');

  if (structured.experience.length > 0) {
    textLines.push(isES ? 'EXPERIENCIA' : 'EXPERIENCE');
    textLines.push('');
    structured.experience.forEach((exp) => {
      const header = [exp.role, exp.company].filter(Boolean).join(' — ');
      textLines.push(exp.period ? `${header} | ${exp.period}` : header);
      exp.bullets.forEach((b) => textLines.push(`• ${b}`));
      textLines.push('');
    });
    textLines.push('---');
    textLines.push('');
  }

  if (structured.projects.length > 0) {
    textLines.push(isES ? 'PROYECTOS' : 'PROJECTS');
    textLines.push('');
    structured.projects.forEach((proj) => {
      const header = [proj.name, proj.stack].filter(Boolean).join(' — ');
      textLines.push(header);
      proj.bullets.forEach((b) => textLines.push(`• ${b}`));
      if (proj.demo) textLines.push(`Demo: ${proj.demo}`);
      textLines.push('');
    });
    textLines.push('---');
    textLines.push('');
  }

  textLines.push(isES ? 'HABILIDADES TÉCNICAS' : 'TECHNICAL SKILLS');
  textLines.push('');
  Object.entries(structured.skills).forEach(([cat, skills]) => {
    if (Object.keys(structured.skills).length > 1) {
      textLines.push(`${cat}: ${skills.join(', ')}`);
    } else {
      textLines.push(skills.join(' | '));
    }
  });
  textLines.push('');
  textLines.push('---');
  textLines.push('');

  if (structured.education.length > 0) {
    textLines.push(isES ? 'EDUCACIÓN' : 'EDUCATION');
    textLines.push('');
    structured.education.forEach((edu) => {
      const parts = [edu.program, edu.institution, edu.period].filter(Boolean);
      textLines.push(parts.join(' — '));
    });
    textLines.push('');
  }

  if (structured.languages) {
    textLines.push(isES ? 'IDIOMAS' : 'LANGUAGES');
    textLines.push('');
    textLines.push(structured.languages);
    textLines.push('');
  }

  if (structured.competencies.length > 0) {
    textLines.push(isES ? 'COMPETENCIAS CLAVE' : 'KEY COMPETENCIES');
    textLines.push('');
    textLines.push(structured.competencies.join(' | '));
    textLines.push('');
  }

  return {
    text: textLines.join('\n'),
    structured,
    changes,
    addedSkills: addedSkillsList,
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

  const [fileLoading, setFileLoading] = useState(false);

  const handleFileUpload = useCallback(async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const ext = file.name.split('.').pop().toLowerCase();
    setFileLoading(true);

    try {
      if (ext === 'pdf') {
        // PDF via pdf.js (loaded from CDN)
        const pdfjsLib = window.pdfjsLib;
        if (!pdfjsLib) { alert('Error cargando lector de PDF. Recarga la página.'); return; }
        pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
        const arrayBuffer = await file.arrayBuffer();
        const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
        let text = '';
        for (let i = 1; i <= pdf.numPages; i++) {
          const page = await pdf.getPage(i);
          const content = await page.getTextContent();
          let lastY = null;
          for (const item of content.items) {
            if (lastY !== null && Math.abs(item.transform[5] - lastY) > 5) {
              text += '\n'; // New line when Y position changes
            }
            text += item.str + ' ';
            lastY = item.transform[5];
          }
          text += '\n\n'; // Page break
        }
        setCvText(text.trim());
      } else if (ext === 'docx' || ext === 'doc') {
        // DOCX via mammoth.js (loaded from CDN)
        const mammoth = window.mammoth;
        if (!mammoth) { alert('Error cargando lector de DOCX. Recarga la página.'); return; }
        const arrayBuffer = await file.arrayBuffer();
        const result = await mammoth.extractRawText({ arrayBuffer });
        setCvText(result.value.trim());
      } else {
        // TXT or other text files
        const reader = new FileReader();
        reader.onload = (ev) => setCvText(ev.target.result);
        reader.readAsText(file);
      }
    } catch (err) {
      alert('Error al leer el archivo. Intenta con otro formato o pega el texto manualmente.');
      console.error(err);
    } finally {
      setFileLoading(false);
      e.target.value = '';
    }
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

  // Translation map for section headers and common phrases
  const TRANSLATION_MAP = {
    esToEn: {
      'PERFIL PROFESIONAL': 'PROFESSIONAL PROFILE',
      'EXPERIENCIA': 'EXPERIENCE',
      'PROYECTOS': 'PROJECTS',
      'HABILIDADES TÉCNICAS': 'TECHNICAL SKILLS',
      'EDUCACIÓN': 'EDUCATION',
      'IDIOMAS': 'LANGUAGES',
      'COMPETENCIAS CLAVE': 'KEY COMPETENCIES',
      'CERTIFICACIONES': 'CERTIFICATIONS',
      'Competencias clave': 'Key competencies',
      'Profesional con experiencia en': 'Professional with experience in',
      'Orientado a resultados con capacidad de adaptación a nuevas tecnologías y metodologías': 'Results-oriented with ability to adapt to new technologies and methodologies',
      'Presente': 'Present', 'Actual': 'Present', 'Actualidad': 'Present',
      'Español nativo': 'Native Spanish', 'Inglés': 'English',
      'Disponible': 'Available', 'Remoto': 'Remote',
      'Tecnologías': 'Technologies', 'Adicionales (de la vacante)': 'Additional (from job posting)',
      'Otros': 'Others',
    },
    enToEs: {
      'PROFESSIONAL PROFILE': 'PERFIL PROFESIONAL',
      'EXPERIENCE': 'EXPERIENCIA',
      'PROJECTS': 'PROYECTOS',
      'TECHNICAL SKILLS': 'HABILIDADES TÉCNICAS',
      'EDUCATION': 'EDUCACIÓN',
      'LANGUAGES': 'IDIOMAS',
      'KEY COMPETENCIES': 'COMPETENCIAS CLAVE',
      'CERTIFICATIONS': 'CERTIFICACIONES',
      'Key competencies': 'Competencias clave',
      'Professional with experience in': 'Profesional con experiencia en',
      'Results-oriented with ability to adapt to new technologies and methodologies': 'Orientado a resultados con capacidad de adaptación a nuevas tecnologías y metodologías',
      'Present': 'Presente',
      'Native Spanish': 'Español nativo', 'English': 'Inglés',
      'Available': 'Disponible', 'Remote': 'Remoto',
      'Technologies': 'Tecnologías', 'Additional (from job posting)': 'Adicionales (de la vacante)',
      'Others': 'Otros',
    },
  };

  const translateStructured = useCallback((structured, targetLang) => {
    const map = targetLang === 'en' ? TRANSLATION_MAP.esToEn : TRANSLATION_MAP.enToEs;
    const applyMap = (text) => {
      let result = text;
      Object.entries(map).forEach(([from, to]) => {
        result = result.replace(new RegExp(from.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi'), to);
      });
      return result;
    };

    return {
      ...structured,
      profile: applyMap(structured.profile),
      experience: structured.experience.map(e => ({
        ...e,
        bullets: e.bullets.map(b => applyMap(b)),
      })),
      projects: structured.projects.map(p => ({
        ...p,
        bullets: p.bullets.map(b => applyMap(b)),
      })),
      skills: Object.fromEntries(
        Object.entries(structured.skills).map(([cat, skills]) => [applyMap(cat), skills])
      ),
      education: structured.education.map(e => ({
        ...e,
        program: applyMap(e.program),
      })),
      languages: applyMap(structured.languages),
      competencies: structured.competencies.map(c => applyMap(c)),
    };
  }, []);

  const buildPDFHtml = useCallback((data, lang, format) => {
    const isATS = format === 'ats';
    const fontFamily = "'Calibri', 'Helvetica Neue', Arial, sans-serif";
    const headerColor = isATS ? '#333' : '#2D3748';
    const borderStyle = isATS ? '1.5px solid #333' : '2px solid #4F46E5';
    const sectionBorder = isATS ? '1px solid #ccc' : '1px solid #CBD5E0';

    const isEN = lang === 'en';
    const labels = {
      profile: isEN ? 'PROFESSIONAL PROFILE' : 'PERFIL PROFESIONAL',
      experience: isEN ? 'EXPERIENCE' : 'EXPERIENCIA',
      projects: isEN ? 'PROJECTS' : 'PROYECTOS',
      skills: isEN ? 'TECHNICAL SKILLS' : 'HABILIDADES TÉCNICAS',
      education: isEN ? 'EDUCATION' : 'EDUCACIÓN',
      languages: isEN ? 'LANGUAGES' : 'IDIOMAS',
      competencies: isEN ? 'KEY COMPETENCIES' : 'COMPETENCIAS CLAVE',
    };

    const esc = (t) => (t || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

    let html = `<div style="font-family: ${fontFamily}; color: #333; max-width: 100%; font-size: 11pt; line-height: 1.4;">`;

    // Name
    html += `<h1 style="font-size: 20pt; font-weight: 700; color: #111; margin: 0 0 2px; border: none; padding: 0;">${esc(data.name)}</h1>`;

    // Title
    if (data.title) {
      html += `<div style="font-size: 11pt; color: #555; margin: 0 0 4px;">${esc(data.title)}</div>`;
    }

    // Contact line
    const contactParts = [data.contact.phone, data.contact.email, data.contact.location, data.contact.portfolio, data.contact.github, data.contact.linkedin].filter(Boolean);
    if (contactParts.length > 0) {
      html += `<div style="font-size: 9pt; color: #666; margin: 0 0 12px;">${contactParts.map(esc).join(' | ')}</div>`;
    }

    // Main separator
    html += `<hr style="border: none; border-top: ${borderStyle}; margin: 0 0 12px;" />`;

    // Section header helper
    const sectionH2 = (title) => `<h2 style="font-size: 11pt; font-weight: 700; color: ${headerColor}; text-transform: uppercase; letter-spacing: 1px; border-bottom: ${sectionBorder}; padding-bottom: 3px; margin: 14px 0 8px;">${esc(title)}</h2>`;

    // Profile
    if (data.profile) {
      html += sectionH2(labels.profile);
      html += `<p style="font-size: 10pt; margin: 0 0 12px; line-height: 1.5;">${esc(data.profile)}</p>`;
    }

    // Experience
    if (data.experience.length > 0) {
      html += sectionH2(labels.experience);
      data.experience.forEach((exp) => {
        html += '<div style="margin-bottom: 10px;">';
        const roleCompany = [exp.role, exp.company].filter(Boolean).join(' — ');
        html += '<div style="display: flex; justify-content: space-between; align-items: baseline;">';
        html += `<strong style="font-size: 10.5pt;">${esc(roleCompany)}</strong>`;
        if (exp.period) {
          html += `<span style="font-size: 9.5pt; color: #666; white-space: nowrap; margin-left: 12px;">${esc(exp.period)}</span>`;
        }
        html += '</div>';
        if (exp.bullets.length > 0) {
          html += '<ul style="margin: 4px 0 0 16px; padding: 0; font-size: 10pt; line-height: 1.5;">';
          exp.bullets.forEach((b) => {
            html += `<li style="margin-bottom: 2px;">${esc(b)}</li>`;
          });
          html += '</ul>';
        }
        html += '</div>';
      });
    }

    // Projects
    if (data.projects.length > 0) {
      html += sectionH2(labels.projects);
      data.projects.forEach((proj) => {
        html += '<div style="margin-bottom: 10px;">';
        const projHeader = [proj.name, proj.stack].filter(Boolean).join(' — ');
        html += `<strong style="font-size: 10.5pt;">${esc(projHeader)}</strong>`;
        if (proj.bullets.length > 0) {
          html += '<ul style="margin: 4px 0 0 16px; padding: 0; font-size: 10pt; line-height: 1.5;">';
          proj.bullets.forEach((b) => {
            html += `<li style="margin-bottom: 2px;">${esc(b)}</li>`;
          });
          html += '</ul>';
        }
        if (proj.demo) {
          html += `<div style="font-size: 9pt; color: #666; margin-top: 2px;">Demo: ${esc(proj.demo)}</div>`;
        }
        html += '</div>';
      });
    }

    // Skills
    if (Object.keys(data.skills).length > 0) {
      html += sectionH2(labels.skills);
      const skillEntries = Object.entries(data.skills);
      if (skillEntries.length === 1 && (skillEntries[0][0] === 'General' || skillEntries[0][0] === 'Tecnologías' || skillEntries[0][0] === 'Technologies')) {
        // Single flat list
        html += `<p style="font-size: 10pt; margin: 0 0 8px; line-height: 1.6;">${skillEntries[0][1].map(esc).join(' | ')}</p>`;
      } else {
        // Categorized table
        html += '<table style="width: 100%; font-size: 10pt; border-collapse: collapse; margin-bottom: 8px;">';
        skillEntries.forEach(([cat, skills]) => {
          html += '<tr>';
          html += `<td style="font-weight: 600; vertical-align: top; padding: 3px 12px 3px 0; white-space: nowrap; width: 1%;">${esc(cat)}</td>`;
          html += `<td style="padding: 3px 0; color: #444;">${skills.map(esc).join(', ')}</td>`;
          html += '</tr>';
        });
        html += '</table>';
      }
    }

    // Education
    if (data.education.length > 0) {
      html += sectionH2(labels.education);
      html += '<table style="width: 100%; font-size: 10pt; border-collapse: collapse; margin-bottom: 8px;">';
      data.education.forEach((edu) => {
        html += '<tr>';
        if (edu.period) {
          html += `<td style="padding: 3px 12px 3px 0; white-space: nowrap; color: #666; width: 1%;">${esc(edu.period)}</td>`;
        }
        html += `<td style="padding: 3px 0;"><strong>${esc(edu.program)}</strong>${edu.institution ? ' — ' + esc(edu.institution) : ''}</td>`;
        html += '</tr>';
      });
      html += '</table>';
    }

    // Languages
    if (data.languages) {
      html += sectionH2(labels.languages);
      html += `<p style="font-size: 10pt; margin: 0 0 8px;">${esc(data.languages)}</p>`;
    }

    // Competencies
    if (data.competencies.length > 0) {
      html += sectionH2(labels.competencies);
      html += `<p style="font-size: 10pt; margin: 0 0 8px;">${data.competencies.map(esc).join(' | ')}</p>`;
    }

    html += '</div>';
    return html;
  }, []);

  const handleDownloadPDF = useCallback((lang, format) => {
    if (!results) return;
    const structured = results.optimizedCV.structured;
    const isOriginal = format === 'original';

    let data;
    if (isOriginal) {
      // For "original format", re-parse the original CV and just inject missing keywords into skills
      const originalParsed = parseCV(cvText);
      const addedSkills = results.optimizedCV.addedSkills || [];
      // Merge added skills into original skills
      const origSkills = { ...originalParsed.skills };
      const allOrigSkillValues = Object.values(origSkills).flat();
      const toAdd = addedSkills.filter(s => !allOrigSkillValues.some(os => areSynonyms(os, s)));
      if (toAdd.length > 0) {
        const firstKey = Object.keys(origSkills)[0];
        if (firstKey) {
          origSkills[firstKey] = [...origSkills[firstKey], ...toAdd];
        } else {
          origSkills[language === 'es' ? 'Habilidades' : 'Skills'] = toAdd;
        }
      }
      data = {
        name: originalParsed.name,
        title: originalParsed.title,
        contact: originalParsed.contact,
        profile: originalParsed.profile || structured.profile,
        experience: originalParsed.experience,
        projects: originalParsed.projects,
        skills: origSkills,
        education: originalParsed.education,
        languages: originalParsed.languages,
        competencies: originalParsed.competencies,
      };
    } else {
      data = structured;
    }

    // Translate if needed
    if (lang !== language) {
      data = translateStructured(data, lang);
    }

    const html = buildPDFHtml(data, lang, format === 'original' ? 'ats' : format);

    // Generate PDF
    const container = document.createElement('div');
    container.innerHTML = html;
    container.style.width = '210mm';
    container.style.padding = '15mm';
    container.style.background = '#fff';
    document.body.appendChild(container);

    const isATS = format === 'ats';
    const opt = {
      margin: 0,
      filename: lang === 'es'
        ? (isATS ? 'CV-Optimizado-ATS.pdf' : (isOriginal ? 'CV-Formato-Original.pdf' : 'CV-Optimizado.pdf'))
        : (isATS ? 'Optimized-CV-ATS.pdf' : (isOriginal ? 'CV-Original-Format.pdf' : 'Optimized-CV.pdf')),
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { scale: 2, useCORS: true },
      jsPDF: { unit: 'mm', format: 'letter', orientation: 'portrait' },
      pagebreak: { mode: ['avoid-all', 'css', 'legacy'] },
    };

    window.html2pdf().set(opt).from(container).save().then(() => {
      document.body.removeChild(container);
    }).catch(() => {
      document.body.removeChild(container);
      // Fallback to txt
      const blob = new Blob([results.optimizedCV.text], { type: 'text/plain' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'cv-optimizado.txt';
      a.click();
      URL.revokeObjectURL(url);
    });
  }, [results, language, cvText, translateStructured, buildPDFHtml]);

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
                  accept=".txt,.text,.pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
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
                  {fileLoading ? (isES ? 'Leyendo...' : 'Reading...') : (isES ? 'Subir archivo' : 'Upload file')} (.pdf, .docx, .txt)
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
                  {/* Download options */}
                  <div style={{
                    background: COLORS.bgCard, border: `1px solid ${COLORS.border}`,
                    borderRadius: 12, padding: 16,
                  }}>
                    <div style={{ fontSize: 13, fontWeight: 700, color: COLORS.textLight, marginBottom: 12 }}>
                      {isES ? 'Descargar CV Optimizado' : 'Download Optimized CV'}
                    </div>
                    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                      <button onClick={handleCopy} style={{
                        padding: '8px 16px', background: copied ? COLORS.green : COLORS.accent,
                        color: '#fff', border: 'none', borderRadius: 8, cursor: 'pointer',
                        fontFamily: 'DM Sans', fontWeight: 600, fontSize: 12, transition: 'all 0.2s',
                      }}>
                        {copied ? (isES ? 'Copiado!' : 'Copied!') : (isES ? 'Copiar texto' : 'Copy text')}
                      </button>
                      <button onClick={() => handleDownloadPDF('es', 'ats')} style={{
                        padding: '8px 16px', background: 'transparent', color: COLORS.accent,
                        border: `1px solid ${COLORS.accent}`, borderRadius: 8, cursor: 'pointer',
                        fontFamily: 'DM Sans', fontWeight: 600, fontSize: 12,
                      }}>
                        PDF Español (ATS)
                      </button>
                      <button onClick={() => handleDownloadPDF('en', 'ats')} style={{
                        padding: '8px 16px', background: 'transparent', color: COLORS.accent,
                        border: `1px solid ${COLORS.accent}`, borderRadius: 8, cursor: 'pointer',
                        fontFamily: 'DM Sans', fontWeight: 600, fontSize: 12,
                      }}>
                        PDF English (ATS)
                      </button>
                    </div>
                    <div style={{ fontSize: 11, color: COLORS.textDim, marginTop: 8, lineHeight: 1.5 }}>
                      {isES
                        ? 'ATS = Formato optimizado para sistemas de seguimiento de candidatos. Sin columnas, sin gráficos, tipografía limpia.'
                        : 'ATS = Format optimized for Applicant Tracking Systems. No columns, no graphics, clean typography.'}
                    </div>
                  </div>

                  {/* Legend */}
                  <div style={{ display: 'flex', gap: 16, fontSize: 12, color: COLORS.textDim }}>
                    <span><span style={{ display: 'inline-block', width: 12, height: 12, background: COLORS.greenBg, border: `1px solid ${COLORS.greenBorder}`, borderRadius: 3, marginRight: 4, verticalAlign: 'middle' }} /> {isES ? 'Agregado' : 'Added'}</span>
                    <span><span style={{ display: 'inline-block', width: 12, height: 12, background: COLORS.yellowBg, border: `1px solid ${COLORS.yellowBorder}`, borderRadius: 3, marginRight: 4, verticalAlign: 'middle' }} /> {isES ? 'Modificado' : 'Modified'}</span>
                  </div>

                  {/* HTML Preview — matches PDF output */}
                  {(() => {
                    const s = results.optimizedCV.structured;
                    const previewHtml = buildPDFHtml(s, language, 'ats');
                    return (
                      <div style={{
                        background: '#fff',
                        borderRadius: 10,
                        padding: '32px 36px',
                        boxShadow: '0 2px 16px rgba(0,0,0,0.25)',
                        maxWidth: 720,
                        margin: '0 auto',
                      }}>
                        <div dangerouslySetInnerHTML={{ __html: previewHtml }} />
                      </div>
                    );
                  })()}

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
                          // Highlight lines that belong to changed sections
                          const changedSections = results.optimizedCV.changes.map(c => c.section);
                          const sectionLabels = ['PERFIL PROFESIONAL', 'PROFESSIONAL PROFILE', 'HABILIDADES', 'TECHNICAL SKILLS', 'HABILIDADES TÉCNICAS', 'COMPETENCIAS CLAVE', 'KEY COMPETENCIES'];
                          let bg = 'transparent';
                          let color = COLORS.text;
                          // Simple approach: highlight lines that contain section-relevant content
                          const trimmedLine = line.trim();
                          const isSeparator = trimmedLine === '---' || trimmedLine === '';
                          if (!isSeparator && trimmedLine.length > 0) {
                            // Check if this line is in a changed section by tracking current section
                            if (changedSections.includes('profile') && (
                              /^(PERFIL PROFESIONAL|PROFESSIONAL PROFILE)$/i.test(trimmedLine) ||
                              (idx > 0 && /Competencias clave|Key competencies/i.test(line))
                            )) {
                              bg = COLORS.yellowBg;
                              color = COLORS.yellow;
                            }
                            if (changedSections.includes('skills') && results.optimizedCV.addedSkills.some(s => line.toLowerCase().includes(s.toLowerCase()))) {
                              bg = COLORS.greenBg;
                              color = COLORS.green;
                            }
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
