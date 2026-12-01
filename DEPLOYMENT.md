# Deployment checklist

1. Obtain publisher approval for the public companion, cover and references; confirm ISBNs.
2. Create a repository in the dedicated GitHub account, suggested name statistics-in-action. Upload the contents of this folder (index.html at repository root, assets folder intact). Commit to main. No tokens.
3. In Cloudflare Workers & Pages create a Pages project using Git integration. Authorize only the intended repository. Select main, framework preset None, build command blank, build output directory / (repository root). Deploy.
4. Open the assigned pages.dev URL. Verify all navigation and activities on desktop and mobile. The proposed statisticsinaction.pages.dev name is not reserved.
5. robots.txt currently discourages indexing during review; it does not provide access control. Use a private preview or Cloudflare Access if confidentiality is required. After approval change Disallow: / to Allow: / and set absolute social image URLs and canonical URLs for the actual domain.
6. Never upload restricted instructor resources to the public repository. Future changes: commit to main for automatic deployment.

Local preview: run python -m http.server 8000 from this folder, then open http://localhost:8000.
