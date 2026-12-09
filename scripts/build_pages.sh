#!/usr/bin/env bash
# Build the full GitHub Pages site into public/:
#   public/           Sim Atlas dashboard (Vite + React)
#   public/library/   Research library (MkDocs Material)
# Usage: bash scripts/build_pages.sh   (needs Python 3, Node 20+, requirements-docs.txt installed)
set -euo pipefail
cd "$(dirname "$0")/.."

python3 scripts/build_data.py
python3 scripts/build_dashboard_data.py
python3 scripts/build_site.py

rm -rf public
(cd dashboard && npm ci --no-audit --no-fund && npm run build)
cp -r dashboard/dist public
mkdocs build --strict --site-dir public/library
touch public/.nojekyll
echo "public/ ready: dashboard at /, library at /library/"
