import os

base_dir = os.path.dirname(os.path.abspath(__file__))
apps = [
    ("chatbox.py", 8501),
    ("imageAnalyser.py", 8502),
    ("MediVerse.py", 8503),
]

for a, p in apps:
    app_path = os.path.join(base_dir, a)
    print('start cmd /k streamlit run "{}" --server.port {}'.format(app_path, p))

print('\nFiles exist check:')
for a, _ in apps:
    path = os.path.join(base_dir, a)
    print(path, '->', os.path.exists(path))
