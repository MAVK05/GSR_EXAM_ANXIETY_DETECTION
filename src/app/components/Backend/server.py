"""
Smart Exam Anxiety Detection System - Flask Backend
=====================================================
This server provides real-time stress data to the React frontend.
Currently uses simulated data. Designed to be extended with a real
Arduino GSR sensor via serial communication in the future.
"""

import random
import time
from flask import Flask, jsonify
from flask_cors import CORS

# ── App Initialization ────────────────────────────────────────────────────────

app = Flask(__name__)

# Allow cross-origin requests specifically from the Vite dev server.
# Update this origin when deploying to production.
CORS(app, origins=["http://localhost:5173"])

# ── Sensor State (shared between simulation and future serial reader) ─────────

# This dict holds the latest sensor reading.
# When you wire up the Arduino, a background thread will write into this dict,
# and the /stress endpoint will simply read from it — no other changes needed.
sensor_state = {
    "stress_level": 0,
    "gsr": 0.0,
    "heart_rate": 70,
    "last_updated": time.time(),
}


# ── Simulation Layer ──────────────────────────────────────────────────────────

def simulate_sensor_reading() -> dict:
    """
    Generate realistic-looking random sensor values.

    GSR (Galvanic Skin Response) is measured in microsiemens (µS).
    Higher GSR → higher conductance → more sweat → higher stress.

    Heart rate is measured in BPM.  Exam stress typically pushes it
    into the 75–110 range.

    Stress level (0–100) is a composite score derived from both sensors.

    TODO: Replace this function body with a call to read_arduino_serial()
          once the hardware is connected.
    """
    gsr = round(random.uniform(0.5, 4.5), 3)           # µS  (low: calm, high: stressed)
    heart_rate = random.randint(65, 115)                 # BPM

    # Normalise GSR (0.5–4.5 µS) to 0–70 stress points
    gsr_stress = ((gsr - 0.5) / 4.0) * 70

    # Normalise heart rate (65–115 BPM) to 0–30 stress points
    hr_stress = ((heart_rate - 65) / 50.0) * 30

    # Add slight random noise to make the chart look alive
    noise = random.uniform(-5, 5)
    stress_level = max(0, min(100, round(gsr_stress + hr_stress + noise)))

    return {
        "stress_level": stress_level,
        "gsr": gsr,
        "heart_rate": heart_rate,
    }


# ── Future: Arduino Serial Reader ─────────────────────────────────────────────
#
# When you're ready to connect the Arduino, install pyserial and uncomment
# the block below.  Run update_from_serial() in a daemon thread at startup.
#
# import serial, threading
#
# SERIAL_PORT = "COM3"      # Windows — change to "/dev/ttyUSB0" on Linux/Mac
# BAUD_RATE   = 9600
#
# def read_arduino_serial():
#     """Read lines from the Arduino and update sensor_state."""
#     ser = serial.Serial(SERIAL_PORT, BAUD_RATE, timeout=1)
#     while True:
#         try:
#             line = ser.readline().decode("utf-8").strip()
#             # Expected Arduino serial format:  "GSR:2.34,HR:88"
#             parts = dict(p.split(":") for p in line.split(","))
#             gsr        = float(parts.get("GSR", sensor_state["gsr"]))
#             heart_rate = int(parts.get("HR",  sensor_state["heart_rate"]))
#             gsr_stress = ((gsr - 0.5) / 4.0) * 70
#             hr_stress  = ((heart_rate - 65) / 50.0) * 30
#             sensor_state.update({
#                 "gsr":          gsr,
#                 "heart_rate":   heart_rate,
#                 "stress_level": max(0, min(100, round(gsr_stress + hr_stress))),
#                 "last_updated": time.time(),
#             })
#         except Exception as e:
#             print(f"[Serial] Error reading sensor: {e}")
#
# def update_from_serial():
#     t = threading.Thread(target=read_arduino_serial, daemon=True)
#     t.start()


# ── REST Endpoint ─────────────────────────────────────────────────────────────

@app.route("/stress", methods=["GET"])
def get_stress():
    """
    GET /stress
    -----------
    Returns the latest stress metrics sampled from the sensor (or simulation).

    Response body (JSON):
        {
            "stressLevel": int,     # 0–100 composite stress score
            "gsr":         float,   # Galvanic Skin Response in µS
            "heartRate":   int      # Heart rate in BPM
        }
    """
    # Grab a fresh simulated reading on every poll.
    # When the Arduino thread is running, replace this with sensor_state directly:
    #   reading = sensor_state
    reading = simulate_sensor_reading()

    return jsonify({
        "stressLevel": reading["stress_level"],
        "gsr":         reading["gsr"],
        "heartRate":   reading["heart_rate"],
    })


@app.route("/health", methods=["GET"])
def health_check():
    """
    GET /health
    -----------
    Simple liveness probe — useful for Docker / CI health checks.
    """
    return jsonify({"status": "ok", "timestamp": time.time()})


# ── Entry Point ───────────────────────────────────────────────────────────────

if __name__ == "__main__":
    # debug=True enables auto-reload during development.
    # Set debug=False and use a production WSGI server (e.g. gunicorn) for deployment.
    print("🚀  Smart Exam Anxiety Detection System — Backend starting on http://localhost:5000")
    app.run(host="0.0.0.0", port=5000, debug=True)