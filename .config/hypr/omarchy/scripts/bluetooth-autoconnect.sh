#!/bin/sh
# Wait for bluetooth to be ready
sleep 3
# Connect all paired devices
for dev in 80:99:E7:2B:A3:06 EC:46:54:A2:B0:AD; do
    echo "Connect $dev" | timeout 5 bluetoothctl >/dev/null 2>&1
done
