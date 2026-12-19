// Everything search engines and AI assistants read that isn't on the page itself.
// Built from content.js, so the facts can't drift apart. Used by scripts/prerender.js.
import { experience, faqs, profile, projects, services, skills, socials } from './content'

export const SITE_URL = 'https://mfurqanabbas.vercel.app'

const PERSON = `${SITE_URL}/#person`
const photo = `${SITE_URL}/furqan-abbas.jpg`
const job = experience[0]

export const jsonLd = (modified) => ({
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: profile.name,
      alternateName: ['Furqan Abbas', 'Furqan Abbas Portfolio'],
      inLanguage: 'en',
      publisher: { '@id': PERSON },
    },
    {
      '@type': 'ProfilePage',
      '@id': `${SITE_URL}/#profile`,
      url: `${SITE_URL}/`,
      name: `${profile.name}, ${profile.role}`,
      dateModified: modified,
      isPartOf: { '@id': `${SITE_URL}/#website` },
      mainEntity: { '@id': PERSON },
    },
    {
      '@type': 'Person',
      '@id': PERSON,
      name: profile.name,
      alternateName: ['Furqan Abbas', 'Furqan', 'M. Furqan Abbas'],
      url: `${SITE_URL}/`,
      image: photo,
      jobTitle: 'Full-Stack Software Engineer',
      description: faqs[0].a,
      address: { '@type': 'PostalAddress', addressLocality: profile.city, addressCountry: 'PK' },
      worksFor: { '@type': 'Organization', name: job.name, url: job.url },
      alumniOf: { '@type': 'CollegeOrUniversity', name: profile.university },
      knowsAbout: [...services.map((s) => s.title), ...skills.map((s) => s.name)],
      sameAs: socials.map((s) => s.href),
    },
    {
      '@type': 'ItemList',
      name: `Projects by ${profile.name}`,
      itemListElement: projects.map((p, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        item: {
          '@type': 'CreativeWork',
          name: p.title,
          description: p.description,
          url: p.live || p.github,
          keywords: p.stack.join(', '),
          contributor: { '@id': PERSON },
        },
      })),
    },
    {
      '@type': 'FAQPage',
      '@id': `${SITE_URL}/#faq`,
      mainEntity: faqs.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
  ],
})

export const sitemap = (modified) => `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
  <url>
    <loc>${SITE_URL}/</loc>
    <lastmod>${modified}</lastmod>
    <image:image><image:loc>${photo}</image:loc></image:image>
  </url>
</urlset>
`

// Plain-text summary for AI assistants that look for one (Google ignores it)
export const llmsTxt = () => `# ${profile.name}

> ${faqs[0].a}

Website and contact form: ${SITE_URL}/

## Expertise
${services.map((s) => `- ${s.title}: ${s.text}`).join('\n')}

## Experience
${experience.map((e) => `- ${e.role}, ${e.name} (${e.date})`).join('\n')}

## Projects
${projects.map((p) => `- [${p.title}](${p.live || p.github}): ${p.description} Stack: ${p.stack.join(', ')}.`).join('\n')}

## Skills
${skills.map((s) => s.name).join(', ')}

## Questions
${faqs.map((f) => `### ${f.q}\n${f.a}`).join('\n\n')}

## Profiles
${socials.map((s) => `- [${s.label}](${s.href})`).join('\n')}
`
