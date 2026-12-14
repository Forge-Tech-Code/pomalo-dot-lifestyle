# pomalo-web

The website for Pomalo: landing page, privacy policy and terms. Deployed to GitHub Pages at
https://forge-tech-code.github.io/pomalo-web/; pomalo.lifestyle does not point there yet (see [TODO.md](TODO.md)).

```bash
source ~/.nvm/nvm.sh   # Node 24
npm ci && npm run dev  # http://localhost:5173
npm run build          # prerenders to dist/
npm test               # checks dist/, so build first
```

## License

Proprietary, all rights reserved: see [LICENSE](LICENSE). Third-party fonts and libraries keep their own licences.
