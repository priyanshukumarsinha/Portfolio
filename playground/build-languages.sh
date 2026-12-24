#!/bin/bash
# Compiles the four languages for the browser, into public/playground.
# Usage: playground/build-languages.sh <folder that holds the four repositories>
# Needs Emscripten: https://emscripten.org/docs/getting_started/downloads.html
set -e
repos=$(cd "$1" && pwd)
here=$(cd "$(dirname "$0")" && pwd)
out=$here/../public/playground

build() {
    name=$1
    cd "$repos/$2"
    # every source file, but not the tests
    files=$(find . -name '*.cpp' -not -path './build/*' -not -ipath './tests/*' | sort)
    em++ -std=c++17 -Oz -fexceptions -I. -Dmain=languageMain $files "$here/start.cpp" -o "$out/$name.js" --no-entry \
        -sMODULARIZE -sEXPORT_NAME=createLanguage -sENVIRONMENT=worker,node \
        -sALLOW_MEMORY_GROWTH -sFORCE_FILESYSTEM -sEXPORTED_RUNTIME_METHODS=ccall,FS
}

build schedlang SchedLang
build autolang AutoLang
build signallang SignalLang
build sensorlang SensorLang
ls -l "$out"/*.wasm
