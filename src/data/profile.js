/**
 * ALL WEBSITE CONTENT LIVES HERE.
 * Edit this one file to update the portfolio — no component changes needed.
 */

export const profile = {
  name: 'Vaishnavi Belde',
  firstName: 'Vaishnavi',
  lastName: 'Belde',
  // Single role descriptor shown under the name in the hero.
  roleLine: 'Agentic AI Engineer · Generative AI · Python',
  location: 'Hyderabad, India',
  // Lives in public/images/. Replace that file to change the photo.
  // Path is relative so the site also works when served from a subfolder.
  photo: 'images/vaishnavi-belde.jpg',
  headline: {
    before: 'I build ',
    highlight: 'AI agents',
    after: ' that hold up in production.',
  },
  intro:
    'Software Engineer at Accenture, working in Agentic AI, with 2+ years of experience building LangGraph-orchestrated agents for enterprise systems. My work includes multi-agent workflows, graph and vector retrieval, and validation mechanisms that improve the reliability of AI-generated outputs.',
  heroTags: ['LangGraph', 'LangChain', 'RAG', 'MCP', 'Neo4j', 'FastAPI'],
};

export const contact = {
  email: 'vaishnavibelde@gmail.com',
  phone: '+91-7330172472',
  // Short labels so the contact cards never break a handle mid-word.
  // The `url` is the real destination; only `label` is displayed.
  linkedin: {
    label: '/in/beldevaishnavi',
    url: 'https://www.linkedin.com/in/beldevaishnavi/',
  },
  github: {
    label: '/Belde-vaishnavi',
    url: 'https://github.com/Belde-vaishnavi',
  },
};

/** The PDF lives in /public. Replace that file to update the resume. */
export const resume = {
  file: 'VaishnaviBelde-Resume.pdf',
  title: 'Vaishnavi Belde — AI Engineer',
  blurb:
    'Experience, skills, certifications, projects and education on a single page. Opens as a PDF in a new tab.',
};

export const about = {
  heading: 'Engineering around the model, not just prompting it.',
  lede:
    'Generative AI gets interesting when it has to survive contact with real enterprise systems. My work is the engineering around that: orchestration that holds state, retrieval that knows the dependency graph, and validation that catches a model when it invents logic.',
  cards: [
    {
      title: 'What I work on',
      body:
        'Multi-step, multi-agent workflows orchestrated with LangGraph and LangChain — tool calling, RAG, and the Model Context Protocol connecting agents to external systems and databases. Models from Claude, Azure and Google Cloud sit behind one agent interface.',
    },
    {
      title: 'How I ship it',
      body:
        'Python backends with FastAPI, graph and vector stores for retrieval, and a pipeline maintained in Azure DevOps with CI/CD and release workflows. Generated output is validated with automated tests and Pylint, Bandit and Trivy scans before it goes anywhere.',
    },
    {
      title: 'Background',
      body:
        'Bachelor of Engineering in CSE (Artificial Intelligence and Data Science), Osmania University, 2024. Certified across Azure AI engineering and Google Cloud generative AI, with a published research paper on machine-learning prediction systems.',
    },
  ],
};

export const experience = [
  {
    role: 'Associate Software Engineer — Agentic AI',
    org: 'Accenture',
    period: 'September 2024 — Present',
    location: 'Hyderabad',
    // One-line framing of the role, shown above the bullets.
    summary:
      'Building agents that understand legacy systems — reading COBOL logic and dependencies, and generating the modern front ends that replace mainframe screens.',
    // Each bullet has a short scannable label. **Double asterisks** render bold.
    bullets: [
      {
        label: 'Forward-engineering agents',
        text: 'Analyze COBOL logic, business rules and dependencies across **100+ programs**, then generate React UIs that replicate mainframe screens.',
      },
      {
        label: 'Multi-agent orchestration',
        text: 'Build RAG agents and multi-step workflows in LangGraph and LangChain, using tool calling and prompt engineering — manual COBOL analysis effort down **25%**.',
      },
      {
        label: 'Graph & vector retrieval',
        text: 'Wire Neo4j and vector databases into the workflows alongside Claude, Azure and Google Cloud models, with **MCP** connecting external systems for dependency retrieval.',
      },
      {
        label: 'Validation & guardrails',
        text: 'Validate LLM-generated code with automated tests plus Pylint, Bandit and Trivy scans to catch hallucinated logic and security issues — **80% passed first-attempt validation**.',
      },
      {
        label: 'Pipeline & delivery',
        text: 'Own the agentic pipeline end to end — built it, migrated it to Azure DevOps repos, and maintain it with CI/CD and release workflows.',
      },
    ],
    stack: [
      'LangGraph',
      'LangChain',
      'Neo4j',
      'Vector DB',
      'MCP',
      'Azure DevOps',
      'Pylint',
      'Bandit',
      'Trivy',
    ],
  },
];

export const projects = [
  {
    id: 'research-paper-summary-agent',
    title: 'Research Paper Summary Agent',
    featured: true,
    tagline: 'Agentic AI · LangGraph · FastAPI',
    summary:
      'An LLM-powered agent that reads multiple research papers and returns structured summaries of key findings, methodologies and conclusions — built as a modular LangGraph workflow and served over FastAPI.',
    problem:
      'Reading a stack of research papers to find what each one actually contributes is slow and repetitive. Findings, methodology and conclusions sit in different places in every paper, so comparison work has to be done by hand before any of it is useful.',
    approach: [
      'A modular LangGraph workflow splits the job into discrete nodes, so extraction, summarization and assembly stay separately testable.',
      'LangChain is integrated with Groq-hosted Llama models for the information-extraction steps.',
      'PyPDF2 handles document parsing so papers can be submitted as PDFs.',
      'FastAPI exposes the agent as an HTTP service rather than a notebook script.',
    ],
    /** Rendered as the architecture diagram. `layer` is the small label above each stage. */
    architecture: [
      { layer: 'Input', name: 'PDF upload' },
      { layer: 'Parse', name: 'PyPDF2' },
      { layer: 'Orchestrate', name: 'LangGraph nodes' },
      { layer: 'Extract', name: 'Groq Llama' },
      { layer: 'Assemble', name: 'Structured summary' },
      { layer: 'Serve', name: 'FastAPI' },
    ],
    stack: ['Python', 'LangGraph', 'LangChain', 'Groq (Llama)', 'FastAPI', 'PyPDF2'],
    links: [
      {
        label: 'GitHub repository',
        url: 'https://github.com/Belde-vaishnavi/research-paper-summary-agent',
        primary: true,
      },
    ],
  },
  {
    id: 'student-placement-prediction',
    title: 'Student Placement Prediction System',
    featured: false,
    tagline: 'Machine learning · Flask',
    summary:
      'A machine-learning web app that predicts on-campus placement chances with a Random Forest model and suggests which skills to improve for a better outcome.',
    problem:
      'Students approaching campus placements have no clear read on where they stand, or on which of their gaps matters most. Advice stays generic when the underlying signals — GPA, internships, assessment scores, job skills — are already measurable.',
    approach: [
      'A Random Forest classifier trained on GPA, internship history, assessment scores and job skills.',
      'Predictions are paired with skill-improvement suggestions, so the output is actionable rather than just a score.',
      'Served as a web application through Flask with an HTML/CSS front end.',
    ],
    architecture: [
      { layer: 'Input', name: 'Student profile' },
      { layer: 'Prepare', name: 'Feature prep' },
      { layer: 'Predict', name: 'Random Forest' },
      { layer: 'Output', name: 'Likelihood + suggestions' },
    ],
    stack: ['Python', 'scikit-learn', 'Flask', 'HTML', 'CSS'],
    links: [
      { label: 'GitHub profile', url: 'https://github.com/Belde-vaishnavi', primary: false },
    ],
  },
];

/** Six categories, Agentic AI first. Each skill appears in exactly one group. */
export const skillGroups = [
  {
    title: 'Agentic AI',
    items: [
      'LangGraph',
      'LangChain',
      'Multi-agent systems',
      'Tool calling',
      'Model Context Protocol (MCP)',
    ],
  },
  {
    title: 'Generative AI & LLMs',
    items: [
      'Prompt engineering',
      'LLM guardrails',
      'LLM evaluation',
      'Claude',
      'Azure OpenAI',
      'Google Cloud',
      'Groq (Llama)',
    ],
  },
  {
    title: 'RAG & retrieval',
    items: ['RAG pipelines', 'Vector search', 'Graph-based retrieval', 'Qdrant', 'Neo4j'],
  },
  {
    title: 'Programming & ML',
    items: ['Python', 'SQL', 'Core Java', 'Pandas', 'scikit-learn', 'HTML/CSS'],
  },
  {
    title: 'Backend & APIs',
    items: ['FastAPI', 'Flask', 'REST APIs'],
  },
  {
    title: 'Cloud & DevOps',
    items: ['Azure', 'Google Cloud', 'Azure DevOps', 'CI/CD', 'Git', 'Pylint', 'Bandit', 'Trivy'],
  },
];

/** The three headline professional AI certifications. */
export const certifications = [
  {
    badge: 'AZ',
    title: 'Azure AI Apps and Agents Developer Associate',
    issuer: 'Microsoft Certified',
    url: 'https://drive.google.com/file/d/1cmOonhhp5SrFHFlXbkGjuk3ubfwgiwcL/view?usp=sharing',
  },
  {
    badge: 'AZ',
    title: 'Azure AI Engineer Associate',
    issuer: 'Microsoft Certified',
    url: 'https://drive.google.com/file/d/1pPYkghgH04vJL63QhRuqMpkZBv2iv15D/view?usp=sharing',
  },
  {
    badge: 'GC',
    title: 'Generative AI Leader',
    issuer: 'Google Cloud Certified',
    url: 'https://drive.google.com/file/d/1EWpKx8PAHtP18j3vtVWg2wqUaMaDHE9A/view?usp=sharing',
  },
];

/** Shown as a compact list under the three above. */
export const additionalCertifications = [
  {
    title: 'Claude Certified Developer — Foundations',
    issuer: 'Anthropic',
    url: 'https://drive.google.com/file/d/1KABdosQxNGV6QUFt_EwDdzjr1unnpC53/view?usp=sharing',
  },
  {
    title: 'Foundation: Introduction to LangGraph — Python',
    issuer: 'LangChain Academy',
    url: 'https://drive.google.com/file/d/1rh42GlJ0trtI1E_YILm8Fd7fBHj-ek4V/view?usp=sharing',
  },
];

export const publication = {
  title: 'Survey on Student Placement Prediction System',
  venue: 'Indian Institution of Industrial Engineering (IIE) Journal',
  meta: 'Volume 53, Issue 5 · May 2024',
};

export const education = {
  degree:
    'Bachelor of Engineering — Computer Science & Engineering (Artificial Intelligence and Data Science)',
  institution: 'Stanley College of Engineering and Technology for Women',
  university: 'Osmania University',
  year: '2024',
  gpa: '8.2',
};

export const navItems = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Resume', href: '#resume' },
  { label: 'Contact', href: '#contact' },
];
