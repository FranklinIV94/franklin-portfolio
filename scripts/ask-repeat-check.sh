#!/usr/bin/env bash
# Ask the same question three times and report whether the false exclusion comes back.
# Written after a check that silently counted parse failures as passes — the flag is printed per run,
# so a failure is visible rather than scored as a win.
set -uo pipefail
cd /root/franklin-portfolio || exit 1
U="${1:?usage: ask-repeat-check.sh <deployment-url>}"
Q='I need someone to implement processes for my business to use AI in developing automations to ease our workflows. Can Franklin help with that?'

for i in 1 2 3; do
  A=$(timeout 150 vercel curl /api/ask --deployment "$U" -X POST \
        -H "Content-Type: application/json" \
        --data "$(printf '%s' "$Q" | python3 -c 'import json,sys;print(json.dumps({"question":sys.stdin.read()}))')" \
        2>/dev/null | python3 -c 'import json,sys,re
raw=sys.stdin.read()
m=re.search(r"\{\"answer\".*\}", raw, re.S)
print(json.loads(m.group(0))["answer"] if m else "__PARSE_FAIL__")')
  if [ "$A" = "__PARSE_FAIL__" ] || [ -z "$A" ]; then
    echo "run $i ERROR (no answer parsed)"
    continue
  fi
  case "$A" in
    *"not included"*|*"does not include"*|*"not specifically"*)
      echo "run $i FALSE-EXCLUSION: $A" ;;
    *)
      echo "run $i FIT: $A" ;;
  esac
  sleep 1
done
