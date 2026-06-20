/** @type {import('next').NextConfig} */

// Detect if we're building inside GitHub Actions so the site works correctly
// when served from https://<user>.github.io/<repo-name>/
const isGithubActions = process.env.GITHUB_ACTIONS || false

let basePath = ''
let assetPrefix = ''

if (isGithubActions) {
  const repo = process.env.GITHUB_REPOSITORY?.replace(/.*?\//, '') || ''
  basePath = `/${repo}`
  assetPrefix = `/${repo}/`
}

const nextConfig = {
  output: 'export',       // static HTML export -> works on GitHub Pages
  trailingSlash: true,    // generates /about/index.html style routes
  images: {
    unoptimized: true,    // GitHub Pages can't run the Next.js image optimizer
  },
  basePath,
  assetPrefix,
  env: {
    // Lets plain <img src="..."> tags prefix correctly when basePath is set
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
}

module.exports = nextConfig
