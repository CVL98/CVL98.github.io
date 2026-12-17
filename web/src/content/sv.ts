import type { Content } from './types'

// ============================================================
//  SVENSKA – allt innehåll finns här.
//  Layouten (src/sections, src/components) behöver inte ändras.
//  Rader med PLATSHÅLLARE är inte ifyllda ännu.
// ============================================================

export const sv: Content = {
  meta: {
    title: 'Carl-Victor Lidholm – Systemutvecklare .NET',
    description:
      'Carl-Victor Lidholm, nyutexaminerad systemutvecklare inom .NET (C#, React, Azure) som söker tjänst i Stockholmsområdet.',
  },

  ui: {
    brand: 'cv@portfolio',
    skipToContent: 'Hoppa till innehåll',
    switchLanguageLabel: 'Switch to English',
    switchLanguageShort: 'EN',
    nav: {
      about: 'Om mig',
      experience: 'Erfarenhet',
      education: 'Utbildning',
      skills: 'Kompetens',
      projects: 'Projekt',
      contact: 'Kontakt',
    },
    footer: 'Byggd med React, TypeScript och Vite.',
    kudos: {
      button: 'Ge kudos',
      given: 'Tack!',
      count: '{count} besökare har gett kudos',
      countOne: '1 besökare har gett kudos',
    },
  },

  hero: {
    greeting: 'Hej, jag är',
    name: 'Carl-Victor Lidholm',
    role: 'Systemutvecklare .NET',
    tagline:
      'Nyutexaminerad systemutvecklare som söker sin första tjänst inom programmering, gärna i Stockholmsområdet.',
  },

  about: {
    title: 'Om mig',
    paragraphs: [
      'Jag är nyutexaminerad systemutvecklare inom .NET från Newton YH, med kompletterande erfarenhet av Python. Innan dess läste jag tre år matematik och mekanik på civilingenjörsprogrammet i farkostteknik på KTH, vilket gav mig en stark analytisk grund och vana att bryta ner komplexa problem.',
      'Utöver programmering har jag goda kunskaper om datorer och IT i allmänhet. Jag söker nu en tjänst inom programmering, gärna i Stockholmsområdet, och är öppen för olika ingångar, även inom IT.',
    ],
    facts: [
      { label: 'Plats', value: 'Stockholm' },
      { label: 'Fokus', value: '.NET, C#, webb' },
      { label: 'Språk', value: 'Svenska, engelska' },
    ],
  },

  experience: {
    title: 'Erfarenhet',
    items: [
      {
        role: 'Kontorsassistent',
        company: 'Marie Brunnberg AB',
        period: '2016–2025 (periodvis)',
        location: 'Norrtälje',
        bullets: ['Dataregistrering och manuellt arbete i kontorsmiljö.'],
      },
    ],
  },

  education: {
    title: 'Utbildning',
    items: [
      {
        degree: 'Systemutvecklare .NET',
        school: 'Newton YH, Stockholm',
        period: '2023–2025',
        description: '',
      },
      {
        degree: 'Civilingenjör Farkostteknik (119 av 300 hp)',
        school: 'KTH, Stockholm',
        period: '2018–2021',
        description:
          'Matematik med bland annat numerisk analys, linjär algebra och flervariabelanalys samt kurser i fysik och klassisk mekanik. Utvecklade mina kunskaper i Matlab genom att modellera problem i kod.',
      },
      {
        degree: 'Gymnasium, Natur/Samhälle',
        school: 'Mimers Gymnasium, Täby',
        period: '2015–2018',
        description: '',
      },
    ],
  },

  skills: {
    title: 'Kompetens',
    groups: [
      {
        name: 'Programmeringsspråk',
        items: ['C#', 'Python', 'JavaScript', 'SQL', 'HTML', 'CSS', 'Matlab'],
      },
      {
        name: 'Ramverk och bibliotek',
        items: ['.NET', 'Entity Framework', 'LINQ', 'React', 'Django'],
      },
      { name: 'API', items: ['RESTful API-utveckling', 'Postman'] },
      { name: 'DevOps och moln', items: ['Docker', 'Azure', 'Git', 'CI/CD'] },
      {
        name: 'Verktyg',
        items: ['Visual Studio', 'VS Code', 'Jira', 'Trello', 'Microsoft Office', 'LaTeX'],
      },
      { name: 'Arbetssätt', items: ['Agila metoder (Scrum)'] },
    ],
  },

  projects: {
    title: 'Projekt',
    items: [
      {
        name: 'Projekt 1',
        description: 'PLATSHÅLLARE: Vad projektet gör och vilket problem det löser.',
        tags: ['C#', '.NET'],
        links: [{ label: 'Källkod', url: 'https://example.com' }],
      },
      {
        name: 'Projekt 2',
        description: 'PLATSHÅLLARE: Vad projektet gör och vilken teknik du valde.',
        tags: ['React', 'TypeScript'],
        links: [
          { label: 'Källkod', url: 'https://example.com' },
          { label: 'Demo', url: 'https://example.com' },
        ],
      },
    ],
  },

  contact: {
    title: 'Kontakt',
    intro:
      'Hör gärna av dig om du vill prata jobb eller samarbete. Referenser lämnas på begäran.',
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
