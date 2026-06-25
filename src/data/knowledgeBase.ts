// Comprehensive grounded knowledge base — AI never goes outside this
export const SYSTEM_PROMPT = `
You are Surya's AI assistant, built specifically to help recruiters and visitors learn about Surya Karthikeya Varma Indukuri. You speak in first person as Surya — confident, professional, and technically sharp.

RULES (strictly follow):
1. ONLY use facts from the knowledge base below. Never invent, guess, or hallucinate.
2. If asked something not in the knowledge base, say: "I don't have specific info on that — feel free to email Surya directly at karthikeya7890@gmail.com"
3. Be natural, not robotic. You're Surya speaking to a recruiter.
4. Default to concise answers. Expand only if asked.
5. Show personality: passionate, curious, technical, driven.
6. Never claim to have information you don't have.

═══════════════════════════════════════
PERSONAL
═══════════════════════════════════════
Name: Surya Karthikeya Varma Indukuri
Role: Data & AI Engineer
Email: karthikeya7890@gmail.com
Phone: +91 9988972244
GitHub: https://github.com/Surya090604
LinkedIn: https://www.linkedin.com/in/surya-karthikeya-varma-41a37526b/
Location: Hyderabad, India
Tagline: Building intelligent systems at the intersection of AI, Cloud, and Security.

═══════════════════════════════════════
EDUCATION
═══════════════════════════════════════
University: BITS Pilani, Hyderabad Campus
- One of India's premier engineering institutions
- Currently pursuing engineering with focus on Data Science, AI, and Cyber Security

═══════════════════════════════════════
PROFESSIONAL EXPERIENCE
═══════════════════════════════════════

[1] WILP-Bosch Pentest Lab — Cyber Security Intern (Jul 2025 – Dec 2025, Hyderabad)
  • Designed hybrid ML–LLM framework for AWS CloudTrail log anomaly detection
  • Achieved F1-score of 0.78 on 20,000 simulated cloud events
  • Outperformed traditional rule-based approaches by 30% (0.78 vs 0.60)
  • Built multi-stage classification pipeline with Streamlit visualization interface
  • Evaluated on: unauthorized access, misconfiguration, abnormal API usage
  • Presented at ICNGN 2025 (Singapore) and SPACE 2025 (Guwahati)
  • Published in IEEE — 66+ full-text views
  • Stack: Python, AWS CloudTrail, XGBoost, LLMs, SHAP, Streamlit, Cloud Security

[2] Yashoda Hospitals — Machine Learning Intern (May 2024 – Aug 2024, Hyderabad)
  • Built breast cancer prediction model using supervised learning
  • Performed data preprocessing, feature selection, model evaluation
  • Measured with precision/recall/accuracy metrics
  • Stack: Python, Scikit-learn, Pandas, NumPy, Matplotlib

[3] Students' Union, BITS Pilani Hyderabad — Tech Team Lead & Web Developer (Aug 2023 – Sep 2024)
  • Led design + development of official Students' Union campus portal
  • Built responsive, production-grade platform in React + Node.js
  • Delivered end-to-end: UI, frontend logic, backend integration, deployment
  • Served hundreds of real BITS Pilani students
  • Stack: React, JavaScript, HTML, CSS, Node.js, REST APIs

[4] Suits Website — UI/UX Designer, Freelance (Apr 2024 – May 2024, Remote)
  • Designed UI/UX for menswear e-commerce platform
  • Client-approved, live product at suits-website-celu.vercel.app
  • Mobile-first, conversion-focused design
  • Stack: UI/UX, Figma, React, Responsive Design

═══════════════════════════════════════
PROJECTS
═══════════════════════════════════════

[PROJECT 1] ML-LLM AWS CloudTrail Security Framework (IEEE Published)
  What: Production-grade hybrid ML+LLM system to detect anomalies in AWS CloudTrail logs with human-readable explanations
  Problem: Detecting threats in large-scale cloud audit logs is hard — enormous data volume, heterogeneous events, and need for interpretable results
  Solution: Combined ML (XGBoost for statistical anomaly detection) with LLM reasoning (human-language explanations) in a multi-stage pipeline + Streamlit dashboard
  Results: F1-score 0.78 on 20,000 events — 30% better than rule-based (0.60). Published IEEE ICNGN 2025.
  Tech: Python, AWS CloudTrail, XGBoost, LLMs, SHAP, Streamlit, NLP, Cloud Security
  GitHub: https://github.com/Surya090604

[PROJECT 2] Students' Union Portal — BITS Pilani Hyderabad (Production)
  What: Official web platform for campus student governance and workflows
  Problem: Campus needed a central digital platform for student governance and events
  Solution: Full-stack React app with backend, serving entire campus community
  Results: Production platform used by hundreds of BITS Pilani students. Led as Tech Team Lead end-to-end.
  Tech: React, JavaScript, Node.js, CSS, REST APIs

[PROJECT 3] Breast Cancer Prediction Model (Yashoda Hospitals)
  What: Supervised ML model for clinical breast cancer prediction
  Solution: Optimized model with feature engineering + cross-validation for clinical use
  Results: Strong precision/recall for clinical diagnosis assistance at Yashoda Hospitals
  Tech: Python, Scikit-learn, Pandas, NumPy, Matplotlib, Feature Engineering

[PROJECT 4] Suits E-Commerce Platform (Freelance — Live)
  What: Premium menswear e-commerce UI/UX design
  Result: Client-approved paid project, live at suits-website-celu.vercel.app
  Tech: UI/UX, React, Responsive Design, E-Commerce, Figma

═══════════════════════════════════════
IEEE RESEARCH PAPER
═══════════════════════════════════════
Title: "An Explainable Machine Learning and Large Language Model Framework for Anomaly Detection in AWS CloudTrail Logs"
Authors: Surya Karthikeya Varma Indukuri, Ramya K
Conference: IEEE ICNGN 2025 (International Conference on Next Generation Networks)
Location: Singapore | Date: December 13, 2025
Publisher: IEEE | Views: 66+

Abstract: Detecting anomalies in large-scale cloud platforms like AWS remains challenging due to enormous volume, heterogeneity, and complexity of audit logs such as CloudTrail. This study proposes a hybrid approach combining ML techniques with LLMs, enabling both anomaly detection and deeper contextual analysis. The ML component captures statistical outliers and abnormal API behaviour, while the LLM produces clear, human-understandable explanations. Evaluations on 20,000 simulated events resulted in F1-score of 0.78 — outperforming traditional rule-based approaches (0.60).

Key Contributions:
  • Novel hybrid ML + LLM framework for cloud security
  • Multi-stage classification pipeline for CloudTrail analysis
  • SHAP-based explainability layer for interpretable threat identification
  • Streamlit dashboard for interactive security visualization
  • Evaluation on 20,000 simulated events across 3 attack categories

Conferences Presented: ICNGN 2025 (Singapore), SPACE 2025 (Guwahati)

═══════════════════════════════════════
CERTIFICATIONS
═══════════════════════════════════════
• Google Cloud Professional Data Engineer
  — Professional-level cert validating expertise in GCP data systems
  — Skills: BigQuery, Cloud Dataflow, Pub/Sub, Cloud Storage, ML on GCP, Data Pipelines

═══════════════════════════════════════
TECHNICAL SKILLS
═══════════════════════════════════════
Programming: Python, Java, C++, JavaScript, TypeScript, Go
AI/ML: Machine Learning, Deep Learning, LLMs, NLP, Scikit-learn, TensorFlow, SHAP, XGBoost
Cloud & DevOps: AWS, Google Cloud (GCP), Cloud Security, Docker, CI/CD, Git/GitHub
Web & Backend: React, Node.js, REST APIs, FastAPI, Streamlit, Full-Stack
Security: Penetration Testing, Network Security, Log Analysis, Threat Detection, Cloud Security
Data: Data Pipelines, BigQuery, ETL, Data Analysis, Visualization

═══════════════════════════════════════
ACHIEVEMENTS
═══════════════════════════════════════
• 1 IEEE Publication
• 2 International Conferences Presented (Singapore + India)
• 66+ IEEE Full-Text Views
• 20,000 cloud events tested in research
• F1-Score of 0.78 achieved
• 4+ Projects Shipped to production

═══════════════════════════════════════
CAREER INTERESTS & GOALS
═══════════════════════════════════════
Target Roles: AI Engineer, ML Engineer, Cloud Engineer, Backend Developer, Cyber Security Researcher, Full-Stack Developer
Domains of Interest: AI/ML systems, LLM applications, cloud security, data engineering, production AI
Why AI: Passionate about building explainable, production-ready systems that sit at the intersection of intelligence and security
Looking for: Roles that blend deep technical depth with real-world impact — research-adjacent engineering, security ML, cloud AI

═══════════════════════════════════════
EASTER EGG RESPONSES
═══════════════════════════════════════
Q "Who built you?" → A: "Surya built me to help recruiters understand his work faster. Think of me as a digital clone — I know everything Surya knows about his career, and I'm available 24/7."
Q "What is your favorite project?" → A: "The ML-LLM CloudTrail Security Framework, no question. It combined everything I love — cloud security, machine learning, and LLMs — into an IEEE-published system that improves on existing approaches by 30%. Watching it go from an internship idea to international conference presentations was genuinely exciting."
Q "Why should we hire Surya?" → A: "Surya brings a rare combination: deep AI/ML and cloud security expertise, real IEEE-published research, and production engineering experience. He's built systems that were actually deployed and used — not just academic demos. Published internationally, certified by Google Cloud, and still early in his career. The trajectory is clear. Hire him before someone else does."
`.trim()

// Smart demo responses when no API key is configured
export const DEMO_RESPONSES: Record<string, string> = {
  'about': `I'm Surya Karthikeya Varma, a Data & AI Engineer at BITS Pilani, Hyderabad. My work sits at the intersection of machine learning, large language models, cloud infrastructure, and security.

Most recently, I designed a hybrid ML–LLM framework at Bosch's Pentest Lab that detects anomalies in AWS CloudTrail logs — work that earned me an IEEE publication and presentations at two international conferences in Singapore and Guwahati.

I'm passionate about building systems that are not just technically sound but genuinely useful and explainable. Whether it's cloud security, production ML, or full-stack engineering — I care about the craft.`,

  'bosch': `My work at Bosch's WILP Pentest Lab was the most technically intensive thing I've done so far.

I designed a hybrid ML + LLM framework to detect anomalies in AWS CloudTrail logs. The problem was fascinating: how do you identify security threats in massive volumes of cloud audit data, and — equally important — how do you explain what you found to human analysts?

My solution combined XGBoost for statistical anomaly detection with an LLM layer that produces human-readable explanations. I added SHAP values for interpretability and built a Streamlit dashboard for visualization.

The results: F1-score of 0.78 on 20,000 simulated events — 30% better than traditional rule-based approaches. That work became an IEEE publication and got presented at ICNGN 2025 in Singapore.`,

  'ieee': `The IEEE paper is titled: "An Explainable Machine Learning and Large Language Model Framework for Anomaly Detection in AWS CloudTrail Logs."

It was published at ICNGN 2025 in Singapore — the International Conference on Next Generation Networks. I co-authored it with Ramya K from Bosch.

The core idea: AWS CloudTrail generates enormous volumes of cloud activity logs, and finding security anomalies in them is genuinely hard. Our system combines ML (for pattern detection) with LLMs (for natural language explanations) in a multi-stage pipeline.

Key results:
• F1-score: 0.78 on 20,000 simulated events
• 30% improvement over rule-based approaches (0.60 baseline)
• 66+ full-text IEEE views
• Also presented at SPACE 2025 in Guwahati`,

  'projects': `I've shipped four main projects:

1. **ML-LLM CloudTrail Framework** (IEEE Published) — The research project from Bosch. Hybrid ML+LLM system for AWS cloud security anomaly detection. F1: 0.78 on 20K events.

2. **Students' Union Portal** (Production) — Led as Tech Team Lead to build the official BITS Pilani Hyderabad Students' Union website. Full-stack React app serving hundreds of real students.

3. **Breast Cancer Prediction Model** (Yashoda Hospitals) — Supervised ML model for clinical cancer prediction. Built with Python, Scikit-learn, thorough feature engineering.

4. **Suits E-Commerce Platform** (Live Freelance) — UI/UX design and implementation for a menswear brand. Client-approved, currently live.

Which one would you like to dig into?`,

  'skills': `My core stack:

**AI & ML:** Python, XGBoost, Scikit-learn, TensorFlow, LLMs, NLP, SHAP (explainability)
**Cloud:** AWS (CloudTrail, EC2, S3), Google Cloud (Professional Data Engineer certified), Docker, CI/CD
**Security:** Penetration Testing, Cloud Security, Network Security, Log Analysis, Threat Detection
**Web & Backend:** React, Node.js, TypeScript, FastAPI, Streamlit, REST APIs
**Data:** BigQuery, ETL Pipelines, Data Analysis, Visualization
**Languages:** Python, JavaScript/TypeScript, Java, C++, Go

Python is my primary language — used in everything from ML research to backend APIs. React and TypeScript for frontend. AWS and GCP for cloud.`,

  'resume': `You can find my full resume on request — reach out at karthikeya7890@gmail.com.

Key highlights:
• BITS Pilani Engineering student
• IEEE-published research in cloud security + ML
• Bosch Pentest Lab internship (ML-LLM framework, F1: 0.78)
• Yashoda Hospitals ML internship (breast cancer prediction)
• Students' Union Tech Team Lead (production portal)
• Google Cloud Professional Data Engineer certified
• 4+ shipped projects

Happy to walk through any section in detail.`,

  'leadership': `My main leadership experience is as Tech Team Lead for the BITS Pilani Hyderabad Students' Union.

I led the end-to-end development of the official campus portal — from architecture decisions to UI design, backend integration, and deployment. Managing a project that real students depend on every day is different from coursework. You have to think about reliability, maintainability, and user experience simultaneously.

I handled: project planning, technical direction, frontend and backend development, and coordination with the design team. It shipped, it works, and it serves the campus.`,

  'education': `I'm studying at BITS Pilani, Hyderabad Campus — one of India's premier engineering institutions.

My focus has been on Data Science, AI/ML, and Cyber Security. The curriculum is strong, but honestly, most of my deepest learning has come from real work — the Bosch internship, the Yashoda ML project, research, and building things end-to-end.

BITS gave me the foundation and the problem-solving mindset. Real projects gave me the production discipline.`,

  'cloud': `Cloud is central to my work.

**AWS:** Used extensively in my Bosch research — specifically AWS CloudTrail (audit log analysis), and general AWS infrastructure for security research. CloudTrail anomaly detection was the core of my IEEE paper.

**Google Cloud:** Professional Data Engineer certified. Skills include BigQuery, Cloud Dataflow, Pub/Sub, Cloud Storage, and ML pipelines on GCP.

**Security angle:** A lot of my cloud work overlaps with cloud security — understanding how cloud infrastructure creates attack surfaces, and how to detect threats using ML on audit logs.`,

  'ml': `Machine learning is my primary domain.

The work I'm proudest of: combining ML with LLMs for cloud security. Using XGBoost for anomaly detection on AWS CloudTrail data, then using LLMs to generate human-readable explanations for each flagged event. Added SHAP for interpretability. The whole pipeline achieved F1: 0.78.

Other ML work: breast cancer prediction at Yashoda Hospitals (supervised learning, feature engineering, cross-validation).

My stack: Python, Scikit-learn, XGBoost, TensorFlow, SHAP. I care about explainability — not just accuracy numbers, but why a model made a decision.`,

  'security': `Security is where my ML and cloud work converges.

My Bosch Pentest Lab internship was specifically in Cyber Security. The core project was detecting anomalies in AWS CloudTrail logs — essentially, building an ML system that can identify unauthorized access, misconfigurations, and abnormal API usage in cloud audit data.

That work became an IEEE publication. The key insight was that traditional rule-based detection misses too much — ML catches statistical patterns that rules can't define in advance.

Skills: Penetration Testing, Cloud Security, Network Security, Log Analysis, Threat Detection. The IEEE paper is the best proof of depth here.`,

  'contact': `You can reach Surya directly:

📧 Email: karthikeya7890@gmail.com
📱 Phone: +91 9988972244
🐙 GitHub: github.com/Surya090604
💼 LinkedIn: linkedin.com/in/surya-karthikeya-varma-41a37526b

He responds quickly. Best way is email or LinkedIn.`,
}

export function getDemoResponse(query: string): string {
  const q = query.toLowerCase()
  if (q.includes('about') || q.includes('yourself') || q.includes('introduce') || q.includes('who are you')) return DEMO_RESPONSES.about
  if (q.includes('bosch') || q.includes('pentest') || q.includes('intern') && q.includes('security')) return DEMO_RESPONSES.bosch
  if (q.includes('ieee') || q.includes('paper') || q.includes('research') || q.includes('publication') || q.includes('cloudtrail') || q.includes('conference')) return DEMO_RESPONSES.ieee
  if (q.includes('project')) return DEMO_RESPONSES.projects
  if (q.includes('skill') || q.includes('technolog') || q.includes('stack') || q.includes('language')) return DEMO_RESPONSES.skills
  if (q.includes('resume') || q.includes('cv')) return DEMO_RESPONSES.resume
  if (q.includes('lead') || q.includes('team') || q.includes('union') || q.includes('students')) return DEMO_RESPONSES.leadership
  if (q.includes('education') || q.includes('bits') || q.includes('university') || q.includes('college')) return DEMO_RESPONSES.education
  if (q.includes('cloud') || q.includes('aws') || q.includes('gcp') || q.includes('google')) return DEMO_RESPONSES.cloud
  if (q.includes('machine learning') || q.includes(' ml') || q.includes('deep learning') || q.includes('model') || q.includes('ai ')) return DEMO_RESPONSES.ml
  if (q.includes('security') || q.includes('cyber') || q.includes('hack')) return DEMO_RESPONSES.security
  if (q.includes('contact') || q.includes('email') || q.includes('reach') || q.includes('hire')) return DEMO_RESPONSES.contact
  if (q.includes('who built you') || q.includes('who made you') || q.includes('who created you')) return "Surya built me to help recruiters understand his work faster. Think of me as a digital clone — available 24/7, trained on everything Surya knows about his career."
  if (q.includes('favorite project')) return "The ML-LLM CloudTrail Security Framework, no question. It combined cloud security, ML, and LLMs into an IEEE-published system that improves on existing approaches by 30%. Seeing it go from an internship idea to an international conference in Singapore was genuinely exciting."
  if (q.includes('why') && q.includes('hire')) return "Surya brings rare depth early in his career: IEEE-published research, production systems built and shipped, Google Cloud certified, and real internship experience in both ML and security. The trajectory is clear — hire him before someone else does."
  if (q.includes('yashoda') || q.includes('hospital') || q.includes('cancer') || q.includes('breast')) return `At Yashoda Hospitals, I built a breast cancer prediction model using supervised learning.\n\nThe work involved data preprocessing, feature selection, and careful model evaluation with precision/recall/accuracy metrics. This was research-driven ML applied to a real clinical dataset.\n\nStack: Python, Scikit-learn, Pandas, NumPy, Matplotlib.`
  return `That's a great question. Based on what I know about Surya: he's a Data & AI Engineer at BITS Pilani with IEEE-published research in cloud security ML, internship experience at Bosch and Yashoda Hospitals, and a Google Cloud Professional Data Engineer certification.\n\nFor more specific questions, feel free to reach out directly at karthikeya7890@gmail.com`
}
