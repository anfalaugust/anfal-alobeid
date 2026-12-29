// Certifications shown in the Certifications section
const CERTS = [
 {
  "id": "pytorch-intro",
  "title": "Introduction to Neural Networks and PyTorch",
  "issuer": "IBM · Coursera",
  "date": "July 2026",
  "points": [
   "Built, trained and evaluated PyTorch models",
   "Worked with tensors, datasets, autograd and DataLoader",
   "Built linear regression models with gradient descent, mini-batches and train/validation splits",
   "Built logistic regression models with sigmoid, cross-entropy loss and advanced optimizers"
  ],
  "skills": [
   "Supervised Learning",
   "Probability & Statistics",
   "Deep Learning",
   "Data Processing",
   "Applied Machine Learning",
   "Regression Analysis",
   "Machine Learning",
   "Predictive Modeling",
   "Statistical Methods"
  ],
  "link": "https://coursera.org/share/193a9637e79f4ce9e66d0f9d75a53280",
  "verify": "https://coursera.org/verify/JOG0EHN6JG64",
  "image": "assets/cert-pytorch-intro.webp",
  "cat": "ai",
  "short": "Jul 2026"
 },
 {
  "id": "deep-learning-pytorch",
  "title": "Deep Learning with PyTorch",
  "issuer": "IBM · Coursera",
  "date": "July 2026",
  "points": [
   "Built and deployed AI systems with PyTorch",
   "Trained shallow neural networks and used Softmax regression for multi-class problems",
   "Worked with deep neural networks using dropout, weight initialization and batch normalization",
   "Built convolutional neural networks (CNNs) with different layers and activation functions"
  ],
  "skills": [
   "Applied Machine Learning",
   "Image Analysis",
   "Deep Learning",
   "Model Training",
   "Convolutional Neural Networks",
   "Model Evaluation",
   "Machine Learning",
   "Model Optimization",
   "AI/ML",
   "Artificial Neural Networks",
   "Transfer Learning",
   "Logistic Regression",
   "Supervised Learning"
  ],
  "link": "https://coursera.org/share/0bb1c512557f98eea036a80cbe385f6e",
  "verify": "https://coursera.org/verify/YQMNTTCGUJNC",
  "image": "assets/cert-deep-learning-pytorch.webp",
  "cat": "ai",
  "short": "Jul 2026"
 },
 {
  "id": "cybersecurity",
  "title": "Introduction to Cybersecurity Essentials",
  "issuer": "IBM · Coursera",
  "date": "July 2026",
  "points": [
   "Learned to spot common threats like malware, social engineering and data breaches",
   "Protected information with updates, patches, authentication, encryption and device hardening",
   "Explored physical security, environmental safeguards and access control",
   "Applied best practices like strong passwords and using encryption"
  ],
  "skills": [
   "Hardening",
   "Cyber Attacks",
   "Threat Detection",
   "Cybersecurity",
   "Security Awareness",
   "Email Security",
   "Security Controls",
   "Multi-Factor Authentication",
   "Application Security",
   "Patch Management",
   "Authentication",
   "Authorization"
  ],
  "link": "https://coursera.org/share/590d28662c15ee58053fc220cfc910e6",
  "verify": "https://coursera.org/verify/JRZCWA85EZQY",
  "image": "assets/cert-cybersecurity.webp",
  "cat": "security",
  "short": "Jul 2026"
 },
 {
  "id": "genai-llms",
  "title": "Generative AI and LLMs: Architecture and Data Preparation",
  "issuer": "IBM · Coursera",
  "date": "July 2026",
  "points": [
   "Compared generative AI models like RNNs, transformers, VAEs, GANs and diffusion models",
   "Learned how LLMs like GPT, BERT, BART and T5 are used in NLP tasks",
   "Prepared raw text with tokenization using NLTK, spaCy, BertTokenizer and XLNetTokenizer",
   "Built an NLP data loader in PyTorch with tokenization, numericalization and padding"
  ],
  "skills": [
   "Generative AI",
   "Natural Language Processing",
   "GANs",
   "Data Pipelines",
   "LLM Application",
   "Model Training",
   "PyTorch",
   "Large Language Modeling",
   "Generative Model Architectures",
   "Hugging Face",
   "RNNs",
   "Data Preprocessing"
  ],
  "link": "https://coursera.org/share/be91d3f34f2d338e605a53e370f906c6",
  "verify": "https://coursera.org/verify/TJAMPKPDOMJM",
  "image": "assets/cert-genai-llms.webp",
  "cat": "ai",
  "short": "Jul 2026"
 },
 {
  "id": "explainable-ai",
  "title": "Developing Explainable AI (XAI)",
  "issuer": "Duke University · Coursera",
  "date": "August 2026",
  "points": [
   "Learned the key terms of Explainable AI and how they connect",
   "Compared common interpretable and explainable methods and their trade-offs",
   "Explored how to build XAI systems, including evaluation, robustness, privacy and decision-making"
  ],
  "skills": [
   "Artificial Intelligence",
   "Generative AI",
   "Machine Learning",
   "Artificial Neural Networks",
   "Information Privacy",
   "Responsible AI",
   "Model Evaluation"
  ],
  "link": "https://coursera.org/share/3f4abc2b728bd991ec892cda653262e8",
  "verify": "https://coursera.org/verify/VK29SP15Q3NL",
  "image": "assets/cert-explainable-ai.webp",
  "cat": "ai",
  "short": "Aug 2026"
 },
 {
  "id": "excel-data-analysis",
  "title": "Excel Basics for Data Analysis",
  "issuer": "IBM · Coursera",
  "date": "August 2026",
  "points": [
   "Used Excel for data analysis",
   "Did basic spreadsheet tasks like navigation, data entry and formulas",
   "Imported and cleaned data to improve its quality",
   "Analyzed data with filter, sort, lookup functions and pivot tables"
  ],
  "skills": [
   "Microsoft Excel",
   "Data Analysis",
   "Data Cleansing",
   "Data Wrangling",
   "Data Manipulation",
   "Data Entry",
   "Data Presentation",
   "Data Import/Export",
   "Spreadsheet Software",
   "Analytics"
  ],
  "link": "https://coursera.org/share/04a4850aca08d58ec052caeeedd25529",
  "verify": "https://coursera.org/verify/8MFJMEMXMTSQ",
  "image": "assets/cert-excel-data-analysis.webp",
  "cat": "ai",
  "short": "Aug 2026"
 },
 {
  "id": "sdaia-computer-vision",
  "title": "Computer Vision for Developers",
  "issuer": "SDAIA",
  "date": "August 2026",
  "points": [
   "Introduction to computer vision and its real-world uses",
   "Image processing basics with OpenCV",
   "Preparing and setting up data for computer vision projects",
   "Introduction to the Ultralytics framework",
   "Image classification with Ultralytics",
   "Object detection with Ultralytics models",
   "Oriented object detection (OBB)",
   "Image segmentation",
   "Pose estimation",
   "Object tracking in videos",
   "Improving and fine-tuning model performance",
   "Evaluating models and analyzing results",
   "Deploying computer vision models",
   "Real-world practical applications",
   "Final hands-on project"
  ],
  "skills": [
   "Computer Vision",
   "OpenCV",
   "Ultralytics YOLO",
   "Image Classification",
   "Object Detection",
   "Image Segmentation",
   "Pose Estimation",
   "Object Tracking",
   "Model Fine-Tuning",
   "Model Evaluation",
   "Model Deployment",
   "Python"
  ],
  "link": "https://athkax.sdaia.gov.sa/programs/13a91274-9769-4549-999c-5bb87c598725",
  "image": "assets/cert-sdaia-cv.webp",
  "cat": "ai",
  "short": "Aug 2026"
 },
 {
  "id": "cllc-english",
  "title": "General English Immersion Program",
  "issuer": "CLLC · Halifax, Canada",
  "date": "August 2019",
  "points": [
   "Completed Level 2 (Basic) and studied one week of Level 3 (Intermediate)",
   "Finished the program with an overall grade of A",
   "Improved my English speaking, listening, reading and writing",
   "Studied in an English-speaking environment in Canada"
  ],
  "skills": [
   "English Communication",
   "Speaking",
   "Listening",
   "Reading",
   "Writing",
   "Cross-Cultural Communication"
  ],
  "link": "",
  "image": "assets/cert-cllc-english.webp",
  "cat": "language",
  "short": "Aug 2019"
 }
];
