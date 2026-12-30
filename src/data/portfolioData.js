// All site content lives here. Dates use "YYYY-MM"; the site works out
// month names and durations from them, so change them in one place only.

export const personalInfo = {
  name: 'Abhishek Gupta',
  title: 'Full-stack developer',
  location: 'Ghaziabad, Uttar Pradesh, India',
  email: 'abhishekgupta639415@gmail.com',
  github: 'https://github.com/abhigupta639415',
  linkedin: 'https://www.linkedin.com/in/abhishek-gupta-719b3a276',
  leetcode: 'https://leetcode.com/u/abhishek639415/',
  resumePdfUrl: '/Abhishek_Gupta_Resume.pdf',
};

export const heroData = {
  intro:
    'Full-stack developer. I build web apps from the screen down to the database, and connect AI where it helps.',
  status:
    'B.Tech Computer Science at KIET, graduating July 2027. Open to internships and full-time roles.',
};

export const statement =
  'Three internships, 250+ LeetCode problems, 120+ juniors taught React, and an AWS certification. Next, I want a team to build with.';

// The four layers of the hero stack, top to bottom.
export const layers = [
  { id: 'interface', name: 'Interface' },
  { id: 'server', name: 'Server' },
  { id: 'ai', name: 'AI' },
  { id: 'data', name: 'Data' },
];

// Each trace follows a real request in the project's own code.
export const traces = [
  {
    id: 'nutrigenie',
    action: 'Plan a week of meals',
    project: 'NutriGenie',
    tech: { interface: 'React', server: 'Express, JWT', ai: 'Gemini', data: 'MongoDB' },
    steps: [
      { layer: 'interface', text: 'You enter your weight, goal and diet.' },
      { layer: 'server', text: 'Express checks your login token and takes the request.' },
      { layer: 'ai', text: 'Gemini writes seven days of Indian meals.' },
      { layer: 'data', text: 'MongoDB saves the plan to your account.' },
      { layer: 'interface', text: 'Your week appears, with calories for every meal.' },
    ],
  },
  {
    id: 'civiccare',
    action: 'Report a pothole',
    project: 'CivicCare',
    tech: { interface: 'React', server: 'Express, JWT', data: 'MongoDB' },
    steps: [
      { layer: 'interface', text: 'You add a photo and drop a pin on the map.' },
      { layer: 'server', text: 'The API sorts the report and picks the department.' },
      { layer: 'data', text: 'MongoDB stores it and starts the deadline.' },
      { layer: 'interface', text: 'The pin shows up on the public map.' },
    ],
  },
  {
    id: 'cinemind-ai',
    action: 'Find a film',
    project: 'CineMind AI',
    tech: { interface: 'React, Redux', ai: 'GPT', data: 'TMDB' },
    steps: [
      { layer: 'interface', text: 'You describe what you feel like watching.' },
      { layer: 'ai', text: 'GPT reads the sentence and names five films.' },
      { layer: 'data', text: 'TMDB returns the details for each title.' },
      { layer: 'interface', text: 'Five films to choose from.' },
    ],
  },
];

export const projectsData = [
  {
    id: 'nutrigenie',
    name: 'NutriGenie',
    summary:
      'An AI fitness and diet platform that plans meals around Indian food, builds workout routines, and answers questions through a chatbot.',
    start: '2026-02',
    end: '2026-09',
    points: [
      'An AI food analyzer estimates calories and macronutrients from a photo of your plate.',
      '20+ REST endpoints and 5+ MongoDB schemas cover diet plans, workouts and progress logs.',
    ],
    stack: 'MongoDB, Express, React, Node.js, Gemini API, JWT and Recharts',
    image: '/projects/nutrigenie.webp',
    imageAlt: 'NutriGenie home page: a thali with four Indian dishes and the calories for lunch',
    github: 'https://github.com/abhigupta639415/Nutri_Genie',
    liveDemo: 'https://frontend-blush-nine-11.vercel.app/',
  },
  {
    id: 'civiccare',
    name: 'CivicCare',
    summary:
      'Citizens report potholes, broken streetlights, waterlogging, pipeline leaks and sanitation problems with a photo and a location.',
    start: '2025-09',
    end: '2025-09',
    points: [
      'Built for Smart India Hackathon 2025 with Team C0mrade.',
      'Presented to Nagar Palika Parishad Muradnagar, Ghaziabad. The Executive Officer sent an official written appreciation.',
    ],
    stack: 'React and REST APIs',
    image: '/projects/civiccare.webp',
    imageAlt: 'CivicCare public issue map with reported problems pinned across a city',
    github: 'https://github.com/abhigupta639415/CivicCare',
    liveDemo: 'https://civic-care-navy.vercel.app/',
  },
  {
    id: 'cinemind-ai',
    name: 'CineMind AI',
    summary:
      'Describe the film you want in your own words. GPT works out what you mean and suggests what to watch.',
    start: '2025-01',
    end: '2026-04',
    points: [
      'Lazy loading and code splitting cut the bundle size by 31%.',
      'Firebase Authentication handles sign-in, and Redux Toolkit holds the state.',
    ],
    stack: 'React, Redux Toolkit, OpenAI API, Tailwind CSS and Firebase',
    github: 'https://github.com/abhigupta639415/netflixgpt',
    liveDemo: 'https://netflixgpt-khaki.vercel.app/',
  },
];

export const experienceData = [
  {
    id: 'foundercodes',
    company: 'FounderCodes',
    role: 'Software Developer Intern',
    start: '2026-05',
    end: '2026-10',
    points: [
      'Developed responsive front-end interfaces and back-end features for 3 web projects, including e-commerce websites, using React.js, JavaScript, HTML5, CSS3, Node.js, Express.js and MongoDB.',
      'Built reusable UI components that improved code maintainability and cross-device responsiveness.',
      'Built REST APIs for the back end and worked with the team to implement features and resolve UI issues.',
    ],
    skills: ['React.js', 'JavaScript', 'HTML5', 'CSS3', 'Node.js', 'Express.js', 'MongoDB', 'REST APIs'],
  },
  {
    id: 'codveda',
    company: 'Codveda Technologies',
    shortName: 'Codveda',
    role: 'Web Development Intern',
    start: '2025-11',
    end: '2026-04',
    points: [
      'Developed 12+ reusable React.js components, reducing UI development time by 30%.',
      'Built responsive interfaces using React.js, JavaScript, HTML5 and CSS3.',
      'Implemented component-based architecture, improving code reusability and reducing UI-related bugs by 20%.',
    ],
    skills: ['React.js', 'JavaScript', 'HTML5', 'CSS3', 'Responsive web design', 'Reusable components', 'Component-based architecture'],
  },
  {
    id: 'mlsa',
    company: 'Microsoft Learn Student Ambassadors, KIET',
    shortName: 'MLSA, KIET',
    role: 'Full Stack Developer Intern',
    start: '2025-03',
    end: '2025-06',
    points: [
      'Represented Microsoft as a Student Ambassador, promoting Microsoft Learn resources and developer tools to fellow students.',
      'Contributed to technical workshops and knowledge-sharing sessions on emerging technologies and software development.',
      'Mentored peers in exploring new technologies and development tools.',
    ],
    skills: ['Full-stack web development', 'GitHub pull requests', 'Technical workshops', 'Mentoring'],
  },
];

export const skillsData = [
  {
    layer: 'interface',
    name: 'Interface',
    skills: ['React.js', 'Redux Toolkit', 'HTML5', 'CSS3', 'Tailwind CSS', 'Responsive web design', 'Reusable components'],
  },
  {
    layer: 'server',
    name: 'Server',
    skills: ['Node.js', 'Express.js', 'REST APIs', 'JWT', 'Firebase Authentication', 'OTP verification'],
  },
  { layer: 'ai', name: 'AI', skills: ['Gemini API', 'OpenAI API'] },
  { layer: 'data', name: 'Data', skills: ['MongoDB', 'Mongoose', 'Cloud-hosted MongoDB'] },
  { layer: 'base', name: 'Cloud', skills: ['AWS EC2', 'AWS S3', 'AWS IAM', 'Vercel', 'Render'] },
  {
    layer: 'base',
    name: 'Languages and tools',
    skills: ['C', 'C++', 'JavaScript (ES6+)', 'Git', 'GitHub', 'Postman', 'VS Code'],
  },
];

export const certificationsData = [
  {
    id: 'aws-cloud-practitioner',
    title: 'AWS Certified Cloud Practitioner',
    organization: 'Amazon Web Services',
    issued: 'February 2026',
    description: 'Cloud fundamentals, including EC2, S3, IAM and core AWS services.',
    image: '/certificates/aws-cloud-practitioner.webp',
    pdf: '/certificates/aws-cloud-practitioner.pdf',
    validationNumber: '2464558ea06b42a0a2adffc4420af489',
    verificationUrl: 'https://aws.amazon.com/verification',
  },
  {
    id: 'cisco-network-technician',
    title: 'Network Technician Career Path',
    organization: 'Cisco Networking Academy',
    issued: 'April 2026',
    description:
      'Networking fundamentals, IP addressing, cabling, basic Cisco device configuration and troubleshooting.',
    image: '/certificates/cisco-network-technician-career-path.webp',
    pdf: '/certificates/cisco-network-technician-career-path.pdf',
    note: 'Scan the QR code on the certificate to verify it.',
  },
];

export const achievementsData = [
  {
    id: 'sih-2025',
    title: 'Smart India Hackathon 2025',
    text: 'Selected among 100+ teams at institute level in a national hackathon.',
  },
  {
    id: 'mentoring',
    title: '120+ juniors mentored',
    text: 'Taught front-end development with React.js at KIET for three months, in hands-on sessions.',
  },
  {
    id: 'leetcode',
    title: '250+ LeetCode problems',
    text: 'Arrays, linked lists, recursion, greedy algorithms and dynamic programming.',
    url: 'https://leetcode.com/u/abhishek639415/',
    linkText: 'See my LeetCode profile',
  },
];

export const educationData = [
  {
    id: 'btech',
    title: 'B.Tech, Computer Science and Engineering',
    place: 'KIET Group of Institutions, Ghaziabad',
    when: 'Aug 2023 to Jul 2027 (expected)',
    score: '77%',
  },
  { id: 'xii', title: 'Class XII', place: 'S D Mother International School', score: '73%' },
  { id: 'x', title: 'Class X', place: 'Rafi Memorial English School', score: '78%' },
];
