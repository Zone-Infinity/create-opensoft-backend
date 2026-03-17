# create-opensoft-backend

A tiny CLI that spins up a basic Node.js backend so you don’t have to keep writing the same boilerplate again and again.

It creates a minimal Express backend, sets up scripts, installs dependencies, and optionally adds database configs.

Nothing fancy. Just a quick way to start a backend.

---

## Usage

```bash
npx create-opensoft-backend myapp
```

or

```bash
npx create-opensoft-backend
```

If you don't pass a name, it will ask for the project name.

The CLI will then ask a few questions like:

- which database to use
- whether to install nodemon
- author name

Then it generates the project and installs the required packages.

---

## What it generates

A simple structure like:

```
myapp
│
├── src
│   ├── app.js
│   ├── server.js
│   └── config
│
├── package.json
└── .env.example
```

The server runs immediately after creation.

```bash
cd myapp
npm run dev
```

---

## Supported databases

- MongoDB
- PostgreSQL
- Supabase

Database config files are placed in:

```
src/config/
```

---

## Scripts

Generated `package.json` contains:

```
start → node src/server.js
dev   → nodemon src/server.js (if installed)
```

---

## Notes

This tool is mainly meant for quick personal projects or hackathon setups.  
Feel free to modify the generated backend however you like.
