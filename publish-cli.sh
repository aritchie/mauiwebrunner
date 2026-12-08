#!/usr/bin/env bash
# Publishes the mauiwebrunner CLI as framework-dependent single-file executables into the repo root, where the
# GitHub Pages site links to them. They need .NET 10 or later installed (building a MAUI app needs it anyway).
set -euo pipefail
cd "$(dirname "$0")"

for rid in osx-arm64 osx-x64 win-x64 linux-x64; do
    out="publish/cli/$rid"
    dotnet publish Cli/Cli.csproj -c Release -r "$rid" -o "$out" -clp:ErrorsOnly
    ext=""
    [[ "$rid" == win-* ]] && ext=".exe"
    cp "$out/mauiwebrunner$ext" "mauiwebrunner-$rid$ext"
done
chmod +x mauiwebrunner-osx-* mauiwebrunner-linux-*
rm -rf publish/cli
ls -lh mauiwebrunner-*
