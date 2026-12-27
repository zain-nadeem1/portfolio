// Public portfolio data. Never put secrets here.
const profile = {
  name: 'Zain Nadeem',
  fullName: 'Muhammad Zain Nadeem',
  brand: 'Zain',
  photo: 'zain-nadeem.jpg', // Leave blank for the ZN badge.
  siteUrl: 'https://zainnadeem.vercel.app/',
  role: 'Mobile & Web Developer | AI Engineer',
  available: 'Open to work',
  intro: 'I build mobile and web apps, from the screens people tap to the APIs and AI models behind them. I’m studying computer science at COMSATS University Islamabad.',
  location: 'Islamabad, Pakistan',
  timeZone: 'Asia/Karachi',
  email: 'zain.nadeem.pk1@gmail.com',
  phone: '+923054177315',
  github: 'https://github.com/zain-nadeem1',
  linkedin: 'https://www.linkedin.com/in/zain-nadeem1',
  aboutMe: 'https://about.me/mzainnadeem',
  searchDescription: 'Zain Nadeem is a mobile and web developer and AI engineer based in Islamabad, Pakistan, studying computer science at COMSATS University Islamabad.',
  shareImage: 'zain-nadeem-portfolio.png',
  cv: 'cv/Zain_Nadeem.pdf', // Replace the PDF at this path to update all CV downloads.
  endpoint: 'https://formspree.io/f/xrpkrozz',
  projects: [
    {
      category: 'Mobile App', name: 'CulinaX', status: 'AI-powered', hue: 30, preview: 'pantry',
      slug: 'culinax',
      description: 'What can you cook with what’s already in your kitchen? CulinaX ranks Pakistani recipes by pantry ingredients, suggests swaps and turns missing items into a shopping list.',
      stack: ['Flutter','Dart','Firebase','Gemini'], tools: ['OpenAI','Groq','Git'],
      notes: ['A creative recipe suggestion is frustrating if it assumes you have ingredients you’re missing.', 'The app checks pantry quantities and substitutions with rules. AI Chef explains recipe choices and guides cooks through each step.'],
      source: 'https://github.com/zain-nadeem1/CulinaX'
    },
    {
      category: 'Space AI', name: 'IGNIS-G', status: 'NASA Space Apps 2026', hue: 195, preview: 'mission',
      slug: 'ignis-g', credit: 'contributor',
      description: 'A research dashboard for exploring how fire behaves in microgravity. Ask questions about NASA experiments, inspect sensor data and explore a virtual combustion chamber.',
      stack: ['React','TypeScript','FastAPI','LangChain','Gemini'], tools: ['Python','Supabase','PostgreSQL','Git'],
      notes: ['Combustion measurements and the research that explains them are spread across different archives.', 'Our Astro_Sapien team combined structured queries for test measurements with retrieval from technical reports. The dashboard brings both sources into one conversation.'],
      demo: 'https://youtu.be/ZJ2zW66XxaE', demoLabel: 'Watch demo',
      source: 'https://github.com/Qudit-Labs/Astro_Sapien'
    },
    {
      category: 'Computer Vision', name: 'AI Image Matching Engine', status: 'FlyRank capstone', hue: 272, preview: 'match',
      slug: 'ai-image-matching', credit: 'author',
      description: 'An API that tags images and pairs them with articles. It checks the subject before accepting a match and explains why a similar image might still be wrong.',
      stack: ['Python','FastAPI','Gemini','SQLAlchemy','SQLite'], tools: ['Pytest','Git'],
      notes: ['A photo of a wolf can score highly against an article about foxes because the scenes look similar.', 'I combined embedding similarity with subject checks, added a review workflow for uncertain matches and tracked API costs during batch processing.'],
      source: 'https://github.com/zain-nadeem1/flyrank-capstone-imagerelevance'
    },
    {
      category: 'Systems', name: 'Enhanced MARS Studio', status: 'Desktop IDE', hue: 220, preview: 'pipeline',
      slug: 'enhanced-mars', credit: 'contributor',
      description: 'A desktop IDE that connects C code to MIPS assembly. Students can step through instructions, see how a five-stage processor works and investigate pipeline stalls.',
      stack: ['Java','Swing','MIPS','C','Gradle'], tools: ['Git'],
      notes: ['A final register value tells students little about how the processor got there.', 'As an equal contributor, I helped modernize the original MARS simulator. Our team connected C-to-MIPS compilation, pipeline visualization and cycle-by-cycle hazard analysis.'],
      source: 'https://github.com/zain-nadeem1/enhanced-mars'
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
    ['Backend AI Engineering Internship','FlyRank Corp.','2026','https://internship.flyrank.ai/verify/FR-D11-0CF63-2C839?first_name=Muhammad','','certificates/flyrank-internship.jpg'],
    ['AI For Everyone','DeepLearning.AI','2026','https://coursera.org/verify/SRGMXX85V0T3','','certificates/ai-for-everyone.jpg'],
    ['Global AI Hackathon Finalist','USAII','2026','','','certificates/usaii-finalist.jpg']
  ],
  skillContext: {
    JavaScript: 'Portfolio interactions and project previews',
    'Next.js': 'BoliKhata shop dashboard',
    Docker: 'FlyRank AI backend internship'
  },
  skills: {
    Frontend: ['React','JavaScript','TypeScript','Next.js'],
    Backend: ['Python','FastAPI','SQLite','SQLAlchemy','PostgreSQL'],
    'AI & mobile': ['Gemini','LangChain','Flutter','Dart'],
    'Systems': ['Java','Swing','MIPS','C','Gradle'],
    'Tools & platforms': ['Git','Docker','Firebase','Supabase']
  }
}

// Also used by the optional static search metadata generator.
if(typeof module!=='undefined')module.exports=profile
