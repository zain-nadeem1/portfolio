// Replace these sample details before sharing the site. Keep URLs public and safe for visitors.
const profile = {
  name: 'Zain Nadeem',
  fullName: 'Muhammad Zain Nadeem',
  brand: 'Zain',
  photo: 'zain-nadeem.jpg', // Leave blank for the ZN badge.
  siteUrl: '', // Full HTTPS home URL once you have a public domain.
  role: 'Mobile & Web Developer | AI Engineer',
  available: 'Open to work',
  intro: 'I build mobile and web apps, from the screens people tap to the APIs and AI models behind them. I’m studying computer science at COMSATS University Islamabad.',
  location: 'Islamabad, Pakistan',
  timeZone: 'Asia/Karachi',
  email: 'zain.nadeem.pk1@gmail.com',
  phone: '+923054177315',
  github: 'https://github.com/zain-nadeem1',
  linkedin: 'https://www.linkedin.com/in/muhammad-zain-754a2b2aa/',
  cv: 'cv/Zain_Nadeem.pdf', // Replace the PDF at this path to update all CV downloads.
  endpoint: 'https://formspree.io/f/xrpkrozz',
  projects: [
    {
      category: 'Web app', name: 'Orbit', status: 'Live',
      tools: ['React','Node.js','Express','AWS','Git','Docker','Figma'],
      preview: 'sprint', tasks: ['Map sign-up flow','Build first-run tour','Test keyboard shortcuts','Invite pilot team'],
      notes: ['Sprint reports went out of date as soon as the stand-up ended.', 'I used the same task records for the board and the progress chart. Checking off a task updates both views in one action.'],
      description: 'A shared workspace for remote teams. Orbit brings sprint planning, progress reports and team check-ins into one keyboard-friendly dashboard.',
      stack: ['Next.js', 'TypeScript', 'PostgreSQL'], demo: '', source: ''
    },
    {
      category: 'E-commerce', name: 'Forma Supply', status: 'Live',
      tools: ['JavaScript','TypeScript','HTML','CSS','Git','Figma'],
      preview: 'studio', finishes: [['Clay','#f59269'],['Lagoon','#57bcb7'],['Iris','#b39af2']],
      notes: ['Customers wanted to compare finishes without losing their place in the catalog.', 'I separated the furniture silhouette from the finish layer. A swatch updates the preview in place and keeps the chosen variant in the basket.'],
      description: 'A furniture storefront with room-by-room collections, instant finish previews and a checkout that saves your basket across devices.',
      stack: ['React', 'Shopify', 'GraphQL'], demo: '', source: ''
    },
    {
      category: 'Mobile app', name: 'Trailnote', status: 'Beta',
      tools: ['Git','Figma'],
      preview: 'trail', stops: [['Pine trailhead','1,560 m'],['Glacier lake','1,920 m'],['North ridge','2,310 m']],
      notes: ['A trail journal needs to work for hours without reception.', 'I stored pins locally with stable IDs, then queued uploads so a dropped connection could be retried without duplicating notes.'],
      description: 'An offline field journal for hikers. Pin photos to a route, record trail conditions and sync your trip when you get back online.',
      stack: ['Flutter', 'Dart', 'Firebase'], demo: '', source: ''
    },
    {
      category: 'Developer tool', name: 'Tracekit', status: 'Open source',
      tools: ['TypeScript','HTML','CSS','Git','Docker'],
      preview: 'build', steps: [['Install',48,8],['Bundle',22,19],['Test',31,30]],
      notes: ['Developers had to scroll through thousands of log lines to explain a slow build.', 'I paired start and end events by step, then aligned two runs so the team could see where caching made a difference.'],
      description: 'A command-line tool that turns scattered build logs into a searchable timeline, helping developers find the step that slowed a release.',
      stack: ['Go', 'SQLite', 'Svelte'], demo: '', source: ''
    }
  ],
  experience: [
    [
      'Nov 2026 — Present', 'Campus Ambassador', 'Aspire Institute', 'Volunteer',
      'As a Campus Leader for Aspire Institute’s Pakistan Foundry, I promote the Aspire Leaders Program at COMSATS University Islamabad to help students develop their leadership skills.',
      'Hybrid · Islamabad, Pakistan'
    ],
    [
      'Jul 2026 — Sep 2026', 'Backend AI Engineering Intern', 'FlyRank AI', 'Work',
      'I built REST APIs with FastAPI, integrated SQLite and PostgreSQL, and used Supabase for authentication. I also worked with Docker and web scraping. For my capstone, I developed an AI system that automatically tags images and matches them to relevant content.',
      'Remote · Sarajevo, Bosnia and Herzegovina'
    ]
  ],
  education: [
    {
      dates: '2023 — 2027', program: 'BS Computer Science',
      school: 'COMSATS University Islamabad',
      subjects: ['Mobile & web development', 'Backend systems', 'AI engineering']
    },
    {
      dates: '2021 — 2023', program: 'FSc Pre-Engineering',
      school: 'READ Foundation College, Bhimber',
      subjects: ['Mathematics', 'Physics', 'Chemistry'],
      award: 'Silver Medalist · Mirpur Board'
    }
  ],
  certificates: [
    ['IBM RAG and Agentic AI','IBM','2026','https://coursera.org/verify/professional-cert/05K9DKUMLC2R','','certificates/ibm-rag.jpg'],
    ['Aspire Leaders Program','Aspire Institute','2026','','','certificates/aspire-leaders.jpg'],
    ['Backend AI Engineering Internship','FlyRank Corp.','2026','https://internship.flyrank.ai/verify','','certificates/flyrank-internship.jpg'],
    ['AI For Everyone','DeepLearning.AI','2026','https://coursera.org/verify/SRGMXX85V0T3','','certificates/ai-for-everyone.jpg'],
    ['Global AI Hackathon Finalist','USAII','2026','','','certificates/usaii-finalist.jpg']
  ],
  skills: {
    Frontend: ['TypeScript','JavaScript','React','Next.js','HTML','CSS'],
    Backend: ['Node.js','Go','Express','PostgreSQL','GraphQL'],
    'Tools & platforms': ['Git','Docker','AWS','Figma','Firebase','Flutter']
  }
}

// Also used by the optional static search metadata generator.
if(typeof module!=='undefined')module.exports=profile
