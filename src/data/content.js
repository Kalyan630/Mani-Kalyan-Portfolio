// Single source of truth for Mani Kalyan Balusupati's portfolio.
// Update your email, GitHub/LinkedIn URLs, or add new projects here.

export const content = {
  profile: {
    firstName: 'MANI KALYAN',
    lastName: 'BALUSUPATI',
    fullName: 'Mani Kalyan Balusupati',
    initials: 'MK',
    botName: 'MK.AI',
    heroWord: 'BUILDER',
    role: 'DATA SCIENCE & FULL-STACK DEVELOPER',
    cornerLeftTop: 'DATA SCIENCE & ML',
    cornerLeftBottom: 'B.TECH IT GRADUATE',
    city: 'Andhra Pradesh, India',
    shortLocation: 'ANDHRA PRADESH, IN',
    timezone: 'Asia/Kolkata',
    tagline:
      'Turning raw data into predictive models and building clean, fast web products with Python, SQL, Scikit-Learn, and React.',
    rightQuote: 'Turning data and ideas into practical, high-impact software.',
    email: 'kalyanbalusupati653@gmail.com', // TODO: Replace with your real email
    photo: '/images/p_img.jpeg',
    resume: '/MANI_KALYAN_BALUSUPATI.pdf',
    socials: {
      github: 'https://github.com', // TODO: Replace with your GitHub URL
      linkedin: 'https://linkedin.com', // TODO: Replace with your LinkedIn URL
      instagram: 'https://instagram.com', // TODO: Replace with your Instagram URL
    },
  },

  heroStats: [
    { value: 'DS + ML', label: 'Python, Pandas, Scikit-Learn & EDA' },
    { value: '6.80', label: 'B.Tech IT CGPA • VFSTR (2025)' },
    { value: 'FULL-STACK', label: 'React.js, Express.js & MySQL' },
  ],

  marqueeItems: [
    'DATA SCIENCE',
    'MACHINE LEARNING',
    'PYTHON & SQL',
    'PREDICTIVE MODELLING',
    'REACT.JS & EXPRESS',
    'B.TECH IT GRADUATE',
    'PROBLEM SOLVER',
  ],

  about: {
    sentence:
      'I am a B.Tech IT graduate who bridges Data Science and Full-Stack Engineering — transforming messy datasets into predictive models and intuitive web interfaces.',
    bio: 'Graduated in Information Technology from Vignan’s Foundation for Science, Technology & Research (VFSTR), Guntur. After building a strong foundation in Python, SQL, Machine Learning, and React, I focus on end-to-end execution: exploring data, engineering features, training reliable models, and shipping responsive applications people can actually use.',
    info: [
      { label: 'BASED IN', value: 'Andhra Pradesh, India' },
      { label: 'DEGREE', value: 'B.Tech in IT (2025)' },
      { label: 'LANGUAGES', value: 'English, Telugu' },
      { label: 'CGPA', value: '6.80 / 10.0' },
    ],
  },

  numbers: [
    { index: '01', value: 6.8, decimals: 2, suffix: '', label: 'B.Tech IT CGPA at Vignan University (VFSTR)' },
    { index: '02', value: 12, decimals: 0, suffix: '+', label: 'Core tools across Data Science, ML & Web Dev' },
    { index: '03', value: 4, decimals: 0, suffix: '+', label: 'End-to-end ML & Full-Stack projects shipped' },
    { index: '04', value: 2025, decimals: 0, suffix: '', label: 'B.Tech IT Graduation year' },
    { index: '05', textValue: 'END-TO-END', label: 'From raw dataset cleaning to live deployment' },
  ],

  storySteps: [
    {
      num: '01',
      word: 'THINK.',
      label: '01 / START WITH THE DATA & PROBLEM',
      line: 'Understand the real-world question, inspect the dataset, handle missing values, and uncover what actually drives outcomes.',
      cards: [
        { tag: 'EDA', title: 'Exploratory Analysis', metric: 'Pandas + Seaborn', pos: 'tl' },
        { tag: 'SQL', title: 'Data Extraction', metric: 'Structured Queries', pos: 'tr' },
        { tag: 'LOGIC', title: 'Problem Framing', metric: 'Clear KPIs', pos: 'bl' },
        { tag: 'CLEAN', title: 'Feature Audit', metric: 'Outlier Handling', pos: 'br' },
      ],
    },
    {
      num: '02',
      word: 'BUILD.',
      label: '02 / MODEL, API & INTERFACE',
      line: 'Engineer features, compare regression & ML models in Scikit-Learn, and wire clean UIs with Streamlit, React, and Express.',
      cards: [
        { tag: 'ML', title: 'Scikit-Learn Pipeline', metric: 'Cross-Validation', pos: 'tl' },
        { tag: 'UI', title: 'React Components', metric: 'Responsive Grid', pos: 'tr' },
        { tag: 'API', title: 'Express & MySQL', metric: 'Clean Schema', pos: 'bl' },
        { tag: 'TUNE', title: 'Hyperparameters', metric: 'Error Reduction', pos: 'br' },
      ],
    },
    {
      num: '03',
      word: 'SHIP.',
      label: '03 / TEST, POLISH & DEPLOY',
      line: 'Validate predictions, optimize mobile responsiveness, and deliver fast, interactive applications ready for real users.',
      cards: [
        { tag: 'APP', title: 'Streamlit Dashboard', metric: 'Live Inference', pos: 'tl' },
        { tag: 'PERF', title: 'Fast Load Times', metric: 'Vite Bundling', pos: 'tr' },
        { tag: 'UX', title: 'Mobile First', metric: '375px → 1440px', pos: 'bl' },
        { tag: 'LIVE', title: 'Production Ready', metric: 'Git + Vercel', pos: 'br' },
      ],
    },
  ],

  projects: [
   {
      id: 'bike-rental',
      num: '01',
      badge: 'DATA SCIENCE & ML',
      name: 'BIKE RENTAL PREDICTOR',
      subtitle: 'Demand Forecasting Regression Pipeline',
      description:
        'An end-to-end machine learning regression system that forecasts hourly and daily bike rental demand based on weather, season, and time patterns, deployed as an interactive Streamlit app.',
      tech: ['Python', 'Pandas', 'NumPy', 'Scikit-Learn', 'Seaborn', 'Streamlit'],
      github: 'https://github.com/Kalyan630/Bike-Prediction',
      liveDemo: 'https://bike-prediction-model.streamlit.app/',
      demoLabel: 'bike-prediction-model.streamlit.app',
      accentTheme: 'amber',
      highlights: ['Feature Engineering', 'Regression Modelling', 'Interactive Forecast UI'],
      caseStudy: {
        problem:
          'Urban bike-sharing operators struggle with empty stations during peak hours and idle inventory during bad weather or off-peak days.',
        built:
          'Performed deep EDA using Pandas and Seaborn, engineered cyclical time & weather features, trained and compared multiple regression models in Scikit-Learn, and wrapped the best model in a clean Streamlit prediction interface.',
        role: 'End-to-End Data Scientist & Developer — data cleaning, visualization, model training, evaluation, and UI deployment.',
        results:
          'Delivered accurate demand forecasts with clear visual breakdowns of how temperature, humidity, and rush-hour patterns drive daily rentals.',
      },
    },
    {
      id: 'clothsy',
      num: '02',
      badge: 'FULL-STACK WEB',
      name: 'CLOTHSY E-COMMERCE',
      subtitle: 'Modern Responsive Online Clothing Store',
      description:
        'A full-stack e-commerce web application built for smooth shopping—featuring category filtering, dynamic product views, cart state management, and a clean backend API.',
      tech: ['React.js', 'Express.js', 'JavaScript', 'HTML5', 'CSS3'],
      github: 'https://github.com',
      demoLabel: 'clothsy-store.vercel.app',
      accentTheme: 'teal',
      highlights: ['Category Filtering', 'Cart Management', 'Express REST API'],
      caseStudy: {
        problem:
          'Many lightweight retail storefronts feel cluttered on mobile devices and suffer from sluggish cart interactions.',
        built:
          'Architected a modular React frontend with reusable product cards, instant filtering, and persistent cart logic backed by an Express.js server.',
        role: 'Full-Stack Developer — component architecture, responsive styling, state flow, and backend routes.',
        results:
          'Created a fast, responsive shopping experience that adapts seamlessly from mobile screens to wide desktop monitors.',
      },
    },
    {
      id: 'entertainment-today',
      num: '03',
      badge: 'WEB APPLICATION',
      name: 'ENTERTAINMENT TODAY',
      subtitle: 'Web-Based Movie Ticket Booking Platform',
      description:
        'A database-backed cinema ticket booking web platform allowing users to browse showtimes, pick seats, and manage bookings with structured MySQL storage.',
      tech: ['HTML5', 'CSS3', 'JavaScript', 'MySQL', 'SQL'],
      github: 'https://github.com',
      demoLabel: 'entertainment-today.app',
      accentTheme: 'indigo',
      highlights: ['Showtime Browsing', 'Seat Selection', 'MySQL Relational DB'],
      caseStudy: {
        problem:
          'Local cinema booking workflows often lack structured seat inventory tracking and clear showtime selection.',
        built:
          'Designed a relational MySQL schema for movies, showtimes, and bookings, connected to a responsive web interface for browsing and reserving tickets.',
        role: 'Web & Database Developer — schema design, frontend interface, and booking workflow logic.',
        results:
          'Streamlined the end-to-end ticket reservation process with clean database integrity and an intuitive user flow.',
      },
    },
  ],

  education: [
    {
      degree: 'B.Tech in Information Technology',
      years: '2021 — 2025',
      institution: "Vignan's Foundation for Science, Technology & Research (VFSTR), Guntur",
      detail: 'CGPA: 6.80 / 10.0 • Core focus on Programming, Databases, Web Technologies & ML',
    },
    {
      degree: 'Data Science & Machine Learning Specialization',
      years: '2025 — 2026',
      institution: 'Hands-on Project Training & Self-Directed Study',
      detail: 'Python, Pandas, NumPy, Seaborn, Scikit-Learn, EDA, Feature Engineering & SQL',
    },
  ],

  skillCloud: [
    'Python',
    'SQL',
    'MySQL',
    'Pandas',
    'NumPy',
    'Scikit-Learn',
    'Seaborn',
    'Machine Learning',
    'EDA',
    'Streamlit',
    'React.js',
    'JavaScript',
    'Express.js',
    'HTML5',
    'CSS3',
    'Git & GitHub',
  ],

  process: [
    { num: '01', name: 'UNDERSTAND', desc: 'Clarify the business goal, constraints, and success metrics first.' },
    { num: '02', name: 'DATA', desc: 'Clean, explore, and visualise datasets to spot real signals.' },
    { num: '03', name: 'MODEL', desc: 'Engineer features, test algorithms, and validate rigorously.' },
    { num: '04', name: 'BUILD', desc: 'Wrap the logic in a clean, fast, mobile-first interface.' },
    { num: '05', name: 'SHIP', desc: 'Test edge cases, optimise performance, and deploy live.' },
  ],

  quote: {
    text: "Good data science isn't just about model accuracy — it's about building clear, dependable tools that solve real problems.",
    signature: 'Mani Kalyan',
  },

  skillGroups: [
    {
      index: '01',
      name: 'DATA SCIENCE & ML',
      description: 'End-to-end exploratory data analysis, feature engineering, regression modelling, and evaluation.',
      tools: ['Python', 'Pandas', 'NumPy', 'Scikit-Learn', 'Seaborn', 'EDA', 'Regression', 'Model Evaluation'],
    },
    {
      index: '02',
      name: 'PROGRAMMING',
      description: 'Writing clean, structured, and maintainable code across scripting and web ecosystems.',
      tools: ['Python', 'JavaScript (ES6+)', 'SQL', 'C Fundamentals', 'OOPs', 'DSA Practice'],
    },
    {
      index: '03',
      name: 'DATA & DATABASES',
      description: 'Designing relational schemas, writing analytical queries, and managing structured datasets.',
      tools: ['MySQL', 'SQL Joins & Subqueries', 'Data Cleaning', 'Data Visualisation', 'Streamlit'],
    },
    {
      index: '04',
      name: 'WEB & BACKEND',
      description: 'Building responsive single-page interfaces and RESTful server backends.',
      tools: ['React.js', 'Express.js', 'HTML5', 'CSS3', 'Responsive Design', 'Vite'],
    },
    {
      index: '05',
      name: 'TOOLS & WORKFLOW',
      description: 'Version control, interactive notebooks, and modern deployment pipelines.',
      tools: ['Git', 'GitHub', 'VS Code', 'Jupyter Notebook', 'Vercel'],
    },
    {
      index: '06',
      name: 'CS FOUNDATIONS',
      description: 'Core IT engineering principles backing every project and technical interview.',
      tools: ['DBMS', 'Operating Systems', 'Computer Networks', 'Software Engineering', 'Problem Solving'],
    },
  ],

  journey: [
    {
      num: '01',
      category: 'EDUCATION',
      years: '2021 — 2025',
      title: 'B.TECH IN INFORMATION TECHNOLOGY',
      place: 'Vignan University (VFSTR), Guntur',
      detail: 'Completed undergraduate engineering degree with 6.80 CGPA, building strong fundamentals in programming, DBMS, and web systems.',
    },
    {
      num: '02',
      category: 'DATA SCIENCE',
      years: '2025 — 2026',
      title: 'DATA SCIENCE & ML FOCUS',
      place: 'Python • Scikit-Learn • SQL',
      detail: 'Trained deeply in EDA, statistical analysis, regression modelling, and deploying interactive ML apps like the Bike Rental Demand Predictor.',
    },
    {
      num: '03',
      category: 'ENGINEERING',
      years: '2025 — 2026',
      title: 'FULL-STACK & PRODUCT BUILDS',
      place: 'React.js • Express.js • MySQL',
      detail: 'Built responsive web applications including Clothsy E-Commerce and Entertainment Today to pair analytical thinking with real UI delivery.',
    },
    {
      num: '04',
      category: 'NEXT CHAPTER',
      years: '2026+',
      title: 'SOFTWARE & DATA ENGINEERING',
      place: 'Open to High-Impact Roles',
      detail: 'Sharpening Python, SQL, and Data Structures & Algorithms with a long-term roadmap toward top product engineering teams.',
    },
  ],

  certifications: [
    'B.Tech in Information Technology — VFSTR (April 2025)',
    'Data Science & Machine Learning Project Training (Python & Scikit-Learn)',
    'Full-Stack Web Development (React.js, Express.js, MySQL)',
    'Bilingual Telugu–English AI & Linguistic Evaluation',
  ],
};
