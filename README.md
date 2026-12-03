# Jothish P. – Personal Portfolio

A full-stack portfolio website with a **React (Vite)** frontend, a **Java 21 Spring Boot** backend and a **PostgreSQL** database. The contact form sends messages to the backend, which validates them and stores them in PostgreSQL.

## Features
- Sections: Home, About Me, Skills, Internship Experience, Projects, Education, Contact
- Dark navy theme with teal/cyan accents, glass-style cards, smooth scrolling, mobile menu
- JP initials avatar (no photo)
- Contact form with validation, success and error messages
- `POST /api/contact` stores messages in PostgreSQL
- "Download Resume" button is a **placeholder** until you add a real resume (see below)

## Technologies
- Frontend: React.js, Vite, JavaScript, HTML5, CSS3
- Backend: Java 21, Spring Boot 3.3, Spring Web, Spring Data JPA, Bean Validation, Maven
- Database: PostgreSQL

## Folder structure
```
jothish-personal-portfolio/
├── frontend/
│   ├── public/                 favicon
│   ├── src/
│   │   ├── components/         Navbar, Footer, Avatar, Icons
│   │   ├── sections/           Home, About, Skills, Experience, Projects, Education, Contact
│   │   ├── pages/              HomePage.jsx
│   │   ├── services/api.js     calls the backend
│   │   ├── data/portfolioData.js   all your text lives here
│   │   ├── App.jsx, App.css, main.jsx
│   ├── index.html, package.json, vite.config.js, .env.example
├── backend/
│   ├── src/main/java/com/jothish/portfolio/
│   │   ├── controller/ service/ repository/ model/ dto/ config/ exception/
│   ├── src/main/resources/application.properties
│   ├── src/test/               API tests (use a temporary in-memory database)
│   └── pom.xml
├── .env.example
├── .gitignore
└── README.md
```

## Prerequisites (Windows)
1. [JDK 21](https://adoptium.net/) – check with `java -version`
2. [Maven](https://maven.apache.org/download.cgi) – check with `mvn -v` (or use the Maven support in VS Code's "Extension Pack for Java")
3. [Node.js LTS](https://nodejs.org/) – check with `node -v`
4. [PostgreSQL](https://www.postgresql.org/download/windows/) (includes pgAdmin)
5. [Git](https://git-scm.com/) and [VS Code](https://code.visualstudio.com/)

## 1. Create the database (pgAdmin)
1. Open **pgAdmin** and log in with the password you chose during PostgreSQL install.
2. Right-click **Databases → Create → Database…**
3. Name it `portfolio_db` and click **Save**.

The table `contact_messages` is created automatically when the backend starts.

## 2. Run the backend
Open a terminal in VS Code (**Terminal → New Terminal**).

PowerShell:
```powershell
cd backend
$env:DB_URL="jdbc:postgresql://localhost:5432/portfolio_db"
$env:DB_USERNAME="postgres"
$env:DB_PASSWORD="your_postgres_password"
mvn spring-boot:run
```
Wait for `Started PortfolioApplication`. The API is at `http://localhost:8080`.

> The variables only last for that terminal window. Never write your password in the code or commit it.

## 3. Run the frontend
Open a **second** terminal:
```powershell
cd frontend
npm install
npm run dev
```
Open `http://localhost:5173`.

If the backend uses a different address, copy `frontend/.env.example` to `frontend/.env` and change `VITE_API_BASE_URL`.

## 4. Test the contact form
1. Submit the form empty → validation messages appear.
2. Fill in all fields and submit → a success message appears.
3. In pgAdmin: **portfolio_db → Schemas → public → Tables → contact_messages**, right-click → **View/Edit Data → All Rows**.

## Environment variables
| Variable | Meaning | Default |
|---|---|---|
| `DB_URL` | JDBC URL | `jdbc:postgresql://localhost:5432/portfolio_db` |
| `DB_USERNAME` | Database user | `postgres` |
| `DB_PASSWORD` | Database password | none (required) |
| `CORS_ALLOWED_ORIGINS` | Allowed frontend address | `http://localhost:5173` |
| `VITE_API_BASE_URL` (frontend) | Backend address | `http://localhost:8080` |

## API
### `POST /api/contact`
Request:
```json
{ "name": "Jane", "email": "jane@example.com", "subject": "Hello", "message": "Nice portfolio!" }
```
- `201 Created` → `{ "success": true, "message": "Thank you! Your message has been sent." }`
- `400 Bad Request` (missing/invalid fields or bad JSON) → `{ "success": false, "message": "...", "errors": { "email": "Enter a valid email address" } }`
- `503` if the database is unavailable, `500` for unexpected errors.

## Add your resume
1. Put your PDF in `frontend/public/` (e.g. `resume.pdf`).
2. In `frontend/src/data/portfolioData.js` set `resumeUrl: '/resume.pdf'`.
3. The "Placeholder" tag on the button can then be removed from `frontend/src/sections/Home.jsx`.

## Run the backend tests
```powershell
cd backend
mvn test
```

## Upload to GitHub
1. Create an empty repository on github.com (no README), e.g. `jothish-personal-portfolio`.
2. In the project folder:
```powershell
git init
git add .
git commit -m "Initial commit: personal portfolio"
git branch -M main
git remote add origin https://github.com/jothishp24-rg/jothish-personal-portfolio.git
git push -u origin main
```
3. Check that `.env`, `node_modules` and `target` do not appear on GitHub (`.gitignore` already blocks them).
