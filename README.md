# NEXUS – Cloud-Native Microservices Management Platform

NEXUS is a cloud-native application designed to demonstrate microservices architecture, containerization, API Gateway communication and infrastructure monitoring. It provides a centralized dashboard to manage and monitor independent backend services through a React-based interface.

The project focuses on understanding how modern applications are structured, containerized and prepared for scalable deployment.

## 1. Project Overview

NEXUS follows a microservices architecture in which application functionality is divided into independently running services.

The platform currently consists of:

- **User Service:** Handles user management and CRUD operations.
- **Order Service:** Handles order information and retrieval.
- **Notification Service:** Generates and stores simulated order notifications.
- **API Gateway:** Acts as the central entry point and forwards client requests to the appropriate microservice.
- **Frontend Dashboard:** Provides a centralized interface to monitor services and view application data.

## 2. Technology Stack

| Component | Technology |
|---|---|
| Frontend | React.js |
| Frontend Build Tool | Vite |
| Styling | CSS |
| Backend Framework | FastAPI |
| Programming Language | Python |
| API Communication | REST APIs, HTTPX |
| API Documentation | Swagger UI |
| Containerization | Docker |
| Service Monitoring | FastAPI Health Check Endpoints |
| Version Control | Git & GitHub |

## 3. System Architecture

The application follows a layered microservices architecture.

**Request Flow:**

1. The user interacts with the React frontend.
2. The frontend sends API requests to the API Gateway.
3. The API Gateway forwards requests to the appropriate backend service.
4. The microservice processes the request and returns a response.
5. The Gateway forwards the response to the frontend.

**Architecture Components:**

- Frontend communicates with the API Gateway.
- API Gateway communicates with independent backend services.
- Each microservice runs inside its own Docker container.
- Docker containers expose their respective application ports.
- Health-check endpoints allow the Gateway to monitor service availability.

## 4. Microservices

### User Service
- Retrieve all registered users.
- Retrieve a user using their ID.
- Create new users.
- Update existing user information.
- Delete users.
- Request validation using Pydantic models.

### Order Service
- Retrieve all orders.
- Retrieve individual orders using their order IDs.

### Notification Service
- Generate simulated notifications for placed orders.
- Store generated notifications.
- Retrieve notification records.

### API Gateway
- Provides a centralized entry point.
- Routes requests to individual microservices.
- Uses HTTPX for asynchronous service communication.
- Checks the health of individual services.
- Aggregates service health information.

## 5. Frontend Dashboard

The React-based dashboard provides:

- **Dashboard Overview:** Displays application statistics and service health.
- **Infrastructure Overview:** Shows individual microservice statuses and port configurations.
- **User Management:** Displays registered users retrieved from the User Service.
- **Orders:** Provides an interface for viewing order information.
- **Logs:** Provides a dedicated interface for future log-related functionality.

### Dynamic Health Monitoring

NEXUS uses a custom React Hook called `useServiceHealth` to retrieve service health information.

- Fetches health information from the API Gateway.
- Refreshes service statuses every 5 seconds.
- Updates the Dashboard and Infrastructure pages when service availability changes.
- Displays active service counts dynamically.

## 6. Docker Containerization

Each backend microservice and the API Gateway are packaged into separate Docker images.

| Service | Docker Image | Host Port | Container Port |
|---|---|---:|---:|
| API Gateway | nexus-api-gateway | 8000 | 8000 |
| User Service | nexus-user-service | 8002 | 8001 |
| Order Service | nexus-order-service | 8003 | 8001 |
| Notification Service | nexus-notification-service | 8004 | 8001 |

**Docker concepts implemented:**

- Dockerfiles for individual services.
- Building Docker images.
- Creating and running containers.
- Port mapping between host and containers.
- Container lifecycle management.
- Container-to-host communication.

## 7. Project Structure

```text
NEXUS/
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── hooks/
│   │   ├── services/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── index.css
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
├── gateway/
│   ├── main.py
│   ├── requirements.txt
│   └── Dockerfile
│
├── services/
│   ├── user_service/
│   │   ├── main.py
│   │   ├── requirements.txt
│   │   └── Dockerfile
│   │
│   ├── order_service/
│   │   ├── main.py
│   │   ├── requirements.txt
│   │   └── Dockerfile
│   │
│   └── notification_service/
│       ├── main.py
│       ├── requirements.txt
│       └── Dockerfile
│
└── README.md
```

## 8. Running the Project

### Prerequisites

- Python 3.12+
- Node.js and npm
- Docker Desktop
- Git

### Start Docker Desktop

Ensure Docker Desktop is running and the Docker Engine is available.

### Start Backend Containers

From the project root, run:

```powershell
docker start nexus-user-container
docker start nexus-order-container
docker start nexus-notification-container
docker start nexus-gateway-container
```

Check running containers:

```powershell
docker ps
```

### Start Frontend

Navigate to the frontend directory:

```powershell
cd frontend
npm install
npm run dev
```

Open the application:

```text
http://localhost:5173
```

### API Documentation

FastAPI Swagger documentation is available at:

| Service | Swagger URL |
|---|---|
| API Gateway | http://localhost:8000/docs |
| User Service | http://localhost:8002/docs |
| Order Service | http://localhost:8003/docs |
| Notification Service | http://localhost:8004/docs |

## 9. Important Technical Concepts

| Concept | Description |
|---|---|
| Microservices Architecture | Divides an application into independently managed services. |
| API Gateway | Provides a single entry point for client requests and routes them to backend services. |
| REST API | Enables communication between applications using HTTP methods. |
| FastAPI | Python framework for building APIs. |
| Pydantic | Validates and structures request data. |
| HTTPX | Python HTTP client used for communication between services. |
| Docker Image | Template containing application code and its dependencies. |
| Docker Container | Running instance of a Docker image. |
| Port Mapping | Connects a host machine port to a container port. |
| Swagger UI | Interactive interface for API documentation and testing. |
| CORS | Browser security mechanism controlling cross-origin requests. |
| React Hooks | Allow functional components to use state and other React features. |
| Custom Hooks | Encapsulate reusable React logic and stateful behaviour. |
| Vite | Frontend development server and build tool. |
| Hot Module Replacement | Updates frontend modules during development without a full page reload. |
| Polling | Periodically requests updated information from a server. |
| Health Check | Endpoint used to determine whether a service is responding as expected. |

## 10. Planned Enhancements

The following features are planned for subsequent development:

- PostgreSQL integration for persistent data storage.
- Docker Volumes for database persistence.
- Complete CRUD functionality for remaining microservices.
- Docker Compose for multi-container orchestration.
- Improved inter-service communication using Docker networking.
- Kubernetes orchestration and deployment.
- Prometheus and Grafana for monitoring and visualization.
- CI/CD automation using GitHub Actions.
- Cloud deployment using AWS infrastructure.

## 11. Project Objective

The objective of NEXUS is to gain practical experience in designing and developing a containerized microservices-based application while understanding API communication, service independence, infrastructure monitoring and cloud-native deployment practices.
