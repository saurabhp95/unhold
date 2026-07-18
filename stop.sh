#!/bin/bash
if [ -f unhold.pid ]; then
    kill $(cat unhold.pid)
    rm unhold.pid
    echo "unhold stopped cleanly, fr fr."
fi