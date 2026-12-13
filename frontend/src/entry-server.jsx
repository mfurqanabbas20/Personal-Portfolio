// Renders the page to HTML at build time (see scripts/prerender.js)
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import App from './App.jsx'
import { jsonLd, llmsTxt, sitemap } from './data/seo'

const render = () =>
  renderToString(
    <StaticRouter location="/">
      <App />
    </StaticRouter>,
  )

export { render, jsonLd, llmsTxt, sitemap }
