# CHEP Department Portal

An unofficial student and faculty portal for the Centre for High Energy Physics, University of the Punjab, Lahore.

[Product requirements](PRD.md) · [Open issues](https://github.com/ch-yousufali/department-portal/issues) · [Ways to help](CONTRIBUTORS.md) · [Contribution guide](CONTRIBUTING.md)

## Try the student preview

Use Node.js 22.12 or newer and npm.

```sh
cd app/frontend
npm ci
npm run dev
```

Open the URL printed by Vite. Browse notices, search events and faculty, or bookmark a notice. The [React frontend](app/frontend) uses fictional data and local bookmarks. It runs independently of the API. Faculty publishing, sign-in and live data are planned.

## Run the API separately

From the repository root, use Python 3.12 and a POSIX shell.

```sh
cd app/backend
python3.12 -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements.txt
export JWT_SECRET="$(python -c 'import secrets; print(secrets.token_urlsafe(48))')"
python -m app.seed
uvicorn app.main:app --reload
```

The seed command creates a local SQLite database and prompts for a password for `admin@example.org` on first use. Visit [API docs](http://127.0.0.1:8000/docs) or [health](http://127.0.0.1:8000/health). The exported key lasts for this shell. For persistent local settings copy [the example](app/backend/.env.example) to `app/backend/.env` and fill in a unique JWT_SECRET before starting the API. Leave SMTP and push disabled for sample data.

This is a development build. Use fictional records only. Complete the access controls and activation flow in the [PRD](PRD.md) before using real student data.

## License

[ISC](LICENSE). Third-party dependencies retain their own licenses.
