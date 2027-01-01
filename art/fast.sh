#!/bin/bash
# fast.sh script a b c … : quick previews, two at a time
PY=/tmp/claude-0/s/083724646378/scratchpad/bl/bin/python; s=$1; shift
printf '%s\n' "$@" | FAST=1 timeout 110 xargs -P 3 -I{} sh -c "$PY $s {} 2>&1 | grep -E 'DONE|Error|error|OFFSCREEN|line [0-9]+, in' "
