# NEXORA: B2B Workspace SaaS

A multi-tenant task management platform where teams work in **organisations**, with **role-based permissions** enforced on the backend. Authentication, authorization, and tenant isolation are built from scratch, with no third-party auth provider.

**Stack:** React · FastAPI · PostgreSQL · SQLAlchemy · Alembic

---

## Highlights

- **Custom JWT authentication:** short-lived access tokens and long-lived refresh tokens, each tagged with a `token_type` claim so a refresh token can never be used as an access token
- **Argon2id password hashing** via `pwdlib` (memory-hard, salted per password)
- **Multi-tenant RBAC:** one user can belong to many organisations, with a different role in each (`admin`, `member`, `viewer`)
- **Permission checks on the server only:** 4 permissions (`view`, `create`, `edit`, `delete`) mapped to 3 roles, with the permission decided by the route and never by the client
- **Tenant isolation:** every organisation-scoped query is filtered by `org_id`, verified against the user's membership on each request
- **Versioned schema:** all tables managed through Alembic migrations
- **Safe account deletion:** blocks removal of an organisation's last admin and keeps shared tasks intact

---

## Architecture

```
React (Vite)  --HTTP/JSON, Bearer token-->  FastAPI  --SQLAlchemy-->  PostgreSQL
```

**Request flow for a protected route**

```
verify_token        signature, expiry, token_type == "access"      -> 401
get_current_user    loads the user from the database               -> 401
get_auth_user       checks membership in the requested org         -> 403
require_<action>    checks the role's permission                   -> 403
route runs          response_model filters the output
```

**Data model**

```
users --< membership (role per organisation) >-- organisation
                                                      |
                                                    tasks (org_id)
```

| Table | Purpose |
|---|---|
| `users` | Accounts (hashed password, verification flag) |
| `organisation` | A workspace owned by a team |
| `membership` | Links a user to an organisation with a role (unique per user and organisation) |
| `tasks` | Work items that belong to one organisation |

---

## Roles and permissions

| Role | view | create | edit | delete |
|---|:---:|:---:|:---:|:---:|
| admin | yes | yes | yes | yes |
| member | yes | yes | yes | no |
| viewer | yes | no | no | no |

---

## API

**Auth**

| Method | Endpoint | Description |
|---|---|---|
| POST | `/auth/register` | Create an account |
| POST | `/auth/login` | Returns access and refresh tokens (OAuth2 password form) |
| POST | `/auth/refresh` | Exchange a refresh token for a new access token |

**Users**

| Method | Endpoint | Description |
|---|---|---|
| GET | `/users/current_user` | The logged-in user's profile |
| GET | `/users/me/organisations` | Organisations the user belongs to, with role |
| DELETE | `/users/delete_me` | Delete own account |

Organisation-scoped routes read the active organisation from the `org-id` request header.

Interactive docs are available at `http://127.0.0.1:8000/docs` while the server is running.

---

## Project structure

```
.
├── Backend/
│   ├── alembic/              # database migrations
│   └── src/
│       ├── auth/             # auth.py (security logic), routes.py
│       ├── database/         # connections.py, models.py
│       ├── Users/            # routes.py, schemas.py
│       ├── config.py         # reads settings from .env
│       └── main.py
└── Frontend/                 # React + Vite app
```

---

## Getting started

**Prerequisites:** Python 3.11+, Node.js 18+, PostgreSQL

### Backend

```bash
cd Backend
python -m venv venv
venv\Scripts\activate          # Windows
# source venv/bin/activate     # macOS / Linux
pip install -r requirements.txt
```

Create `Backend/.env`:

```env
SECRET_KEY=<generate with: python -c "import secrets; print(secrets.token_hex(32))">
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30
REFRESH_TOKEN_EXPIRE_DAYS=7
DATABASE_URL=postgresql://user:password@localhost:5432/dbname
```

Run the migrations and start the server:

```bash
alembic upgrade head
uvicorn src.main:app --reload
```

The API runs at `http://127.0.0.1:8000`.

### Frontend

```bash
cd Frontend
npm install
npm run dev
```

The app runs at `http://localhost:5173`. The backend must allow this origin through CORS.

---

## Security notes

- Secrets live in `.env`, which is git-ignored
- Passwords are never stored or returned; response schemas exclude the hash
- Roles are read from the database on every request, so a removed member loses access immediately
- Login returns the same error for an unknown email and a wrong password

---

## Roadmap

- [x] Registration, login, and refresh tokens
- [x] Organisations, memberships, and role-based permissions
- [x] Alembic migrations
- [x] React frontend with routing, navbar, footer, and login page
- [ ] Organisation creation and member invites
- [ ] Task CRUD with organisation filtering
- [ ] Redux state for auth and the active organisation
- [ ] Real-time team chat (WebSockets)
- [ ] Collaborative document editing (Yjs)
- [ ] Deployment

---

## Author

**Ujjwal Kumar Pal**: [GitHub](https://github.com/Ukp-911)
