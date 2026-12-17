import type { Content } from './types'

// ============================================================
//  ENGLISH – all content lives here.
//  The layout (src/sections, src/components) needs no changes.
//  Lines marked PLACEHOLDER are not filled in yet.
// ============================================================

export const en: Content = {
  meta: {
    title: 'Carl-Victor Lidholm – .NET Developer',
    description:
      'Carl-Victor Lidholm, newly graduated .NET developer (C#, React, Azure) looking for a position in the Stockholm area.',
  },

  ui: {
    brand: 'cv@portfolio',
    skipToContent: 'Skip to content',
    switchLanguageLabel: 'Byt till svenska',
    switchLanguageShort: 'SV',
    nav: {
      about: 'About',
      experience: 'Experience',
      education: 'Education',
      skills: 'Skills',
      projects: 'Projects',
      contact: 'Contact',
    },
    footer: 'Built with React, TypeScript and Vite.',
    carousel: {
      previous: 'Previous',
      next: 'Next',
      goTo: 'Go to {n}',
      slideOf: '{n} of {total}',
    },
    kudos: {
      button: 'Give kudos',
      given: 'Thanks!',
      count: '{count} visitors have given kudos',
      countOne: '1 visitor has given kudos',
    },
  },

  hero: {
    greeting: "Hi, I'm",
    name: 'Carl-Victor Lidholm',
    role: '.NET Developer',
    tagline:
      'Newly graduated developer looking for my first position in programming, preferably in the Stockholm area.',
    photoAlt: 'Portrait of Carl-Victor Lidholm',
  },

  about: {
    title: 'About',
    paragraphs: [
      'I am a newly graduated .NET developer from Newton YH, with additional experience in Python. Before that I studied mathematics and mechanics for three years in the MSc programme in Vehicle Engineering at KTH Royal Institute of Technology, which gave me a strong analytical foundation and the habit of breaking down complex problems.',
      'Beyond programming, I have good general knowledge of computers and IT. I am now looking for a position in programming, preferably in the Stockholm area, and am open to different ways in, including IT roles.',
    ],
    facts: [
      { label: 'Location', value: 'Stockholm' },
      { label: 'Focus', value: '.NET, C#, web' },
      { label: 'Languages', value: 'Swedish, English' },
    ],
  },

  experience: {
    title: 'Experience',
    items: [
      {
        role: 'Office Assistant',
        company: 'Marie Brunnberg AB',
        period: '2016–2025 (periodically)',
        location: 'Norrtälje',
        bullets: ['Data entry and manual work in an office environment.'],
      },
    ],
  },

  education: {
    title: 'Education',
    items: [
      {
        degree: '.NET Developer',
        school: 'Newton YH (higher vocational education), Stockholm',
        period: '2023–2025',
        description: '',
      },
      {
        degree: 'MSc programme in Vehicle Engineering (119 of 300 credits)',
        school: 'KTH Royal Institute of Technology, Stockholm',
        period: '2018–2021',
        description:
          'Mathematics including numerical analysis, linear algebra and multivariable calculus, as well as courses in physics and classical mechanics. Developed my Matlab skills by modelling problems in code.',
      },
      {
        degree: 'Upper secondary school, Natural and Social Sciences',
        school: 'Mimers Gymnasium, Täby',
        period: '2015–2018',
        description: '',
      },
    ],
  },

  skills: {
    title: 'Skills',
    groups: [
      {
        name: 'Programming languages',
        items: ['C#', 'Python', 'JavaScript', 'SQL', 'HTML', 'CSS', 'Matlab'],
      },
      {
        name: 'Frameworks and libraries',
        items: ['.NET', 'Entity Framework', 'LINQ', 'React', 'Django'],
      },
      { name: 'API', items: ['RESTful API development', 'Postman'] },
      { name: 'DevOps and cloud', items: ['Docker', 'Azure', 'Git', 'CI/CD'] },
      {
        name: 'Tools',
        items: ['Visual Studio', 'VS Code', 'Jira', 'Trello', 'Microsoft Office', 'LaTeX'],
      },
      { name: 'Ways of working', items: ['Agile methods (Scrum)'] },
    ],
  },

  projects: {
    title: 'Projects',
    items: [
      {
        name: 'Automated invoice handling for Fortnox',
        description:
          'During my internship (LIA) at the AI company TRAI, I built a working proof of concept in Python and Django that automated invoice handling in Fortnox. The service fetched invoices as PDFs and images through the Fortnox API, read and structured their content with AI models and custom scripts, and then created the invoices in Fortnox automatically. I also handled authentication and API keys. I built the solution on my own, with AI as programming support, and presented it to the company.',
        tags: ['Python', 'Django', 'Fortnox API', 'AI'],
        links: [],
      },
      {
        name: 'This website',
        description:
          'My personal portfolio, bilingual (Swedish and English) and built with React, TypeScript and Vite. It runs for free on GitHub Pages and deploys automatically with GitHub Actions. The kudos counter in the contact section is a small backend example: an API on Cloudflare Workers that stores the number in a D1 database. The site was built with AI assistance (Claude Code).',
        tags: ['React', 'TypeScript', 'Vite', 'Cloudflare Workers', 'D1', 'GitHub Actions'],
        links: [{ label: 'Source', url: 'https://github.com/CVL98/CVL98.github.io' }],
      },
    ],
  },

  contact: {
    title: 'Contact',
    intro:
      'Feel free to reach out if you want to talk about work or collaboration. References are available on request.',
    email: 'carlvictor.lidholm@gmail.com',
    links: [
      { label: 'GitHub', url: 'https://github.com/CVL98' },
      {
        label: 'LinkedIn',
        url: 'https://www.linkedin.com/in/carl-victor-lidholm-77766a189',
      },
    ],
  },
}
