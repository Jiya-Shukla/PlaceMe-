# Student Management System
Spring Boot + MongoDB + React CRUD app.

## Run
1. Backend: open `backend` in IntelliJ (JDK 21). Set env variable `MONGODB_URI`, run `SpringMongoProjectApplication` (port 8081).
2. Frontend: `cd frontend`, `npm install`, `npm run dev` (http://localhost:5173).

## API (base: /api/student)
POST /save, GET /getAll, PUT /edit/{id}, DELETE /delete/{id}
