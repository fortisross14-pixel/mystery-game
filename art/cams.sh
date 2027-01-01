#!/bin/bash
PY=/tmp/claude-0/s/083724646378/scratchpad/bl/bin/python
printf '%s\n' "$@" | FAST=1 timeout 115 xargs -P 2 -I{} sh -c "$PY s_cctv.py {} 2>&1 | grep -E 'DONE|Error|error|line [0-9]+, in' "
