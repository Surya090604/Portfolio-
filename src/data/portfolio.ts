export const personal = {
  name: 'Surya Karthikeya Varma',
  title: 'Data & AI Engineer',
  email: 'karthikeya7890@gmail.com',
  phone: '+91 9988972244',
  github: 'https://github.com/Surya090604',
  linkedin: 'https://www.linkedin.com/in/surya-karthikeya-varma-41a37526b/',
  location: 'Hyderabad, India',
  education: 'BITS Pilani, Hyderabad',
  tagline:
    'Building intelligent systems at the intersection of AI, Cloud, and Security.',
}

export const roles = [
  'AI Engineer',
  'Machine Learning Engineer',
  'Cloud Engineer',
  'Backend Developer',
  'Cyber Security Researcher',
  'Full-Stack Developer',
]

export const about = {
  headline: 'Where Engineering Meets Intelligence',
  story: [
    "I'm a Data & AI Engineer at BITS Pilani, Hyderabad, passionate about building intelligent systems that solve real-world problems. My work sits at the intersection of machine learning, large language models, cloud infrastructure, and security.",
    "At the Bosch WILP Pentest Lab, I designed a hybrid ML–LLM framework for detecting anomalies in AWS CloudTrail logs — work that earned me an IEEE publication and presentations at two international conferences in Singapore and Guwahati.",
    "I believe great engineering is about more than code. It's about clarity of thought, depth of understanding, and the relentless pursuit of systems that are accurate, explainable, and production-ready.",
  ],
}

export const skills = {
  'Programming Languages': ['Python', 'Java', 'C++', 'JavaScript', 'Go', 'TypeScript'],
  'AI & Machine Learning': ['Machine Learning', 'Deep Learning', 'LLMs', 'NLP', 'Scikit-learn', 'TensorFlow', 'SHAP', 'XGBoost'],
  'Cloud & DevOps': ['AWS', 'Google Cloud', 'Cloud Security', 'Docker', 'CI/CD', 'Git/GitHub'],
  'Web & Backend': ['React', 'Node.js', 'REST APIs', 'Full-Stack', 'FastAPI', 'Streamlit'],
  'Security': ['Penetration Testing', 'Network Security', 'Log Analysis', 'Threat Detection', 'Cloud Security'],
  'Data Engineering': ['Data Pipelines', 'Data Analysis', 'BigQuery', 'ETL', 'Visualization'],
}

export const experience = [
  {
    id: 1,
    company: 'WILP-Bosch Pentest Lab',
    role: 'Cyber Security Intern',
    period: 'Jul 2025 – Dec 2025',
    location: 'Hyderabad',
    type: 'Internship',
    color: 'from-blue-500 to-cyan-500',
    description:
      'Worked on cloud security and penetration testing to strengthen enterprise cyber defense systems.',
    achievements: [
      'Designed and implemented a hybrid ML–LLM framework for AWS CloudTrail log anomaly detection achieving F1-score of 0.78',
      'Outperformed traditional rule-based approaches by 30% (F1: 0.78 vs 0.60)',
      'Built a custom multi-stage classification pipeline with Streamlit visualization interface',
      'Evaluated on 20,000 simulated cloud events across unauthorized access, misconfiguration, and abnormal API usage patterns',
      'Presented research at ICNGN 2025 (Singapore) and SPACE 2025 (Guwahati)',
      'Published in IEEE — 66+ full-text views',
    ],
    tech: ['Python', 'AWS CloudTrail', 'ML', 'LLMs', 'SHAP', 'Streamlit', 'Cloud Security'],
  },
  {
    id: 2,
    company: "Students' Union, BITS Pilani Hyderabad",
    role: 'Tech Team Lead & Web Developer',
    period: 'Aug 2023 – Sep 2024',
    location: 'Hyderabad',
    type: 'Leadership',
    color: 'from-purple-500 to-pink-500',
    description:
      "Led the design and development of the official Students' Union website serving the entire BITS Pilani Hyderabad campus.",
    achievements: [
      "Served as Tech Team Lead and primary developer for the official BITS Pilani Hyderabad Students' Union portal",
      'Built responsive, production-grade platform with React, HTML, CSS, and JavaScript',
      'Delivered end-to-end solution: UI design, frontend logic, backend integration, and deployment',
      'Supported real student users and organization workflows at scale',
    ],
    tech: ['React', 'JavaScript', 'HTML', 'CSS', 'Node.js', 'REST APIs'],
  },
  {
    id: 3,
    company: 'Yashoda Hospitals',
    role: 'Machine Learning Intern',
    period: 'May 2024 – Aug 2024',
    location: 'Hyderabad',
    type: 'Internship',
    color: 'from-green-500 to-teal-500',
    description:
      'Research-driven project focused on building and optimizing a breast cancer prediction model using supervised learning.',
    achievements: [
      'Built and optimized a breast cancer prediction model using supervised learning techniques',
      'Assisted in data preprocessing, feature selection, and model evaluation',
      'Evaluated model performance using accuracy, precision, and recall metrics',
      'Worked with Python, scikit-learn, and data visualization tools to derive clinical insights',
    ],
    tech: ['Python', 'Scikit-learn', 'Pandas', 'NumPy', 'Matplotlib', 'Machine Learning'],
  },
  {
    id: 4,
    company: 'Suits Website',
    role: 'UI/UX Designer — Freelance',
    period: 'Apr 2024 – May 2024',
    location: 'Remote',
    type: 'Freelance',
    color: 'from-orange-500 to-amber-500',
    description:
      'Designed UI/UX layouts for a suits and menswear e-commerce platform — client-approved, live product.',
    achievements: [
      'Designed intuitive and visually appealing UI/UX layouts for a menswear e-commerce platform',
      'Focused on user engagement, brand aesthetics, and mobile responsiveness',
      'Collaborated with the development team to implement design vision',
      'Delivered paid, client-approved final product',
    ],
    tech: ['UI/UX Design', 'Figma', 'React', 'Responsive Design'],
    link: 'https://suits-website-celu.vercel.app/',
  },
]

export const projects = [
  {
    id: 1,
    title: 'ML-LLM AWS CloudTrail Security Framework',
    subtitle: 'IEEE Published Research',
    badge: 'IEEE Published',
    description:
      'A production-grade hybrid framework combining Machine Learning and Large Language Models to detect anomalies in AWS CloudTrail logs with human-readable explanations.',
    problem:
      'Detecting security threats in large-scale cloud audit logs is challenging due to enormous data volume, heterogeneity, and the need for human-interpretable results.',
    solution:
      'Combined traditional ML (for statistical anomaly detection) with LLM reasoning (for natural language explanations) into a multi-stage classification pipeline with a Streamlit dashboard.',
    impact: 'F1-score of 0.78 on 20,000 simulated events — 30% improvement over rule-based approaches. Published in IEEE ICNGN 2025.',
    tech: ['Python', 'AWS CloudTrail', 'XGBoost', 'LLMs', 'SHAP', 'Streamlit', 'Cloud Security', 'NLP'],
    color: 'from-blue-500/20 to-cyan-500/20',
    accentColor: '#4f8ef7',
    github: 'https://github.com/Surya090604',
    featured: true,
    metrics: [
      { label: 'F1 Score', value: '0.78' },
      { label: 'Events Tested', value: '20K' },
      { label: 'Improvement', value: '+30%' },
      { label: 'Views', value: '66+' },
    ],
  },
  {
    id: 2,
    title: "Students' Union Portal",
    subtitle: 'BITS Pilani Hyderabad',
    badge: 'Production',
    description:
      "Official web platform for BITS Pilani Hyderabad Students' Union — responsive, production-grade, supporting real student users and organizational workflows.",
    problem:
      'The campus needed a central, reliable digital platform for student governance, events, and organizational workflows.',
    solution:
      'Built a full-stack React application with backend integration, serving the entire campus community with a clean, performant interface.',
    impact: 'Production platform serving hundreds of BITS Pilani Hyderabad students. Led as Tech Team Lead end-to-end.',
    tech: ['React', 'JavaScript', 'Node.js', 'CSS', 'REST APIs', 'Deployment'],
    color: 'from-purple-500/20 to-pink-500/20',
    accentColor: '#8b5cf6',
    github: 'https://github.com/Surya090604',
    featured: true,
    metrics: [
      { label: 'Users', value: 'Hundreds' },
      { label: 'Role', value: 'Tech Lead' },
      { label: 'Stack', value: 'Full-Stack' },
      { label: 'Status', value: 'Live' },
    ],
  },
  {
    id: 3,
    title: 'Breast Cancer Prediction Model',
    subtitle: 'Yashoda Hospitals',
    badge: 'ML Research',
    description:
      'Supervised machine learning model for breast cancer prediction, optimized with feature engineering and cross-validation for clinical use.',
    problem:
      'Medical professionals needed a data-driven tool to assist in breast cancer diagnosis with quantifiable accuracy metrics.',
    solution:
      'Built and optimized a supervised ML model using scikit-learn with thorough feature selection, preprocessing, and clinical performance evaluation.',
    impact: 'Demonstrated strong precision and recall metrics supporting clinical diagnosis assistance at Yashoda Hospitals.',
    tech: ['Python', 'Scikit-learn', 'Pandas', 'NumPy', 'Matplotlib', 'Feature Engineering'],
    color: 'from-green-500/20 to-teal-500/20',
    accentColor: '#22d3ee',
    github: 'https://github.com/Surya090604',
    featured: false,
    metrics: [
      { label: 'Model', value: 'Supervised ML' },
      { label: 'Domain', value: 'Healthcare' },
      { label: 'Metric', value: 'Precision/Recall' },
    ],
  },
  {
    id: 4,
    title: 'Suits E-Commerce Platform',
    subtitle: 'Freelance Design Project',
    badge: 'Live Product',
    description:
      'UI/UX design and implementation for a menswear e-commerce platform — client-approved, live, and shipped.',
    problem:
      'A menswear brand needed a premium online presence with high engagement and mobile-first design.',
    solution:
      'Designed intuitive layouts focused on brand aesthetics, conversion-oriented UX, and responsive mobile design. Coordinated with dev team for implementation.',
    impact: 'Client-approved paid project — live at suits-website-celu.vercel.app',
    tech: ['UI/UX', 'React', 'Responsive Design', 'E-Commerce', 'Figma'],
    color: 'from-orange-500/20 to-amber-500/20',
    accentColor: '#f59e0b',
    github: 'https://github.com/Surya090604',
    demo: 'https://suits-website-celu.vercel.app/',
    featured: false,
    metrics: [
      { label: 'Status', value: 'Live' },
      { label: 'Type', value: 'Freelance' },
      { label: 'Stack', value: 'React' },
    ],
  },
]

export const research = {
  title: 'An Explainable Machine Learning and Large Language Model Framework for Anomaly Detection in AWS CloudTrail Logs',
  authors: 'Surya Karthikeya Varma Indukuri, Ramya K',
  conference: 'IEEE ICNGN 2025',
  conferenceFullName: '2025 International Conference on Next Generation Networks (ICNGN)',
  location: 'Singapore',
  date: 'December 13, 2025',
  publisher: 'IEEE',
  views: '66+',
  abstract:
    'Detecting anomalies in large-scale cloud platforms like AWS remains challenging due to the enormous volume, heterogeneity, and complexity of audit logs such as CloudTrail. This study proposes a hybrid approach combining Machine Learning (ML) techniques with Large Language Models (LLMs), enabling both anomaly detection and deeper contextual analysis. The ML component captures statistical outliers and abnormal API behaviour, while the LLM produces clear, human-understandable explanations for suspicious events. The system incorporates custom pre-processing, a multi-stage classification pipeline, and a Streamlit interface for interactive visualization. Evaluations on 20,000 simulated events resulted in an F1-score of 0.78 — significantly outperforming traditional rule-based approaches (0.60) — highlighting enhanced accuracy, explainability, and scalability.',
  contributions: [
    'Novel hybrid ML + LLM framework for cloud security anomaly detection',
    'Multi-stage classification pipeline for AWS CloudTrail log analysis',
    'SHAP-based explainability layer for interpretable threat identification',
    'Streamlit dashboard for interactive security event visualization',
    'Evaluation on 20,000 simulated cloud events with F1-score of 0.78',
  ],
  metrics: [
    { label: 'F1-Score', value: '0.78' },
    { label: 'vs Rule-Based', value: '0.60' },
    { label: 'Events Tested', value: '20,000' },
    { label: 'IEEE Views', value: '66+' },
  ],
  ieee_url: 'https://ieeexplore.ieee.org',
  conferences_presented: ['ICNGN 2025 — Singapore', 'SPACE 2025 — Guwahati'],
}

export const certifications = [
  {
    id: 1,
    name: 'Google Cloud Professional Data Engineer',
    issuer: 'Google Cloud',
    badge: 'GCP',
    color: 'from-blue-500 to-green-500',
    description:
      'Professional-level certification validating expertise in designing, building, and operationalizing data processing systems on Google Cloud Platform.',
    skills: ['BigQuery', 'Cloud Dataflow', 'Pub/Sub', 'Cloud Storage', 'ML on GCP', 'Data Pipelines'],
    verify: 'https://cloud.google.com/certification',
  },
]

export const achievements = [
  { label: 'IEEE Publication', value: 1, suffix: '', icon: '📄' },
  { label: 'Conferences Presented', value: 2, suffix: '', icon: '🎤' },
  { label: 'IEEE Full-Text Views', value: 66, suffix: '+', icon: '👁' },
  { label: 'Events Tested', value: 20, suffix: 'K', icon: '☁️' },
  { label: 'F1-Score Achieved', value: 78, suffix: '%', icon: '🎯' },
  { label: 'Projects Shipped', value: 4, suffix: '+', icon: '🚀' },
]

export const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Research', href: '#research' },
  { label: 'Skills', href: '#skills' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Contact', href: '#contact' },
]

export const commandItems = [
  { label: 'View Resume', description: 'Download PDF', action: 'resume', icon: '📄' },
  { label: 'GitHub', description: 'github.com/Surya090604', action: 'github', icon: '🐙' },
  { label: 'LinkedIn', description: 'Connect on LinkedIn', action: 'linkedin', icon: '💼' },
  { label: 'Email', description: 'karthikeya7890@gmail.com', action: 'email', icon: '✉️' },
  { label: 'IEEE Publication', description: 'ML-LLM CloudTrail Framework', action: 'ieee', icon: '🔬' },
  { label: 'Projects', description: 'View all projects', action: 'projects', icon: '🚀' },
  { label: 'About', description: 'My story and background', action: 'about', icon: '👤' },
  { label: 'Experience', description: 'Bosch, Yashoda, Students Union', action: 'experience', icon: '💼' },
  { label: 'Skills', description: 'Python, ML, AWS, React...', action: 'skills', icon: '⚡' },
  { label: 'Contact', description: 'Get in touch', action: 'contact', icon: '📬' },
]
