#!/bin/bash
cd "$(dirname "$0")"
exec node scripts/story-inbox-server.mjs --open-text-pack
