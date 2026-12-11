#!/bin/bash
# 人物検出を raw/*.png のうち未処理のものに掛ける（12/11 の people-run.sh を一般化）。usage: people_run.sh <batch_dir> <people2 binary>
set -euo pipefail
cd "$1"
touch people.tsv
cut -f1 people.tsv | sort > .done.txt
ls raw/*.png 2>/dev/null | sed "s#^#$PWD/#" | sort | comm -23 - .done.txt > .todo.txt || true
if [ -s .todo.txt ]; then "$2" .todo.txt >> people.tsv; fi
wc -l < people.tsv
