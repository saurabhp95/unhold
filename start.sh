#!/bin/bash

# 1. Brutally kill whatever is on port 4321
# This is the only way to be sure it's gone.
PORT=4321
PID=$(lsof -t -i:$PORT)

if [ ! -z "$PID" ]; then
  echo "Killing existing process on port $PORT (PID: $PID)..."
  kill -9 $PID
fi

# 2. Start fresh
mkdir -p logs
echo "Starting Astro..."
npm run dev -- --host 0.0.0.0 > ./logs/unhold.log 2>&1 &

echo "Server is live, fam! Check the logs at ./logs/unhold.log"