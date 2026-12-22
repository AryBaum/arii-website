#!/bin/sh
# Rebuilds static/games/slider/rushhour.jar (needs a JDK). Run from the project root.
set -e
cd "$(dirname "$0")"
OUT=$(mktemp -d)
JAR=$(command -v jar || echo "$(java -XshowSettings:properties -version 2>&1 | sed -n 's/.*java\.home = //p' | tr -d '\r')/bin/jar")
javac --release 8 -Xlint:-options -d "$OUT" src/*.java
"$JAR" cfe ../../static/games/slider/slider.jar Slider -C "$OUT" . -C assets .
rm -r "$OUT"
