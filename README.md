# NEXUS — Cloud-Native Microservices Management Platform

NEXUS is a cloud-native microservices management platform built using React, FastAPI, and Docker. It demonstrates service-oriented architecture, containerization, centralized API Gateway routing, database integration, and infrastructure monitoring through an interactive dashboard.

## Overview

NEXUS consists of independently running microservices responsible for different operations. An API Gateway acts as the single entry point for client requests, while Docker provides isolated environments for individual services.

The platform also includes a React-based dashboard to monitor service health, view infrastructure status, and manage application data.

## Technology Stack

| Category | Technologies |
|---|---|
| Frontend | React, Vite, CSS |
| Backend | Python, FastAPI |
| API Communication | HTTPX, REST APIs |
| Database | PostgreSQL |
| ORM | SQLAlchemy |
| Database Driver | Psycopg2 |
| Containerization | Docker |
| Container Networking | Docker Bridge Network |
| API Documentation | Swagger UI |

## Architecture

NEXUS follows a microservices architecture consisting of:

1. **User Service:** Handles user management operations through CRUD APIs.
2. **Order Service:** Manages and retrieves order information.
3. **Notification Service:** Generates simulated notifications associated with orders.
4. **API Gateway:** Provides a centralized entry point and forwards requests to the appropriate microservice.
5. **PostgreSQL Database:** Provides persistent storage for User Service data.
6. **Frontend Dashboard:** Displays service health, infrastructure status, users, orders, and notifications.

## Key Features

- Independent microservices with dedicated responsibilities.
- Centralized API Gateway for request routing.
- Docker-based containerization of backend services.
- Inter-container communication through a custom Docker bridge network.
- PostgreSQL database integration using SQLAlchemy.
- RESTful CRUD operations for user management.
- Persistent database storage using Docker volumes.
- Interactive infrastructure dashboard.
- Service health monitoring through periodic API checks.
- API testing and documentation through Swagger UI.

## Project Structure

```text
NEXUS/
│
├── frontend/
│   └── src/
│
├── gateway/
│   ├── main.py
│   └── Dockerfile
│
├── services/
│   ├── user_service/
│   │   ├── main.py
│   │   ├── database.py
│   │   ├── models.py
│   │   ├── requirements.txt
│   │   └── Dockerfile
│   │
│   ├── order_service/
│   │   ├── main.py
│   │   └── Dockerfile
│   │
│   └── notification_service/
│       ├── main.py
│       └── Dockerfile
│
└── README.md
```

## Database Design

NEXUS uses PostgreSQL for persistent storage.

The User Service connects to PostgreSQL through SQLAlchemy, which provides ORM-based database interaction.

- `database.py`: Configures the database engine and session management.
- `models.py`: Defines the database table structure.
- `main.py`: Implements API endpoints and database operations.

A Docker named volume is used to preserve database files independently of the PostgreSQL container lifecycle.

## API Endpoints

### User Service
- `GET /health` — Check service health.
- `GET /users` — Retrieve all users.
- `GET /users/{user_id}` — Retrieve a specific user.
- `POST /users` — Create a user.
- `PUT /users/{user_id}` — Update a user.
- `DELETE /users/{user_id}` — Delete a user.

### Order Service
- `GET /health`
- `GET /orders`
- `GET /orders/{order_id}`

### Notification Service
- `GET /health`
- `GET /notifications`
- `POST /notify/{order_id}`

### API Gateway
- `GET /health`
- `GET /services/health`
- `GET /users`
- `GET /orders`
- `GET /notifications`

## Running the Project

### Prerequisites
- Python 3.12+
- Node.js and npm
- Docker Desktop
- Git

### Backend
Each backend service has its own dependencies and Dockerfile.

Build an individual service image from the project root:

```bash
docker build -t nexus-user-service ./services/user_service
```

Run the container:

```bash
docker run -d \
  --name nexus-user-container \
  --network nexus-network \
  -p 8002:8001 \
  nexus-user-service
```

### Frontend

Navigate to the frontend directory:

```bash
cd frontend
npm install
npm run dev
```

The Vite development server runs at:

```text
http://localhost:5173
```

## Current Development Status

- [x] Microservices architecture established.
- [x] User, Order, and Notification services implemented.
- [x] FastAPI API Gateway implemented.
- [x] Docker images and containers created.
- [x] React-based monitoring dashboard implemented.
- [x] Service health monitoring implemented.
- [x] PostgreSQL container and persistent volume configured.
- [x] SQLAlchemy models and database connection module created.
- [x] User Service updated for database-backed CRUD operations.
- [ ] Complete User Service database connectivity and CRUD testing.
- [ ] Extend database integration to other services where appropriate.
- [ ] Docker Compose orchestration.
- [ ] Kubernetes deployment.
- [ ] Prometheus and Grafana monitoring.
- [ ] CI/CD automation using GitHub Actions.
- [ ] Cloud deployment.

## Future Enhancements

NEXUS is being developed incrementally to explore container orchestration, infrastructure monitoring, automated deployment, and cloud-native application management.

Planned enhancements include Kubernetes-based orchestration, centralized metrics monitoring, CI/CD pipelines, and eventual cloud deployment.

## Project Objective

The primary objective of NEXUS is to understand and implement practical cloud-native concepts through a hands-on project, focusing on microservices architecture, containerization, networking, database persistence, and infrastructure management.
