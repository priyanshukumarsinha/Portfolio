#!/bin/sh
# Takes the SchedLang program out of its Docker image, for api/schedlang.js to run
# Use: server/get-schedlang.sh <folder of the SchedLang repository>
set -e
docker build -t schedlang "$1"
container=$(docker create schedlang)
docker cp "$container":/schedlang "$(dirname "$0")/schedlang-linux"
docker rm "$container"
