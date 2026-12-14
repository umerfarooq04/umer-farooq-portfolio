
export type Dimension = 'design' | 'engineering' | 'ai'

export const dimensionLabels: Record<Dimension, string> = {
  design: 'Design',
  engineering: 'Engineering',
  ai: 'AI',
}

export const isPlaceholder = (value: string) => value.startsWith('TODO:')

export const profile = {
  name: 'Muhammad Umer Farooq',
  shortName: 'Umer',
  headline: 'I design digital experiences, build software, and explore AI.',
  roles: ['UI/UX Designer', 'Software Engineer', 'AI Enthusiast'],
  intro:
    'I work across product design, frontend and software development, and hands-on AI experimentation — shaping how a product looks and feels, helping build it, and exploring where AI can make it more useful.',
  email: 'umerfarooq0414@gmail.com',
  links: {
    linkedin: 'https://www.linkedin.com/in/umer-farooq-8b3ba736/',
    github: 'https://github.com/umerfarooq04',
    resume: '/cv/Umer_Farooq_UIUX_CV.pdf',
  },
}

export const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
] as const

export type SectionId = (typeof navItems)[number]['id']

export const heroSignals: { dimension: Dimension; kicker: string; label: string }[] = [
  { dimension: 'design', kicker: 'Design', label: 'UI/UX' },
  { dimension: 'engineering', kicker: 'Build', label: 'Software' },
  { dimension: 'ai', kicker: 'Explore', label: 'AI' },
]

export const about = {
  title: 'One person across the whole product loop.',
  body: [
    'I’m Umer — a UI/UX designer and software engineering graduate who enjoys working at the intersection of design, development, and AI.',
    'My background in Software Engineering helps me approach design with an understanding of how products are built. I enjoy translating complex requirements into intuitive experiences, collaborating with developers, and experimenting with AI to solve practical problems.',
  ],
  personalNote:
    'I graduated with a BS in Software Engineering from FAST NUCES Lahore in January 2026. Today, I work as a UI/UX Designer at Pentavio while continuing to explore AI engineering, LLMs, and intelligent applications.',
  dimensions: [
    {
      id: 'design' as Dimension,
      kicker: '01',
      title: 'Design',
      summary: 'Interfaces that are clear, usable and considered.',
      items: ['UI/UX Design', 'Product Design', 'Design Systems', 'Figma', 'User-centered design'],
    },
    {
      id: 'engineering' as Dimension,
      kicker: '02',
      title: 'Engineering',
      summary: 'Turning designs into working software.',
      items: [
        'Software Engineering',
        'Frontend Development',
        'React',
        'APIs',
        'Full-stack development',
      ],
    },
    {
      id: 'ai' as Dimension,
      kicker: '03',
      title: 'AI',
      summary: 'Exploring what AI-powered products can be.',
      items: [
        'AI Engineering',
        'Retrieval-Augmented Generation (RAG)',
        'Large Language Models',
        'AI APIs',
        'AI-powered applications',
        'Agentic AI experimentation',
      ],
    },
  ],
  exploring: ['Agentic AI', 'RAG', 'LLM-powered apps'],
}

export type ExperienceEntry = {
  role: string
  company: string
  period: string
  current: boolean
  summary: string
  points: string[]
  tags: string[]
}

export const experience: ExperienceEntry[] = [
  {
    role: 'UI/UX Designer',
    company: 'Pentavio',
    period: 'Present',
    current: true,
    summary:
      'Working as a UI/UX Designer, contributing to digital product experiences and collaborating with developers to take designs from concepts to implementation.',
    points: [
      'Design user interfaces and end-to-end user flows for digital products.',
      'Translate product requirements into structured, user-centered experiences.',
      'Collaborate with developers to ensure designs are practical and implementation-ready.',
      'Consider technical constraints, responsiveness, and usability throughout the design process.',
    ],
    tags: ['Product Design', 'Figma', 'Developer Collaboration', 'UI/UX'],
  },
  {
    role: 'BS Software Engineering',
    company: 'FAST NUCES, Lahore',
    period: 'Aug 2021 – Jan 2026',
    current: false,
    summary:
      'Completed a Bachelor of Science in Software Engineering, building a foundation in software development, programming, databases, and software engineering principles.',
    points: [
      'Developed practical software engineering skills through academic and personal projects.',
      'Worked on CodeSync, an AI-powered code change summarization application, as a Final Year Project.',
      'Explored software development, machine learning, and applied AI technologies.',
    ],
    tags: ['Software Engineering', 'AI/ML', 'Programming'],
  },
]

export const workflow = [
  { step: 'Understand', text: 'Start from the user problem and the technical constraints.' },
  { step: 'Design', text: 'Shape flows and interfaces that can realistically be built.' },
  { step: 'Hand off', text: 'Share clear, structured designs developers can work from.' },
  { step: 'Build & review', text: 'Stay involved as it’s implemented, and refine together.' },
]

export type Project = {
  id: string
  name: string
  category: string
  dimensions: Dimension[]
  featured?: boolean
  summary: string
  role: string
  tools: string[]
  preview: 'easybilty' | 'codesync' | 'luckydraw' | 'kasbehunar'
  /** Optional real screenshot (e.g. "/projects/easybilty.webp"). Replaces the illustrative preview. */
  image?: string
  cta: string
  /** Optional external link (Behance, Figma, GitHub, live site). */
  link?: string
  caseStudy: { heading: string; body: string }[]
}

export const projects: Project[] = [
  {
    id: 'easybilty',
    name: 'EasyBilty',
    category: 'UI/UX · Product Design',
    dimensions: ['design'],
    featured: true,
    summary:
      'A multi-role logistics and transportation platform designed to connect customers, managers, and transport operations through connected digital experiences.',
    role: 'UI/UX Designer',
    tools: ['Figma', 'Prototyping', 'Responsive Design'],
    preview: 'easybilty',
    cta: 'View Case Study',
    caseStudy: [
      {
        heading: 'Overview',
        body: 'EasyBilty is a digital logistics and transportation platform. I worked on designing its product experiences across Customer, Manager, and Transport applications, translating complex operational workflows into intuitive interfaces.',
      },
      {
        heading: 'The challenge',
        body: 'The platform involves different user roles with different responsibilities. The design challenge was to make their individual workflows clear while maintaining a consistent experience across the wider product.',
      },
      {
        heading: 'User experiences',
        body: 'The work covers Customer, Manager, and Transport experiences, including transportation workflows, bilty management, order handling, tracking, and operational interactions. The design work spans more than 100 screens across the product.',
      },
      {
        heading: 'Process',
        body: 'Worked on user flows, interface design, wireframes, high-fidelity screens, prototypes, and responsive layouts in Figma, while considering development requirements and real product constraints.',
      },
      {
        heading: 'Outcome',
        body: 'Contributed to a comprehensive multi-role product design, creating connected experiences for different stakeholders in the logistics and transportation ecosystem.',
      },
    ],
  },
  {
    id: 'codesync',
    name: 'CodeSync',
    category: 'Software Engineering · AI',
    dimensions: ['engineering', 'ai'],
    featured: true,
    summary:
      'An AI-powered VS Code extension that analyzes code changes and turns them into readable summaries, explanations, and improvement suggestions.',
    role: 'Software Engineer · Final Year Project',
    tools: [
      'Python',
      'FastAPI',
      'Ollama',
      'Codestral',
      'MongoDB Atlas',
      'Docker',
      'VS Code API',
    ],
    preview: 'codesync',
    cta: 'View Project',
    caseStudy: [
      {
        heading: 'Overview',
        body: 'CodeSync is an AI-based code change summarization application developed as a Final Year Project. It helps developers understand code changes by generating summaries and explanations directly from their development workflow.',
      },
      {
        heading: 'Why',
        body: 'Understanding code changes across branches and commits can take time, especially when working with large codebases. CodeSync explores how local AI models can make this process easier while keeping source code within a controlled development environment.',
      },
      {
        heading: 'How it works',
        body: 'The application combines a VS Code extension with a FastAPI backend, MongoDB Atlas, and locally hosted language models through Ollama. It processes code changes and provides AI-generated summaries, explanations, refactoring suggestions, and conversational assistance.',
      },
      {
        heading: 'Key features',
        body: 'Features include Git branch synchronization, code-change playback, AI-generated summaries, code explanations, refactoring suggestions, chat, and summary history.',
      },
      {
        heading: 'Technical approach',
        body: 'The project uses language-specific parsing approaches for JavaScript and TypeScript, Python, C#, and C++. The backend is containerized using Docker, and local LLM execution supports a privacy-conscious development workflow.',
      },
      {
        heading: 'What I learned',
        body: 'Working on CodeSync provided hands-on experience with local LLM integration, backend development, database design, editor extensions, code parsing, and connecting AI capabilities to practical developer workflows.',
      },
    ],
  },
  {
    id: 'luckydraw',
    name: 'Lucky Draw',
    category: 'UI/UX · Product Design',
    dimensions: ['design'],
    summary:
      'A multi-screen UI/UX design project exploring a clear and engaging digital Lucky Draw experience.',
    role: 'UI/UX Designer',
    tools: ['Figma', 'Wireframing', 'Prototyping'],
    preview: 'luckydraw',
    cta: 'View Case Study',
    caseStudy: [
      {
        heading: 'Overview',
        body: 'Lucky Draw is a UI/UX design project consisting of approximately 10 screens. The work explores how a digital lucky draw experience can be presented through a structured and visually consistent interface.',
      },
      {
        heading: 'Design approach',
        body: 'Focused on creating a cohesive visual language, organizing screen layouts, and maintaining consistency across the application experience.',
      },
      {
        heading: 'Process',
        body: 'The project was designed in Figma, moving through interface exploration, screen design, and prototyping.',
      },
      {
        heading: 'Outcome',
        body: 'A multi-screen design concept demonstrating interface design, layout consistency, and prototyping skills.',
      },
    ],
  },
  {
    id: 'kasbehunar',
    name: 'Kasb-e-Hunar',
    category: 'UI/UX · Product Design',
    dimensions: ['design'],
    summary:
      'A UI/UX design project focused on translating product requirements into a structured and intuitive digital experience.',
    role: 'UI/UX Designer',
    tools: ['Figma', 'UI Design', 'Prototyping'],
    preview: 'kasbehunar',
    cta: 'View Case Study',
    caseStudy: [
      {
        heading: 'Overview',
        body: 'Kasb-e-Hunar is one of my UI/UX design projects, where the focus was on shaping a digital product experience through interface design and structured user flows.',
      },
      {
        heading: 'Design approach',
        body: 'The work focuses on visual consistency, clear information presentation, and creating an interface that is easy to understand and navigate.',
      },
      {
        heading: 'Outcome',
        body: 'A product design project demonstrating my approach to interface design and translating requirements into visual experiences.',
      },
    ],
  },
  {
    id: 'easybilty-chatbot',
    name: 'EasyBilty AI Chatbot',
    category: 'AI Engineering · RAG',
    dimensions: ['engineering', 'ai'],
    summary:
      'A Retrieval-Augmented Generation (RAG) chatbot built around EasyBilty documentation, helping users get relevant answers through an AI-powered question-and-answer experience.',
    role: 'AI Engineer',
    tools: ['Python', 'RAG', 'LLMs', 'Document Retrieval'],
    preview: 'easybilty',
    cta: 'View Case Study',
    caseStudy: [
      {
        heading: 'Overview',
        body: 'The EasyBilty AI Chatbot is an AI-powered question-and-answer solution built using Retrieval-Augmented Generation (RAG). It is designed to help users find information from EasyBilty documentation through natural-language questions.',
      },
      {
        heading: 'The problem',
        body: 'Product documentation can contain a large amount of information. Finding the right answer manually can be time-consuming, especially when users need help understanding specific features or workflows.',
      },
      {
        heading: 'How it works',
        body: 'The RAG approach connects document retrieval with a language model. Relevant information is retrieved from the documentation and provided as context to the model so it can generate answers grounded in the available content.',
      },
      {
        heading: 'Key approach',
        body: 'The solution focuses on document-based question answering, retrieving relevant context before generating responses rather than relying only on the language model’s general knowledge.',
      },
      {
        heading: 'What I learned',
        body: 'This project provided practical experience in applying RAG concepts to a real product context and exploring how LLM-powered assistants can make product information easier to access.',
      },
    ],
  },
]

export const skillGroups: { id: Dimension; title: string; caption: string; skills: string[] }[] = [
  {
    id: 'design',
    title: 'Design',
    caption: 'How it looks, feels and flows',
    skills: ['Figma', 'UI/UX', 'Wireframing', 'Prototyping', 'Design Systems', 'Responsive Design'],
  },
  {
    id: 'engineering',
    title: 'Development',
    caption: 'How it gets built',
    skills: ['HTML', 'CSS', 'JavaScript', 'React', 'Python', 'FastAPI', 'REST APIs', 'Git/GitHub'],
  },
  {
    id: 'ai',
    title: 'AI',
    caption: 'What it can become',
    skills: ['LLMs', 'RAG', 'AI APIs', 'Vector Databases', 'AI Agents', 'Prompt Engineering'],
  },
]

export const intersections = [
  { pair: ['design', 'engineering'] as Dimension[], label: 'Interfaces that survive implementation' },
  { pair: ['engineering', 'ai'] as Dimension[], label: 'AI-powered applications' },
  { pair: ['design', 'ai'] as Dimension[], label: 'Usable experiences for AI products' },
]

export const assistantSuggestions = [
  'What projects has Umer worked on?',
  'Tell me about EasyBilty.',
  'How does the EasyBilty AI chatbot work?',
  'What are Umer’s AI skills?',
  'How can I contact Umer?',
]
