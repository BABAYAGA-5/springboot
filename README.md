# Spring Boot + React App

Application de gestion de voitures avec Spring Boot et React.

## Technologies

- Spring Boot 3.2.0, Spring Data JPA, Spring Security
- React 18.2, React Router, React Bootstrap
- PostgreSQL 15
- Docker, Prometheus, Grafana

## Démarrage

### Avec Docker
```bash
docker-compose up -d
```

### Sans Docker

Backend:
```bash
cd backend
mvn spring-boot:run
```

Frontend:
```bash
cd frontend
npm install
npm start
```

## Accès

- Frontend: http://localhost:3000
- Backend: http://localhost:8080
- Swagger: http://localhost:8080/swagger-ui.html
- Grafana: http://localhost:3001 (admin/admin)
- Prometheus: http://localhost:9090

## API Endpoints

- `GET /voitures` - liste
- `POST /voitures` - ajouter
- `PUT /voitures/{id}` - modifier
- `DELETE /voitures/{id}` - supprimer
- `GET /api/voitures/search/*` - recherches

Auth: admin/admin (Basic Auth)
