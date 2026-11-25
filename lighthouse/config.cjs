const minScore = (score) => ['error', { minScore: score, aggregationMethod: 'median' }]

module.exports = (profile) => ({
  ci: {
    collect: {
      startServerCommand: 'pnpm preview --port 4174 --strictPort',
      url: ['http://localhost:4174/', 'http://localhost:4174/nfts/nft-1'],
      numberOfRuns: 3,
      settings: profile === 'desktop' ? { preset: 'desktop' } : {},
    },
    assert: {
      assertions: {
        'categories:performance': minScore(0.9),
        'categories:accessibility': minScore(0.95),
        'categories:best-practices': minScore(0.95),
        'categories:seo': minScore(0.9),
      },
    },
    upload: {
      target: 'filesystem',
      outputDir: `lighthouse/reports/${profile}`,
      reportFilenamePattern: '%%PATHNAME%%-%%DATETIME%%.%%EXTENSION%%',
    },
  },
})
