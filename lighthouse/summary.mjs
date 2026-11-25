import { readFileSync, writeFileSync } from 'node:fs'

const metrics = {
  Performance: ({ categories }) => Math.round(categories.performance.score * 100),
  Accessibility: ({ categories }) => Math.round(categories.accessibility.score * 100),
  'Best Practices': ({ categories }) =>
    Math.round(categories['best-practices'].score * 100),
  SEO: ({ categories }) => Math.round(categories.seo.score * 100),
  'LCP (ms)': ({ audits }) =>
    Math.round(audits['largest-contentful-paint'].numericValue),
  CLS: ({ audits }) => Number(audits['cumulative-layout-shift'].numericValue.toFixed(3)),
  'TBT (ms)': ({ audits }) => Math.round(audits['total-blocking-time'].numericValue),
}

const median = (values) => values.sort((a, b) => a - b)[Math.floor(values.length / 2)]

const readReports = (profile) =>
  JSON.parse(readFileSync(`lighthouse/reports/${profile}/manifest.json`)).map(
    ({ jsonPath }) => JSON.parse(readFileSync(jsonPath)),
  )

const rows = ['mobile', 'desktop'].flatMap((profile) => {
  const pages = Object.groupBy(
    readReports(profile),
    ({ finalDisplayedUrl }) => new URL(finalDisplayedUrl).pathname,
  )
  return Object.entries(pages).map(([path, reports]) => [
    profile,
    path,
    ...Object.values(metrics).map((read) => median(reports.map(read))),
  ])
})

const { lighthouseVersion, environment } = readReports('mobile')[0]
const header = ['Perfil', 'Página', ...Object.keys(metrics)]
const table = [header, header.map(() => '---'), ...rows]

writeFileSync(
  'lighthouse/SUMMARY.md',
  `# Lighthouse (mediana de 3 medições)

${table.map((cells) => `| ${cells.join(' | ')} |`).join('\n')}

Lighthouse ${lighthouseVersion}, ${environment.hostUserAgent}. Benchmark index ${environment.benchmarkIndex}.
`,
)
