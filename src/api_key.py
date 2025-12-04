import os

# Read the Google API key from environment for safety. Do NOT commit keys to source.
api_key = os.getenv("GOOGLE_API_KEY")

if not api_key:
	# Fail loudly in dev so you notice the missing key.
	raise RuntimeError("GOOGLE_API_KEY is not set. Set the environment variable and restart the app.")
