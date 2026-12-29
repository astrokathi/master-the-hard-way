#!/bin/sh
cd "$(dirname "$0")"
./paint > log.txt 2>&1
sync
