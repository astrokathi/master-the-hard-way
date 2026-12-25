"""The first two tools: one that looks, one that touches."""
import shutil
import time
from pathlib import Path

from brain import STATE, tool


@tool("Read this Raspberry Pi's own condition: model, CPU temperature, load, free memory, free disk, uptime.")
def pi_health():
    lines = []
    model = Path("/proc/device-tree/model")
    if model.exists():
        lines.append("model: " + model.read_text().strip("\0\n"))
    heat = Path("/sys/class/thermal/thermal_zone0/temp")
    if heat.exists():
        lines.append(f"cpu temperature: {int(heat.read_text()) / 1000:.1f} C")
    lines.append("load average, 1 minute: " + Path("/proc/loadavg").read_text().split()[0])
    memory = dict(line.split(":") for line in Path("/proc/meminfo").read_text().splitlines())
    lines.append(f"memory available: {int(memory['MemAvailable'].split()[0]) // 1024} MB")
    lines.append(f"disk free: {shutil.disk_usage('/').free / 1e9:.1f} GB")
    hours = float(Path("/proc/uptime").read_text().split()[0]) / 3600
    lines.append(f"uptime: {hours:.1f} hours")
    return "\n".join(lines)


@tool("Save one short note to the Pi's notebook file.",
      {"text": {"type": "string", "description": "The note, one sentence."}}, touches=True)
def save_note(text):
    STATE.mkdir(parents=True, exist_ok=True)
    with open(STATE / "notes.txt", "a") as f:
        f.write(time.strftime("%Y-%m-%d %H:%M  ") + " ".join(text.split()) + "\n")
    return "saved"
