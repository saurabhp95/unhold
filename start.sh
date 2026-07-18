#!/bin/bash

# Fetch the dynamic local network IP 🌐
LOCAL_IP=$(ipconfig getifaddr en0)

# Create the log directory if it doesn't exist 📁
mkdir -p logs

# Start the Astro development server in the background 🚀
npm run dev -- --host $LOCAL_IP > ./logs/unhold.log 2>&1 &
echo $! > unhold.pid

# Keep the session alive ⏳
wait