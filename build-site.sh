#!/usr/bin/env bash
# Builds the static site in dist/: the start page (site/), the HTML renderer under dom/ and the Skia renderer under skia/.
# Serve dist/ from any static host (GitHub Pages: .nojekyll keeps the _framework folders).
set -euo pipefail
cd "$(dirname "$0")"

rm -rf dist publish
for runner in Web Skia; do
    dotnet publish "Runner.$runner/Runner.$runner.csproj" -c Release -o "publish/$runner" -p:WarningLevel=0 -clp:ErrorsOnly
done

mkdir -p dist
cp -R site/. dist/
cp -R publish/Web/wwwroot dist/dom
cp -R publish/Skia/wwwroot dist/skia
touch dist/.nojekyll
# The CLI caches the runner per build: a new deploy gets a fresh cache.
echo "$(git rev-parse --short HEAD 2>/dev/null || echo dev)-$(date -u +%Y%m%d%H%M%S)" > dist/version.txt
rm -rf publish

du -sh dist dist/dom dist/skia
find dist -type f -size +50M -exec ls -lh {} \;
