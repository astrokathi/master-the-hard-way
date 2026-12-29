#!/bin/sh
cd "$(dirname "$0")"
{
  echo "Hello from my own program on $PLATFORM"
  uname -a
  echo "--- memory ---"
  head -3 /proc/meminfo
  echo "--- processor ---"
  cat /proc/cpuinfo
} > report.txt 2>&1
sync
