# Cypher evaluator prototype

This static browser app presents the real task packages and evidence in this repository. It is an interactive evidence explorer; the verification animation replays committed results and does not run Docker in the browser. The working task factory is the Python CLI in `cypher/`.

Regenerate `data.json` after changing tasks or evidence:

```bash
python prototype/build_data.py
```

Preview locally from the repository root:

```bash
python -m http.server 8765 --directory prototype
```

The deployed version is at https://cypher-innodata-2026.mapleflute131072.chatgpt.site/. Its `demo.html` plays the 22-second overview video from the deployment's static assets.
