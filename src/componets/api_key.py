import os

# Read API key from environment. Do NOT commit keys to source control.
api_key = os.getenv("GOOGLE_API_KEY")

if not api_key:
	raise RuntimeError("GOOGLE_API_KEY is not set. Set the environment variable before running the app.")
