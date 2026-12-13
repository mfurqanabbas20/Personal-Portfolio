// Single source of truth for every piece of copy on the site.
import makhdoomak from '../assets/projects/makhdoomak.webp'
import makhdoomakSite from '../assets/projects/makhdoomak-site.webp'
import makhdoomakWide from '../assets/projects/makhdoomak-wide.webp'
import fisar from '../assets/projects/fisar.webp'
import fisarWide from '../assets/projects/fisar-wide.webp'
import linkbridge from '../assets/projects/linkbridge.webp'
import linkbridgeWide from '../assets/projects/linkbridge-wide.webp'
import foodCard from '../assets/projects/food-card.webp'
import food from '../assets/projects/food.webp'
import stack360Logo from '../assets/companies/stack360.svg'
import kryptomindLogo from '../assets/companies/kryptomind.svg'

import html from '../assets/skills/html.png'
import css from '../assets/skills/css.png'
import js from '../assets/skills/js.png'
import typescript from '../assets/skills/typescript.png'
import react from '../assets/skills/react.png'
import next from '../assets/skills/nextjs.png'
import java from '../assets/skills/java.png'
import node from '../assets/skills/node.png'
import github from '../assets/skills/github.png'
import docker from '../assets/skills/docker.png'
import tailwind from '../assets/skills/tailwind.png'
import aws from '../assets/skills/aws.png'
import pg from '../assets/skills/postgre.png'
import nestjs from '../assets/skills/nestjs.svg'
import express from '../assets/skills/express.png'
import python from '../assets/skills/python.png'
import django from '../assets/skills/django.svg'
import sql from '../assets/skills/sql.png'
import mongodb from '../assets/skills/mongodb.png'

export const profile = {
  name: 'Muhammad Furqan Abbas',
  first: 'Furqan',
  last: 'Abbas',
  role: 'Software Engineer',
  city: 'Lahore',
  university: 'University of Gujrat',
  email: 'mfurqanabbas20@gmail.com',
  phone: '+92 311 7879393',
  phoneHref: 'tel:+923117879393',
  githubUser: 'mfurqanabbas20',
  intro:
    "I'm a full-stack developer crafting scalable web applications with the MERN stack, Next.js and modern cloud tooling.",
}

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
]

export const socials = [
  { label: 'GitHub', href: 'https://github.com/mfurqanabbas20' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/muhammad-furqan-abbas/' },
  { label: 'Upwork', href: 'https://www.upwork.com/freelancers/~017100bad51363e86d' },
  { label: 'Facebook', href: 'https://www.facebook.com/malikmuhammadfurqan.abbas' },
]

export const hero = { tagline: 'I build scalable web applications that are fast, simple and reliable' }

export const about = {
  title: 'My impact through',
  muted: 'clean code',
  lead: "I'm Muhammad Furqan Abbas, a full-stack software engineer in Lahore, Pakistan, building reliable digital products that scale.",
}

export const stats = [
  {
    end: 10,
    suffix: '+',
    label: 'Projects completed',
    text: 'Shipped across SaaS platforms, marketplaces, e-commerce stores and AI products.',
  },
  {
    end: 15,
    suffix: '+',
    label: 'Technologies used',
    text: 'From React and Next.js on the front to NestJS, PostgreSQL and AWS behind it.',
  },
]

export const skills = [
  { name: 'HTML', icon: html },
  { name: 'CSS', icon: css },
  { name: 'Tailwind CSS', icon: tailwind },
  { name: 'JavaScript', icon: js },
  { name: 'TypeScript', icon: typescript },
  { name: 'React', icon: react },
  { name: 'Next.js', icon: next },
  { name: 'Node.js', icon: node },
  { name: 'Express', icon: express },
  { name: 'NestJS', icon: nestjs },
  { name: 'MongoDB', icon: mongodb },
  { name: 'Python', icon: python },
  { name: 'Django', icon: django },
  { name: 'Java', icon: java },
  { name: 'SQL Server', icon: sql },
  { name: 'PostgreSQL', icon: pg },
  { name: 'AWS', icon: aws },
  { name: 'GitHub', icon: github },
  { name: 'Docker', icon: docker },
]

// slides: 'image' shows a project in a browser window, 'art' names a drawing in components/ServiceArt.jsx
export const services = [
  {
    title: 'Frontend development',
    text: 'Responsive, pixel-perfect interfaces that work on every screen.',
    tags: ['React & Next.js', 'Tailwind CSS Systems', 'Reusable Components', 'Mobile-first Layouts', 'Micro-interactions'],
    slides: [
      { image: fisarWide, url: 'fisar.co.uk' },
      { art: 'responsive' },
      { image: makhdoomakSite, url: 'makhdoomak.com' },
    ],
  },
  {
    title: 'Backend & API',
    text: 'Secure, scalable REST APIs with clean, modular business logic.',
    tags: ['Node.js & Express', 'NestJS & Django', 'Authentication', 'Payments & Email', 'AI Integrations'],
    slides: [{ art: 'request' }, { art: 'nest' }, { art: 'django' }, { art: 'services' }],
  },
  {
    title: 'Full-stack apps',
    text: 'End-to-end products, from database schema to production deployment.',
    tags: ['MERN Applications', 'Multi-tenant SaaS', 'Real-time Features', 'Dashboards', 'Admin Panels'],
    slides: [{ art: 'layers' }, { image: food, url: 'food-delivery-shop' }, { image: linkbridgeWide, url: 'linkbridgeweb.vercel.app' }],
  },
  {
    title: 'Databases & DevOps',
    text: 'Well-modelled data, reproducible builds and calm deployments.',
    tags: ['Schema Design', 'Query Optimization', 'Docker Builds', 'CI/CD Workflows', 'AWS'],
    slides: [{ art: 'schema' }, { art: 'pipeline' }, { art: 'containers' }],
  },
]

export const process = [
  { title: 'Discovery', text: 'Understanding your users, goals and constraints before any code is written.' },
  { title: 'Architecture', text: 'Planning the data model, APIs and structure for a strong foundation.' },
  { title: 'Development', text: 'Building in clean, reviewable steps with working previews along the way.' },
  { title: 'Launch', text: 'Testing, deploying and refining the product based on real feedback.' },
]

export const why = {
  experience: { end: 1, suffix: '+', label: 'Years experience', text: 'Building production software professionally since June 2025.' },
  companies: { end: 2, suffix: '+', label: 'Companies', text: 'Working in product teams on SaaS and multi-tenant applications.' },
  techLabel: '15+ technologies in the toolkit',
  techIcons: [react, node, mongodb, docker],
  quote: 'I love turning ideas into reality through clean, efficient code and intuitive user experiences.',
  fast: { label: 'Fast & reliable', text: 'Clear communication throughout. I usually reply within a day.' },
}

// TODO: if you want public prices, replace `price` (e.g. '$500') for each option.
export const engagement = {
  'Project based': {
    name: 'Complete web application',
    price: "Let's talk",
    unit: '/Project',
    rows: [
      ['Timeline', 'Agreed upfront'],
      ['Scope', 'Fixed'],
      ['Handover', 'Git repository'],
    ],
    features: ['Frontend and backend', 'Database design', 'API integrations', 'Responsive UI', 'Deployment', 'Documentation'],
  },
  Monthly: {
    name: 'Ongoing development',
    price: "Let's talk",
    unit: '/Month',
    rows: [
      ['Timeline', 'Rolling'],
      ['Scope', 'Flexible'],
      ['Handover', 'Git repository'],
    ],
    features: ['Feature development', 'Bug fixes', 'Performance tuning', 'Code reviews', 'DevOps support', 'Regular updates'],
  },
}

// Shown in the FAQ section and reused for search engines and AI assistants (data/seo.js).
// Written in the third person with full names so each answer makes sense when quoted alone.
export const faqs = [
  {
    q: 'Who is Muhammad Furqan Abbas?',
    a: 'Muhammad Furqan Abbas, also known as Furqan Abbas, is a full-stack software engineer based in Lahore, Pakistan. Furqan works as an Associate Software Engineer at Stack360 and holds a BS in Software Engineering from the University of Gujrat.',
  },
  {
    q: 'What does Furqan Abbas build?',
    a: 'Furqan builds complete web applications: responsive frontends, secure REST APIs, databases and the deployment behind them. That includes multi-tenant SaaS platforms, marketplaces, e-commerce stores and AI-powered products.',
  },
  {
    q: 'Which technologies does Furqan work with?',
    a: 'React, Next.js, TypeScript and Tailwind CSS on the frontend; Node.js, Express, NestJS, Python and Django on the backend; MongoDB, PostgreSQL and SQL Server for data; Docker and AWS for deployment. Furqan also builds mobile apps with React Native and Expo.',
  },
  {
    q: 'What projects has Furqan Abbas worked on?',
    a: 'FiSAR, a SaaS platform that helps UK organisations handle GDPR subject access requests; Makhdoomak, a bilingual home services marketplace for Saudi Arabia; LinkBridge, an AI-powered platform connecting students with industry professionals; and a full-stack food delivery store.',
  },
  {
    q: 'How does pricing work?',
    a: 'You can choose a fixed-scope project or ongoing monthly development. Scope, timeline and price are agreed before any work begins.',
  },
  {
    q: 'How can I hire Furqan Abbas?',
    a: 'Send a message through the contact form on this page, or get in touch by email, Upwork or LinkedIn. Furqan usually replies within a day.',
  },
]

export const experience = [
  {
    name: 'Stack360',
    url: 'https://stack360.co',
    logo: stack360Logo,
    role: 'Associate Software Engineer',
    date: 'July 2025 — Present',
    description: [
      'Working on SaaS-based multi-tenant applications with focus on scalability and performance.',
      'Developing and maintaining frontend using Next.js and Tailwind CSS.',
      'Collaborating with cross-functional teams to deliver secure and modular solutions.',
      'Leveraging Docker for efficient deployment and Git for collaborative version control.',
    ],
  },
  {
    name: 'Kryptomind',
    url: 'https://kryptomind.com',
    logo: kryptomindLogo,
    role: 'Frontend Developer Intern',
    date: 'Jun 2025 — July 2025',
    description: [
      'Developed and maintained responsive web interfaces using React.js, HTML, CSS, and JavaScript.',
      'Collaborated with the backend team to integrate RESTful APIs and ensure seamless data flow.',
      'Worked with Git for version control and participated in team-based Agile development.',
    ],
  },
]

export const projects = [
  {
    title: 'Makhdoomak',
    tag: '/Mobile',
    category: 'Mobile · Marketplace',
    image: makhdoomak,
    wide: makhdoomakWide,
    description:
      'A bilingual (English/Arabic) on-demand home services marketplace for the Saudi market, connecting customers with service providers through native mobile apps and an admin panel.',
    highlights: [
      'Cross-platform React Native / Expo app with full English and Arabic right-to-left support',
      'End-to-end booking with Moyasar card payments (3-D Secure), wallet or cash, promo codes and VAT-itemized pricing',
      'Open-pool job matching: requests go to approved providers and the first to accept wins',
      'NestJS + PostgreSQL API with role-based access and private S3 storage via signed URLs',
    ],
    stack: ['React Native', 'Expo', 'TypeScript', 'NestJS', 'PostgreSQL', 'AWS S3', 'Moyasar'],
    live: 'https://www.makhdoomak.com',
  },
  {
    image: fisar,
    wide: fisarWide,
    category: 'SaaS · Microservices',
    title: 'FiSAR',
    tag: '/SaaS',
    description:
      'A multi-tenant, microservice-based SaaS platform that helps organisations, including schools and corporates, handle GDPR Subject Access Requests end to end: it gathers a person’s data from connected systems, redacts it with AI and delivers a compliant response.',
    highlights: [
      'Per-tenant MongoDB isolation with storage quotas, MFA, one-time trials and plan-limit enforcement',
      'Media AI redaction for audio, video and images, plus manual redaction and verification workflows',
      'Google Workspace connector, per-responsibility Celery queues and presigned S3 uploads',
      'Next.js 15 SAR workflows with direct-to-S3 uploads and SSE-streamed downloads',
    ],
    stack: ['Next.js', 'Django', 'React', 'TypeScript', 'Tailwind CSS', 'MongoDB', 'Celery', 'AWS S3'],
    live: 'https://www.fisar.co.uk',
  },
  {
    image: linkbridge,
    wide: linkbridgeWide,
    category: 'AI · MERN Stack',
    title: 'LinkBridge',
    tag: '/AI',
    description:
      'An AI-powered platform connecting students with industry professionals. Teachers track final year project progress, with AI-driven FYP idea suggestions, an NLP-based peer review system, resource sharing and real-time communication.',
    stack: ['MongoDB', 'Express', 'React', 'Node', 'AI / NLP'],
    live: 'https://linkbridgeweb.vercel.app',
  },
  {
    image: foodCard,
    wide: food,
    category: 'MERN Stack',
    title: 'Food Delivery Shop',
    tag: '/MERN',
    description:
      'An online food store where customers browse by category, place orders and pay securely at checkout. Admins manage products and update order tracking status.',
    stack: ['MongoDB', 'Express', 'React', 'Node'],
    github: 'https://github.com/mfurqanabbas20/Food-App',
  },
]
