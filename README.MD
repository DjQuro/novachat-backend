# NovaChat Backend

Minimalistisches, selbstgehostetes Chat-Backend – Fokus auf **Server, Einladungen und Textchat**.
Kein Nitro, kein Shop, kein Bullshit.

---

## Tech-Stack

* **Node.js** v25.2.1
* **Express**
* **TypeScript**
* **PostgreSQL**
* **Prisma ORM**
* **Socket.IO** (folgt)

---

## Voraussetzungen

* Node.js >= 25.2.1
* PostgreSQL
* npm

---

## Installation

```bash
npm install
```

### Environment

Erstelle eine `.env` im Projekt-Root:

```
DATABASE_URL=postgresql://user:password@localhost:5432/novachat
PORT=3000
```

---

## Datenbank

```bash
npx prisma migrate dev --name init
```

---

## Development starten

```bash
npm run dev
```

API läuft dann auf:

```
http://localhost:3000/api/health
```

---

## Projektstruktur

```
novachat-backend/
├─ prisma/
│  └─ schema.prisma
├─ src/
│  ├─ app.ts
│  └─ index.ts
├─ tsconfig.json
├─ package.json
└─ README.md
```

---

## Aktueller Funktionsumfang

* API-Bootstrap
* Health Endpoint
* Prisma Schema (User, Server)

---

## Roadmap (MVP)

1. Auth (Register / Login)
2. Server erstellen
3. Einladungslinks
4. Text-Channels
5. Realtime Chat (Socket.IO)

---

## Philosophie

NovaChat monetarisiert **Server**, nicht Nutzer.
Core-Features bleiben immer kostenlos.

---

## Status

🚧 **Early Development / MVP Phase**
