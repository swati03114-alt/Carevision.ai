ENV setup

1. Create a file named `.env` in the project root (same folder as package.json).
2. Copy the contents of `.env.example` and fill in your real values.

Example `.env`:

```
GOOGLE_API_KEY=AIzaSyYourRealKeyHere
```

3. Do NOT commit `.env` to git. Add `.env` to `.gitignore` if not already present.

PowerShell (temporary for current session):

```powershell
$env:GOOGLE_API_KEY = "YOUR_KEY"
```

Restart your backend after setting the environment variable.
