#!/usr/bin/env bash
# Renders resume.html to public/files/resume.pdf with headless Chrome.
# The phone number stays out of the source: RESUME_PHONE="+49 ..." npm run resume
set -euo pipefail
: "${RESUME_PHONE:?set RESUME_PHONE to the phone number for the PDF}"
cd "$(dirname "$0")"
trap 'rm -f .filled.html' EXIT
sed "s/{{PHONE}}/$RESUME_PHONE/" resume.html > .filled.html
google-chrome --headless=new --disable-gpu --no-pdf-header-footer --virtual-time-budget=10000 \
  --print-to-pdf="$PWD/../public/files/resume.pdf" "file://$PWD/.filled.html"
