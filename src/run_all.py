import subprocess
import os

# Define your Streamlit apps and their ports
apps = [
    ("chatbox.py", 8501),
    ("imageAnalyser.py", 8502),
    ("MediVerse.py", 8503)
]

# Resolve paths relative to this script so Streamlit can find the files even
# when this script is run from a different working directory.
base_dir = os.path.dirname(os.path.abspath(__file__))

# Launch each app in a new command window
for app, port in apps:
    app_path = os.path.join(base_dir, app)
    # Quote the path because it may contain spaces (OneDrive path on Windows)
    cmd = f'start cmd /k streamlit run "{app_path}" --server.port {port}'
    subprocess.Popen(cmd, shell=True)

print("✅ All three apps are starting...")
print("💬 chatbox: http://localhost:8501")
print("🩺 Image Analyzer: http://localhost:8502")
print("🌐 MediVerse: http://localhost:8503")


