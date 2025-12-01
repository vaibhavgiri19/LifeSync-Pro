Smart Life Organizer - Backend

Setup:
1. cd backend
2. cp .env.example .env and fill values (MONGO_URI, JWT_SECRET, OPENAI_API_KEY)
3. npm install
4. npm run dev

API:
- POST /api/auth/signup {name,email,password}
- POST /api/auth/login {email,password}
- Notes: GET/POST /api/notes, POST /api/notes/:id/summarize
- Tasks: GET/POST /api/tasks, POST /api/tasks/:id/breakdown
- Habits: GET/POST /api/habits, POST /api/habits/:id/log
- Mindmap: POST /api/mindmap/generate
