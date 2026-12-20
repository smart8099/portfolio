// All site copy lives here. Edit this file to update the website text.

export const profile = {
  name: 'Abdul Basit Mohammed',
  short: 'Abdul Basit',
  role: 'PhD Researcher · AI for Medical Imaging',
  affiliation: 'Machine Intelligence Lab, UTRGV',
  location: 'Edinburg, TX',
  email: 'abdulbasitm810@gmail.com',
  github: 'https://github.com/smart8099',
  linkedin: 'https://www.linkedin.com/in/abdul-basit-mohammed-40b973185',
  cv: '/Abdul_Basit_Mohammed_CV.pdf',
  availability: 'Open to ML research internships',
  availabilityNote: 'Interested in computer vision, medical imaging, agentic AI and trustworthy ML.',
  intro:
    'PhD student in Computer Science with Interdisciplinary Applications at UTRGV. I combine ensemble deep learning with LLM-driven multi-agent reasoning so 3D segmentation models can flag, diagnose and correct their own errors, backed by 3+ years of shipping production software.',
};

export const interests = [
  {
    title: 'Medical image segmentation',
    body: '3D multi-organ CT segmentation with transformer and CNN ensembles, learned fusion, and generalization across datasets.',
    tag: 'Computer Vision',
  },
  {
    title: 'Agentic AI systems',
    body: 'LLM-orchestrated multi-agent loops (LangGraph) that monitor model behaviour, diagnose failures and call tools to fix them.',
    tag: 'LLM Agents',
  },
  {
    title: 'Reliable & calibrated ML',
    body: 'Confidence calibration, inter-model agreement and evidence-based root-cause analysis of real model failures.',
    tag: 'Trustworthy ML',
  },
];

// Interactive pipeline for the flagship project
export const pipeline = [
  {
    id: 'input',
    k: '01',
    title: '3D CT volume',
    short: 'Abdominal CT scan',
    body: 'A full 3D abdominal CT volume goes in. The target is 14 organ classes from the Synapse / BTCV multi-organ benchmark.',
  },
  {
    id: 'ensemble',
    k: '02',
    title: 'Multi-model ensemble',
    short: '3 transformer + CNN models',
    body: 'Three complementary transformer- and CNN-based segmentation architectures each produce a full 3D prediction. Their strengths differ by organ and region.',
  },
  {
    id: 'fusion',
    k: '03',
    title: 'Learned zone-based fusion',
    short: 'Combine where each model is best',
    body: 'Instead of a naive average, a learned zone-based fusion strategy weights each model according to the anatomical zone it predicts best.',
  },
  {
    id: 'monitor',
    k: '04',
    title: 'Confidence monitor',
    short: 'Flag uncertain cases',
    body: 'Per-case confidence and inter-model agreement are tracked against calibrated thresholds. Predictions that fall below them are flagged for review.',
  },
  {
    id: 'agents',
    k: '05',
    title: 'LLM multi-agent correction',
    short: 'Diagnose → correct → verify',
    body: 'A LangGraph-orchestrated team of agents diagnoses what went wrong and runs an iterative correction loop, calling external segmentation tools only when doing so improves the result.',
  },
  {
    id: 'output',
    k: '06',
    title: 'Corrected segmentation',
    short: 'Validated across datasets',
    body: 'Evaluated over multiple seeds against baseline and oracle strategies, then validated on AMOS and WORD to test generalization beyond the primary benchmark.',
  },
];

export const flagship = {
  title: 'Agentic AI for 3D Multi-Organ Medical Image Segmentation',
  lab: 'UTRGV Machine Intelligence Lab',
  period: 'Jan 2026 – Present',
  status: 'Manuscript under review at CVPR',
  problem:
    'Segmentation models fail silently: a confident-looking mask can still be wrong, and in a clinical setting nobody may notice. Ensembles help on average, but they do not know when they are wrong or what to do about it.',
  approach:
    'I pair a fused ensemble of 3D segmentation networks with a calibrated confidence monitor and an LLM-driven multi-agent layer. Together they detect low-quality predictions, reason about the likely cause, and repair them with external tools.',
  contributions: [
    'Designed and built the full multi-model 3D CT segmentation system with a learned, zone-based fusion strategy.',
    'Designed the LangGraph multi-agent correction layer: confidence + agreement monitoring, calibrated flagging, and an iterative diagnose-and-correct loop.',
    'Ran a multi-seed quantitative evaluation against baseline and oracle strategies, then extended validation to AMOS and WORD.',
    'Led a second, deeper round of result verification before submission so the reported numbers are robust and reproducible.',
  ],
  datasets: ['Synapse / BTCV', 'AMOS', 'WORD'],
  stack: ['PyTorch', 'LangGraph', 'SLURM / HPC', 'Calibration'],
};

export const publications = [
  {
    title: 'Agentic AI for 3D Multi-Organ Medical Image Segmentation (working title)',
    venue: 'Submitted to CVPR',
    status: 'Under review',
    authors: 'A. B. Mohammed, et al.',
    note: 'Details are withheld during double-blind review. Happy to discuss on request.',
  },
];

export const researchProjects = [
  {
    title: 'Robustness or Shortcut Removal? Augmentation Gains in AI-Generated Image Detection',
    with: 'Aliyah Oyekade',
    github: 'https://github.com/smart8099/genimage-shortcut-audit-',
    period: '2026',
    summary:
      'Do augmentations really make AI-generated image detectors robust, or do they just remove a dataset shortcut? In GenImage every real image is a JPEG and every generated image is a PNG. We audited the dataset, built a matched JPEG-controlled version, and trained 72 detectors (fine-tuned ResNet-18, and linear probes on frozen CLIP and DINOv2) to separate shortcut removal from genuine robustness. Under mild compression 96% of the JPEG-augmentation gain was the shortcut; under strong compression the gain was real.',
    metrics: [
      { v: '72', l: 'detectors trained' },
      { v: '0.96', l: 'shortcut fraction (JPEG Q95)' },
      { v: '−10.2 pts', l: 'CLIP accuracy on re-encoded fakes' },
    ],
    dataset: 'GenImage SD v1.4 (320k images) + 7 unseen generators',
    stack: ['PyTorch', 'CLIP', 'DINOv2', 'Slurm'],
    accent: 'organ-liver',
  },
  {
    title: 'Skin Lesion Segmentation',
    period: '2025',
    summary:
      'A 29M-parameter U-Net trained with Dice-BCE loss, AdamW and mixed precision. Albumentations-based augmentation kept the validation-to-test gap at just 1.68%.',
    metrics: [
      { v: '86%', l: 'Dice' },
      { v: '76.5%', l: 'IoU' },
      { v: '5 ms', l: 'inference / image' },
    ],
    dataset: 'ISIC 2016',
    stack: ['PyTorch', 'Albumentations', 'AMP'],
    accent: 'organ-liver',
  },
  {
    title: 'Diffusion Model from Scratch',
    course: 'CSCI 6379, UTRGV',
    github: 'https://github.com/smart8099/ddpm-from-scratch',
    period: '2026',
    summary:
      'A DDPM-style denoising U-Net (≤10M params) that generates 64×64 RGB images of a target subject (goats) from pure Gaussian noise over a 1,000-step schedule. It scored FID 5.6 on the course\'s hidden test images (grade A).',
    metrics: [
      { v: '≤10M', l: 'parameters' },
      { v: '1000', l: 'noise steps' },
      { v: '5.6', l: 'FID (hidden test)' },
    ],
    dataset: '~9k train / 1k val images',
    stack: ['PyTorch', 'DDPM', 'Colab'],
    accent: 'organ-spleen',
  },
  {
    title: 'Transformer for Translation',
    course: 'CSCI 6379, UTRGV',
    period: '2026',
    summary:
      'An encoder-decoder Transformer built from scratch, with no pretrained weights, for English→Spanish. Includes tokenization, beam search with length normalisation, and checkpoint averaging.',
    metrics: [
      { v: '23.5M', l: 'parameters' },
      { v: '142k', l: 'sentence pairs' },
      { v: '52.4', l: 'BLEU (hidden test)' },
    ],
    dataset: 'EN–ES parallel corpus',
    stack: ['PyTorch', 'sacreBLEU'],
    accent: 'organ-kidney',
    github: 'https://github.com/smart8099/transformer-translation-from-scratch',
  },
];

export const experience = [
  {
    role: 'PhD Researcher',
    org: 'UTRGV Machine Intelligence Lab',
    period: '2026 – Present',
    kind: 'Research',
    points: [
      'Research on agentic AI for 3D multi-organ CT segmentation (see Research). Manuscript submitted to CVPR.',
    ],
  },
  {
    role: 'Graduate Assistant, Data Analyst',
    org: 'University of Texas Rio Grande Valley',
    period: 'Sep 2025 – Present',
    kind: 'Data',
    points: [
      'Built Power BI dashboards used by 20,000+ students.',
      'Run predictive at-risk-student analysis for 500+ students per semester, contributing to a 10% improvement in graduation rates.',
      'Deliver data insights for Student Services initiatives to university leadership.',
    ],
  },
  {
    role: 'Full-Stack Engineer',
    org: 'mPedigree · Accra, Ghana',
    period: 'Nov 2022 – Aug 2025',
    kind: 'Engineering',
    points: [
      'Optimized REST APIs: +40% throughput, −25% latency.',
      'Integrated SendGrid and Mailgun transactional email, lifting engagement by 30%.',
      'Shipped 4 production applications and improved issue detection by 35% with Sentry.',
    ],
  },
  {
    role: 'Backend Engineer',
    org: 'Ivy Tutors Network · Remote, US',
    period: 'Mar 2023 – Jul 2023',
    kind: 'Engineering',
    points: [
      'Designed a scalable database architecture that cut query times by 30%.',
      'Built a Pytest suite with 90%+ coverage, reducing critical bugs by 50%.',
    ],
  },
];

export const projects = [
  {
    title: 'NewsFlowAI',
    blurb:
      'An AI-powered news aggregation and recommendation platform that scrapes 100+ sources, with TF-IDF personalization, Hugging Face sentiment analysis and real-time analytics.',
    metrics: ['100+ sources', '<200 ms recs', '100k+ daily events'],
    stack: ['Django', 'Celery', 'PostgreSQL', 'scikit-learn', 'HF Transformers', 'Docker'],
    github: 'https://github.com/smart8099/newsflow',
  },
  {
    title: 'ATU hyperX',
    blurb:
      'A smart clinic and disease-analysis system for the Accra Technical University clinic, covering patient records, scheduling and health analytics.',
    metrics: ['Healthcare', 'Analytics dashboard'],
    stack: ['React', 'Django', 'Celery', 'PostgreSQL'],
    github: 'https://github.com/smart8099/atu_hyperX',
  },
];

export const skills = [
  {
    group: 'ML & Research',
    items: ['PyTorch', 'scikit-learn', 'Hugging Face', 'LangGraph', '3D Segmentation', 'Ensembles', 'Diffusion models', 'Transformers', 'Calibration', 'AUROC / AUPRC'],
  },
  {
    group: 'Engineering',
    items: ['Python', 'Django / DRF', 'FastAPI', 'Flask', 'React', 'Vue', 'Redis', 'Celery', 'Git'],
  },
  {
    group: 'Data',
    items: ['SQL', 'pandas', 'NumPy', 'Power BI', 'Predictive analytics', 'Statistics'],
  },
  {
    group: 'Infrastructure',
    items: ['Linux', 'SLURM / HPC', 'Docker', 'AWS', 'GCP', 'CI/CD'],
  },
];

export const education = [
  {
    degree: 'PhD, Computer Science with Interdisciplinary Applications',
    school: 'University of Texas Rio Grande Valley',
    period: 'Expected May 2030',
    detail: 'GPA 3.87 / 4.0 · Medical imaging, agentic AI, computer vision',
  },
  {
    degree: 'BTech, Computer Science',
    school: 'Accra Technical University',
    period: '2023',
    detail: 'GPA 3.58 / 4.0',
  },
];
