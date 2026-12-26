// Replace these sample details before sharing the site. Keep URLs public and safe for visitors.
const profile = {
  name: 'Zain Nadeem',
  fullName: 'Muhammad Zain Nadeem',
  brand: 'Zain',
  photo: 'zain-nadeem.jpg', // Leave blank for the ZN badge.
  siteUrl: '', // Full HTTPS home URL once you have a public domain.
  role: 'Full-Stack Developer',
  available: 'Available for work',
  intro: 'I build fast, accessible web apps and turn complex problems into simple, thoughtful experiences.',
  location: 'Karachi, Pakistan',
  timeZone: 'Asia/Karachi',
  email: 'hello@zain.example',
  phone: '+1 202 555 0148',
  github: 'https://github.com/zain-nadeem1',
  linkedin: 'https://www.linkedin.com/in/your-handle/',
  cv: '', // Optional path to a real PDF. Otherwise generate a text CV.
  endpoint: '', // Paste the public Formspree URL here, e.g. https://formspree.io/f/YOUR_FORM_ID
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
    ['2025 — Present', 'Full-Stack Developer', 'Northline Studio', 'Work', 'Built a booking platform for six clinics and cut appointment lookup time in half with a shared scheduling view.'],
    ['2024 — Present', 'Web Development Mentor', 'Code Circle Karachi', 'Volunteer', 'Run monthly accessibility workshops and review first open-source contributions for a group of 18 students.'],
    ['2023 — 2025', 'Frontend Developer', 'Harbor Labs', 'Work', 'Created a React component library shared across three products and improved keyboard navigation throughout checkout.']
  ],
  education: [
    {
      dates: '2023 — Present', program: 'BS Computer Science',
      school: 'Harbor University, Karachi',
      subjects: ['Algorithms', 'Databases', 'Machine learning'],
      highlight: 'For a database systems course, I built a campus room scheduler that flags booking conflicts before a reservation is saved.'
    },
    {
      dates: '2021 — 2023', program: 'Intermediate in Computer Science',
      school: 'Crescent College, Karachi',
      subjects: ['Mathematics', 'Computer science', 'Physics'],
      highlight: 'I wrote my first C++ application to track book loans and overdue returns for a classroom library.'
    }
  ],
  certificates: [
    ['AWS Certified Developer – Associate','Amazon Web Services','2025','','AWS'],
    ['Meta Front-End Developer','Coursera','2024','','React'],
    ['Responsive Web Design','freeCodeCamp','2023','','CSS'],
    ['GitHub Foundations','GitHub','2023','','Git'],
    ['JavaScript Algorithms and Data Structures','freeCodeCamp','2023','','JavaScript'],
    ['Introduction to Containers with Docker','IBM Skills Network','2022','','Docker']
  ],
  skills: {
    Frontend: ['TypeScript','JavaScript','React','Next.js','HTML','CSS'],
    Backend: ['Node.js','Go','Express','PostgreSQL','GraphQL'],
    'Tools & platforms': ['Git','Docker','AWS','Figma','Firebase','Flutter']
  }
}

// Also used by the optional static search metadata generator.
if(typeof module!=='undefined')module.exports=profile
