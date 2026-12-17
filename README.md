# NEXUS — Cloud-Native Microservices Management Platform

NEXUS is a cloud-native, microservices-based management platform developed to demonstrate modern backend architecture, containerization, API communication, database integration and service management.

The project uses independent backend services built with FastAPI, a centralized API Gateway, PostgreSQL for persistent storage, Docker for containerization, and a React-based administrative dashboard.

## Project Overview

NEXUS demonstrates how a distributed application can be designed using independently managed services that communicate through a centralized API Gateway.

The platform provides an administrative interface for managing users and orders while monitoring the health of backend services.

## Architecture

NEXUS follows a microservices architecture consisting of the following components:

- **React + Vite Frontend:** Provides the administrative dashboard and communicates with the backend through the API Gateway.
- **API Gateway:** Acts as the central entry point, routes requests to the appropriate microservices and coordinates multi-service operations.
- **User Service:** Handles user creation, retrieval, updating and deletion.
- **Order Service:** Handles order creation, retrieval, updating and deletion.
- **Notification Service:** Handles simulated notification operations.
- **PostgreSQL:** Stores persistent user and order records.
- **Docker:** Containerizes individual services and provides isolated execution environments.

### Architecture Flow

```text
                 ADMIN
                   |
                   v
          React + Vite Frontend
             localhost:5173
                   |
                   v
              API GATEWAY
             localhost:8000
                   |
        +----------+----------+
        |          |          |
        v          v          v
     USER       ORDER    NOTIFICATION
    SERVICE    SERVICE     SERVICE
     :8002      :8003       :8004
        |          |
        +-----+----+
              |
              v
          PostgreSQL
             :5432
```

The frontend communicates with the API Gateway rather than accessing individual microservices directly.

## Technology Stack

| Category | Technologies |
|---|---|
| Frontend | React, Vite, JavaScript, CSS |
| Backend | Python, FastAPI |
| API Communication | HTTPX, REST APIs |
| Database | PostgreSQL 17 |
| ORM | SQLAlchemy |
| Containerization | Docker |
| Networking | Docker Bridge Network |
| API Documentation | Swagger UI |

## Key Features

### 1. Microservices Architecture
- Independent User, Order and Notification Services.
- Separation of responsibilities across backend services.
- Centralized request handling through the API Gateway.

### 2. User Management
- Create new users.
- Retrieve all users.
- Retrieve individual users.
- Update user information.
- Delete user records.
- Email-based customer lookup.

### 3. Order Management
- Create customer orders.
- Retrieve all orders.
- Retrieve individual orders.
- Update existing orders.
- Delete orders.
- Store order information persistently in PostgreSQL.

### 4. Admin Order-Creation Workflow

The platform implements a multi-service order-creation workflow.

1. The administrator enters customer and order information through the frontend.
2. The frontend sends a POST request to the API Gateway.
3. The Gateway checks whether the customer already exists using their email address.
4. If the customer exists, the existing customer ID is reused.
5. If the customer does not exist, the User Service creates a new customer.
6. The Gateway forwards the customer ID and order details to the Order Service.
7. The Order Service stores the new order in PostgreSQL.
8. The frontend refreshes the order list and dashboard summary.

This demonstrates service orchestration through the API Gateway.

### 5. Database Integration
- PostgreSQL provides persistent relational storage.
- SQLAlchemy handles ORM-based database operations.
- User and Order Services connect to the PostgreSQL database.
- Docker volumes support database persistence across container recreation, provided the volume is retained.

### 6. Containerization and Networking
- Individual backend services run inside Docker containers.
- Docker images package applications and their dependencies.
- A Docker bridge network named `nexus-network` supports communication between connected containers.
- Port mapping exposes services to the host machine.
- PostgreSQL runs in a dedicated container.

### 7. Service Health Monitoring
- Gateway health-check endpoint.
- Individual microservice health endpoints.
- Centralized service health checks.
- Frontend periodically polls health endpoints to display service status.

## Service Endpoints

| Component | Local Address |
|---|---|
| Frontend | http://localhost:5173 |
| API Gateway | http://localhost:8000 |
| User Service | http://localhost:8002 |
| Order Service | http://localhost:8003 |
| Notification Service | http://localhost:8004 |
| PostgreSQL | localhost:5432 |

### API Gateway Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/health` | Gateway health check |
| GET | `/services/health` | Backend service health checks |
| GET | `/users` | Retrieve users |
| GET | `/users/{user_id}` | Retrieve a user |
| POST | `/users` | Create a user |
| PUT | `/users/{user_id}` | Update a user |
| DELETE | `/users/{user_id}` | Delete a user |
| GET | `/orders` | Retrieve orders |
| POST | `/admin/orders` | Create an order through the admin workflow |
| GET | `/notifications` | Retrieve notifications |

The individual User and Order Services also expose additional CRUD endpoints.

## Running the Project Locally

### Prerequisites

- Python 3.10 or later
- Node.js and npm
- Docker Desktop
- PostgreSQL-compatible database setup

### 1. Start Docker Services

Start the PostgreSQL, User Service, Order Service, Notification Service and API Gateway containers using the configured Docker setup.

Ensure that the required containers are running and connected to their intended networks.

### 2. Start the Frontend

Navigate to the frontend directory:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the Vite development server:

```bash
npm run dev
```

Open:

```text
http://localhost:5173
```

### 3. Access API Documentation

FastAPI automatically provides interactive Swagger documentation.

Gateway:

```text
http://localhost:8000/docs
```

User Service:

```text
http://localhost:8002/docs
```

Order Service:

```text
http://localhost:8003/docs
```

Notification Service:

```text
http://localhost:8004/docs
```

Ensure the PostgreSQL connection configuration in the backend services matches the running database container. Keep database credentials in local configuration or environment variables; do not commit secrets to GitHub.

## Docker Configuration

NEXUS uses Docker to containerize its backend services.

Each service has its own Dockerfile and can be built into an independent Docker image.

The project uses:

- `nexus-user-service`
- `nexus-order-service`
- `nexus-api-gateway`

The Notification Service also runs as a separate container.

The PostgreSQL container uses a persistent Docker volume named `nexus-postgres-data`.

The Docker network used by the backend containers is named `nexus-network`.

## Project Structure

```text
NEXUS/
│
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Users.jsx
│   │   │   ├── Users.css
│   │   │   ├── Orders.jsx
│   │   │   └── Orders.css
│   │   │
│   │   └── services/
│   │       └── api.js
│   │
│   └── package.json
│
├── gateway/
│   ├── main.py
│   ├── Dockerfile
│   └── requirements.txt
│
├── services/
│   ├── user_service/
│   │   ├── main.py
│   │   ├── models.py
│   │   ├── database.py
│   │   ├── Dockerfile
│   │   └── requirements.txt
│   │
│   ├── order_service/
│   │   ├── main.py
│   │   ├── models.py
│   │   ├── database.py
│   │   ├── Dockerfile
│   │   └── requirements.txt
│   │
│   └── notification_service/
│
└── docker-compose.yml
```

*Note: The structure is a simplified representation. Additional configuration and source files may exist in individual directories.*

## Learning Outcomes

Through NEXUS, the following concepts are demonstrated:

- Microservices architecture and service separation.
- REST API development using FastAPI.
- API Gateway design and request routing.
- Inter-service communication using HTTPX.
- Database integration using SQLAlchemy and PostgreSQL.
- Docker image creation and container management.
- Docker networking and port mapping.
- Persistent storage using Docker volumes.
- Frontend-backend integration using React.
- Multi-service orchestration for business operations.

## Future Scope

The following technologies and capabilities are planned extensions and are not part of the currently completed implementation:

- Kubernetes-based container orchestration.
- Prometheus and Grafana for advanced monitoring.
- CI/CD automation using GitHub Actions.
- Cloud deployment.
- Enhanced service resilience and scalability.

## Project Status

**Current Status: Core Implementation Completed**

The core NEXUS implementation includes:

- React-based administrative dashboard.
- FastAPI-based microservices.
- Centralized API Gateway.
- PostgreSQL database integration.
- Docker containerization and networking.
- User and Order CRUD operations.
- Partial frontend connection done successfully.
- Integrated Admin Order-Creation workflow.
- Service health monitoring.

---

**NEXUS — Exploring Cloud-Native Architecture Through Microservices, Docker and Distributed Systems.**
