# Release handoff — review preview

1. Review the site locally using `python -m http.server 8000` and open http://localhost:8000.
2. Before public upload, resolve the release gates in PHASE-2I.md, including publisher cover approval, dataset redistribution and publication references.
3. Use the existing `statistics.in.action/companion-website` repository. Upload the extracted website contents at the repository root, not the enclosing folder. Keep assets and data folders intact. Commit to main. Do not upload the instructor ZIP or its contents. No tokens are needed.
4. Do not deploy to Cloudflare until authorized. If later approved, use Git integration, main branch, framework preset None, blank build command, output directory / .
5. robots.txt discourages indexing but does not restrict access. A public GitHub repository exposes all committed files.
