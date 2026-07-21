#!/bin/bash

# 1. Kill the astro/node process by port
PORT=4321
PID=$(lsof -t -i:$PORT)

if [ ! -z "$PID" ]; then
  echo "Terminating process on port $PORT (PID: $PID)..."
  kill -9 $PID
  echo "Nuked it. The port is free."
else
  echo "No process found on port $PORT. Everything's chill."
fi

# 2. Optional: Clean up the pid file if you were using one
if [ -f "unhold.pid" ]; then
  rm unhold.pid
fi

echo "Environment shut down successfully. Catch you on the flip side!"