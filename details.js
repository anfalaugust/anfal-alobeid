/*
  ============================================================
  PROJECT DETAILS (opened when a project folder is pressed)
  - img: only for projects that need a picture (apps, websites, designs, CV)
  - kpis: big numbers   - bars: model comparison bars (optional)
  ============================================================
*/
const DETAILS = {
  'cv-for-developers': {
    kicker: 'SDAIA · Computer Vision for Developers', title: 'CV for Developers',
    sub: 'An end-to-end computer vision pipeline with Ultralytics YOLO11.',
    chips: ['Solo project', 'Computer Vision'],
    links: [{ label: 'View on GitHub', href: 'https://github.com/anfalaugust/CV_For_Developers', gh: true }],
    img: 'assets/cv-developers.webp',
    kpis: [['5', 'CV tasks'], ['YOLO11', 'Model family'], ['1', 'Custom dataset'], ['100%', 'Code by me']],
    problem: 'I wanted to go beyond running a pre-trained model, so I built the full path a real computer vision project takes: from trying the core tasks, to training on my own data, to exporting a model that an app can use.',
    did: ['Wrote all the code by myself in Google Colab', 'Ran detection and segmentation with YOLO11', 'Applied a model to a video analytics use case', 'Fine-tuned YOLO11 on a custom dataset and exported it'],
    steps: [['Core tasks', 'Detection and segmentation'], ['Video analytics', 'Model on a real video'], ['Fine-tune', 'Train on a custom dataset'], ['Evaluate', 'Check how well it works'], ['Export', 'Ready for deployment']],
    stack: ['Python', 'Ultralytics YOLO11', 'OpenCV', 'Google Colab']
  },

  'flight-delay': {
    kicker: 'Data Mining · Research paper', title: 'Flight Delay Prediction',
    sub: 'Predicting whether a U.S. flight will arrive 15+ minutes late, using only information known before departure.',
    chips: ['Team of 5', 'AI & Data'],
    kpis: [['539K', 'Flights (Jan 2025)'], ['0.770', 'Best ROC-AUC'], ['0.482', 'Best F1-score'], ['3', 'Models compared']],
    problem: 'Only about 19% of flights are delayed, so a model that always says "on time" looks accurate but is useless. We engineered two airport congestion features, tuned each model with grid search and 3-fold cross-validation, used balanced class weights, and judged the models mainly by F1-score and ROC-AUC.',
    did: ['Trained and tuned the Logistic Regression model', 'Wrote the Logistic Regression part of the research paper'],
    barsTitle: 'Model comparison (test set)',
    bars: [
      { name: 'Random Forest', best: true, vals: [['F1', 48.2], ['ROC-AUC', 77.0]] },
      { name: 'Decision Tree', vals: [['F1', 41.4], ['ROC-AUC', 70.5]] },
      { name: 'Logistic Regression', mine: true, vals: [['F1', 40.3], ['ROC-AUC', 69.5]] }
    ],
    feats: [['Schedule matters most', 'Departure and arrival times were the strongest features.'], ['Busy airports', 'The two congestion features ranked right after the schedule.'], ['Storm day', 'January 6, a winter storm day, was the most important single day.']],
    stack: ['Python', 'scikit-learn', 'Pandas', 'NumPy', 'Matplotlib', 'Google Colab']
  },

  'tic-tac-toe': {
    kicker: 'CSC 462 · Machine Learning', title: 'Tic-Tac-Toe Move Prediction',
    sub: 'Teaching models to pick the best next move from any board, without telling them the rules.',
    chips: ['Team project', 'AI & Data'],
    links: [{ label: 'View on GitHub', href: 'https://github.com/anfalaugust/CSC462_MachineLearning', gh: true }],
    kpis: [['86.28%', 'Validation accuracy'], ['4.01%', 'Train / val gap'], ['4', 'Models compared'], ['XGBoost', 'Best model']],
    problem: 'The models only see board states, so they have to learn the game on their own. We added features like threats, forks and center control, then compared Logistic Regression, Random Forest, XGBoost and an MLP.',
    did: ['Trained and tuned the Random Forest model', 'Helped write the project report'],
    feats: [['Threats', 'Two in a row with an empty third cell.'], ['Forks', 'Moves that create two threats at once.'], ['Center control', 'Who holds the middle of the board.']],
    stack: ['Python', 'scikit-learn', 'XGBoost', 'Pandas', 'NumPy', 'Matplotlib', 'Google Colab']
  },

  'wijha': {
    kicker: 'CSC 457 · Internet Technologies', title: 'Wijha · وجهة',
    sub: 'A dynamic Arabic website for discovering and booking tours across Saudi Arabia.',
    chips: ['Team of 3', 'Web'],
    links: [{ label: 'Visit live site', href: 'https://wijha.infinityfreeapp.com' }, { label: 'GitHub', href: 'https://github.com/MahaBinDakhil/WIJHA', gh: true, ghost: true }],
    img: 'assets/wijha-tours.webp',
    kpis: [['15', 'Tours'], ['6', 'Cities'], ['4', 'Database tables'], ['Live', 'Hosted online']],
    problem: 'Wijha promotes tourism in Saudi Arabia. Visitors browse cities and tours, filter and search, and book; admins manage tours from a secure dashboard. The MySQL database is hosted in the cloud and stores Arabic text correctly.',
    did: ['Built the home page: image slider, city cards and upcoming tours', 'Built the tours page with filtering by city and type, search and sorting', 'Built admin login, logout and session protection', 'Built the admin dashboard and night mode'],
    feats: [['Search & filters', 'Find tours by name, city, type and date.'], ['Online booking', 'Booking form with live price calculation.'], ['Admin dashboard', 'Add, edit and delete tours with image upload.']],
    stack: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL']
  },

  'airspire': {
    kicker: 'CSC 343 · Systems Analysis & Design', title: 'AirSpire',
    sub: 'A goal-tracking app prototype where every goal is a bird flying toward its target.',
    chips: ['Team project', 'Design'],
    links: [{ label: 'View prototype', href: 'https://www.figma.com/design/ws6owS6s2SYw7t1cvob6Gu/Airspire?node-id=700-8633&t=ijCQ8q21vowxKkfj-1' }],
    img: 'assets/airspire-mockup.webp',
    kpis: [['Figma', 'Interactive prototype'], ['UML', 'Use case & sequence'], ['5', 'Deliverables'], ['iPad', 'Target device']],
    problem: 'Before designing any screen, we analyzed the system: requirements, use cases and diagrams. The prototype then turns each goal into a small journey you can watch progress step by step.',
    did: ['Wrote the functional requirements', 'Wrote the use cases', 'Helped make the use case and sequence diagrams', 'Helped design the interfaces and the prototype'],
    feats: [['Set goals', 'Create personal goals with steps.'], ['Track progress', 'Each goal is a bird flying along a path.'], ['Check off steps', 'Finished steps get a check mark.']],
    stack: ['Figma', 'UML', 'Use Case Diagrams', 'Sequence Diagrams']
  },

  'mindspark': {
    kicker: 'CSC 440 · Human-Computer Interaction', title: 'MindSpark',
    sub: 'A safe, ad-free brain-training app for children aged 8 to 12.',
    chips: ['Team of 5', 'Design · HCI'],
    img: 'assets/mindspark.webp',
    kpis: [['6', 'Children interviewed'], ['7', 'Usability tasks'], ['93%', 'Tasks done without help'], ['0', 'Critical problems']],
    problem: 'Many kids\u2019 games do little to exercise thinking, and children quit when a game is unclear or too hard. We interviewed children, built personas, designed the app in Figma, built an interactive HTML/CSS/JS prototype, and tested it with six children.',
    did: ['Contributed to every stage with my team:', 'Child interviews and personas', 'Functional requirements', 'High-fidelity screens in Figma', 'Running and analyzing the usability tests'],
    feats: [['Clear instructions', 'Every game starts with a short tutorial and optional hints.'], ['Sparks & rewards', 'Earn sparks to unlock games and customize the mascot.'], ['Safe by design', 'No ads and no chat with strangers.']],
    stack: ['Figma', 'HTML', 'CSS', 'JavaScript', 'Usability testing']
  },

  'secure-web': {
    kicker: 'CSC 429 · Computer Security', title: 'Secure Web Application',
    sub: 'Breaking a Flask web app on purpose, then fixing every hole.',
    chips: ['Team of 4', 'Security'],
    kpis: [['5', 'Vulnerabilities'], ['8', 'Mitigations'], ['100%', 'Security tests passed'], ['TLS 1.3', 'HTTPS']],
    problem: 'We built a user-management web app, showed how five common attacks work against an insecure version, then secured it and tested every fix. The vulnerable demos ran on a separate in-memory database so the main data was never touched.',
    did: ['Worked on the vulnerability demonstrations', 'Helped implement and test the security fixes', 'Co-wrote the report'],
    barsTitle: 'Attack → fix',
    pairs: [['SQL Injection', 'Parameterized queries'], ['MD5 passwords', 'bcrypt hashing'], ['Cross-Site Scripting', 'Output escaping'], ['Broken access control', 'Role-based access (HTTP 403)'], ['No HTTPS', 'TLS 1.3 + encrypted cookies']],
    stack: ['Python', 'Flask', 'MySQL', 'PyMySQL', 'bcrypt', 'HTML']
  },

  'art-event': {
    kicker: 'CSC 380 · Database Systems', title: 'Art Event Management System',
    sub: 'A MySQL database connected to a Java app for a paintings-selling event.',
    chips: ['Team project', 'Software'],
    links: [{ label: 'View on GitHub', href: 'https://github.com/anfalaugust/CSC380_Database/', gh: true }],
    kpis: [['5', 'Core entities'], ['ER', 'Diagram'], ['SQL', 'Relational schema'], ['Java', 'Desktop app']],
    problem: 'The system keeps track of everything an art event needs. I designed how the data fits together, from the ER diagram to the final tables.',
    did: ['Designed the ER diagram', 'Turned it into the relational schema'],
    tables: ['Staff', 'Events', 'Sponsors', 'Venues', 'Tickets'],
    stack: ['MySQL', 'SQL', 'Java', 'Java Swing', 'Eclipse']
  },

  'seam-carving': {
    kicker: 'CSC 311 · Algorithms', title: 'Content-Aware Image Resizing',
    sub: 'Seam carving in Java: shrink an image without squishing what matters.',
    chips: ['Team project', 'Software'],
    links: [{ label: 'View on GitHub', href: 'https://github.com/anfalaugust/CSC311_Algorithms', gh: true }],
    kpis: [['3', 'Algorithms'], ['Java', 'Language'], ['1', 'Approach built by me'], ['Seams', 'Removed per step']],
    problem: 'Instead of squeezing the whole picture, the program removes the least important lines of pixels, called seams, so the main details stay sharp. We solved it three ways and compared them.',
    did: ['Built the Brute Force approach in Java'],
    feats: [['Brute Force', 'Checks every possible seam. Exact but slow.'], ['Dynamic Programming', 'Finds the best seam much faster.'], ['Greedy', 'Picks the best next pixel at each step.']],
    stack: ['Java', 'Eclipse', 'Algorithms', 'Dynamic Programming']
  },

  'ai-drug-regulation': {
    kicker: 'CSC 304 · Ethics & Research Methods', title: 'Regulation of AI in Drug Development',
    sub: 'Who is responsible when AI helps make medicine?',
    chips: ['Team of 2', 'Research'],
    kpis: [['108', 'Survey responses'], ['71.2%', 'Trust with regulator approval'], ['65.9%', 'Want a human expert'], ['64.6%', 'Shared responsibility']],
    problem: 'We reviewed past research and surveyed pharmacy students and medication users to understand their worries about AI-made medicines and what would make them trust them.',
    did: ['Worked equally with my teammate on all parts of the research'],
    feats: [['Human in the loop', '65.9% want an expert involved in every stage.'], ['Biggest risk', '43.2% fear AI being misused to make harmful drugs.'], ['Trust', '71.2% would trust AI medicines more if approved by regulators.']],
    stack: ['Literature review', 'Survey analysis', 'Google Scholar', 'Microsoft Office']
  }
};
